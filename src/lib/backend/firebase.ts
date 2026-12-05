import { initializeApp } from 'firebase/app';
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from 'firebase/app-check';
import { GoogleAuthProvider, getAuth, isSignInWithEmailLink, onAuthStateChanged, sendSignInLinkToEmail, signInWithEmailLink, signInWithPopup, signOut } from 'firebase/auth';
import { addDoc, collection, doc, getDoc, getDocs, getFirestore, query, serverTimestamp, setDoc, Timestamp, where } from 'firebase/firestore';
import type { Backend, ReaderCheck, ReviewRecord, Role } from './types';

const EMAIL_KEY = 'ocv.signin-email';
/** Same model ObGynVault uses through Firebase AI Logic. */
export const AI_MODEL = 'gemini-3.5-flash-lite';
/** Optional Cloudflare Worker endpoint (same contract as ObGynVault's cloudflare/ai-worker.js). */
const AI_URL: string = import.meta.env.VITE_AI_URL ?? '';

/**
 * Firestore layout shared with ObGynVault (rules live in that project):
 *   users/{uid}                 { email, name, role }
 *   topicReviews/{auto}         { topicSlug, status, comment, reviewerId, reviewerName, createdAt }
 *   readerChecks/{slug}__{uid}  { topicSlug, uid, verdict, note, readerName, createdAt }
 * OrthoCore slugs all start with "ortho-" and are queried by that prefix.
 */
export function createFirebaseBackend(config: { apiKey: string; authDomain: string; projectId: string; appId: string; recaptchaKey?: string }): Backend {
  const app = initializeApp(config);
  if (config.recaptchaKey) {
    if (import.meta.env.DEV) (self as unknown as { FIREBASE_APPCHECK_DEBUG_TOKEN?: boolean }).FIREBASE_APPCHECK_DEBUG_TOKEN = true;
    initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(config.recaptchaKey), isTokenAutoRefreshEnabled: true });
  }
  const auth = getAuth(app);
  const db = getFirestore(app);
  const msg = (e: unknown) => (e instanceof Error ? e.message.replace(/^Firebase: /, '') : 'Something went wrong.');
  const iso = (x: unknown) => (x instanceof Timestamp ? x.toDate().toISOString() : new Date().toISOString());
  const ortho = (col: string) => query(collection(db, col), where('topicSlug', '>=', 'ortho-'), where('topicSlug', '<', 'ortho.'));

  if (isSignInWithEmailLink(auth, window.location.href)) {
    const email = localStorage.getItem(EMAIL_KEY) ?? window.prompt('Confirm your email to finish signing in');
    if (email) {
      signInWithEmailLink(auth, email, window.location.href)
        .then(() => { localStorage.removeItem(EMAIL_KEY); window.history.replaceState(null, '', window.location.pathname + window.location.hash); })
        .catch(() => undefined);
    }
  }

  return {
    onUser: (cb) => onAuthStateChanged(auth, (u) => cb(u ? { id: u.uid, email: u.email, name: u.displayName } : null)),
    async sendEmailLink(email) {
      try {
        await sendSignInLinkToEmail(auth, email, { url: window.location.origin + window.location.pathname, handleCodeInApp: true });
        localStorage.setItem(EMAIL_KEY, email);
        return null;
      } catch (e) { return msg(e); }
    },
    async signInWithGoogle() {
      try { await signInWithPopup(auth, new GoogleAuthProvider()); return null; } catch (e) { return msg(e); }
    },
    async signOut() { await signOut(auth); },
    async getRole(u) {
      const ref = doc(db, 'users', u.id);
      const snap = await getDoc(ref);
      if (snap.exists()) return (snap.data().role as Role) ?? 'reader';
      await setDoc(ref, { email: u.email, name: u.name, role: 'reader' }).catch(() => undefined);
      return 'reader';
    },
    async listReviews() {
      const snap = await getDocs(ortho('topicReviews'));
      return snap.docs.map((d): ReviewRecord => {
        const x = d.data();
        return { slug: x.topicSlug, status: x.status, comment: x.comment ?? null, reviewerName: x.reviewerName ?? null, at: iso(x.createdAt) };
      }).sort((a, b) => (a.at < b.at ? 1 : -1));
    },
    async listReaderChecks() {
      const snap = await getDocs(ortho('readerChecks'));
      return snap.docs.map((d): ReaderCheck => {
        const x = d.data();
        return { slug: x.topicSlug, uid: x.uid, verdict: x.verdict, note: x.note ?? null, name: x.readerName ?? null, at: iso(x.createdAt) };
      });
    },
    async setReaderCheck(c) {
      try {
        await setDoc(doc(db, 'readerChecks', `${c.slug}__${c.uid}`), { topicSlug: c.slug, uid: c.uid, verdict: c.verdict, note: c.note, readerName: c.name, createdAt: serverTimestamp() });
        return null;
      } catch (e) { return msg(e); }
    },
    async addReview(r) {
      try {
        await addDoc(collection(db, 'topicReviews'), { topicSlug: r.slug, status: r.status, comment: r.comment, reviewerId: r.reviewerId, reviewerName: r.reviewerName, createdAt: serverTimestamp() });
        return null;
      } catch (e) { return msg(e); }
    },
    aiReady: !!AI_URL || !!config.recaptchaKey,
    async askAI(question, system) {
      if (AI_URL) {
        try {
          const token = await auth.currentUser?.getIdToken();
          if (!token) return { error: 'Please sign in first.' };
          const r = await fetch(AI_URL, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ question, system }) });
          const data = (await r.json().catch(() => ({}))) as { text?: string; error?: string };
          if (r.ok && data.text) return { text: data.text };
          return { error: r.status === 503 ? 'unavailable' : data.error || `error ${r.status}` };
        } catch (e) { return { error: navigator.onLine ? `unavailable: ${msg(e)}` : 'offline' }; }
      }
      try {
        const { getAI, getGenerativeModel, GoogleAIBackend } = await import('firebase/ai');
        const ai = getAI(app, { backend: new GoogleAIBackend() });
        const model = getGenerativeModel(ai, { model: AI_MODEL, systemInstruction: system, generationConfig: { temperature: 0.2, maxOutputTokens: 1200 } });
        const res = await model.generateContent(question);
        const text = res.response.text().trim();
        return text ? { text } : { error: 'No answer came back. Please try again.' };
      } catch (e) { return { error: navigator.onLine ? msg(e) : 'offline' }; }
    }
  };
}
