import { useSyncExternalStore } from 'react';
import { getBackend, isBackendConfigured, remoteSlug, type BackendUser, type CheckVerdict, type ReaderCheck, type ReviewRecord, type ReviewStatus, type Role } from './backend';
import { read, write } from './storage';

/**
 * Team verification (pattern from ObGynVault). Any signed-in doctor can record
 * "Matches source" or "Found a problem" on a topic; an editor's "Matches source"
 * marks the topic Verified for everyone. Without the backend (offline build, or not
 * signed in) a check is kept on this device and can be shared with the team as text.
 */
export interface LocalCheck { verdict: CheckVerdict; note: string; at: number }
const LOCAL = 'verify.local';

interface State { user: BackendUser | null; role: Role | null; loading: boolean; checks: ReaderCheck[]; reviews: ReviewRecord[]; error: string | null }
let state: State = { user: null, role: null, loading: isBackendConfigured, checks: [], reviews: [], error: null };
const subs = new Set<() => void>();
const set = (p: Partial<State>) => { state = { ...state, ...p }; subs.forEach((s) => s()); };
const subscribe = (cb: () => void) => { subs.add(cb); return () => { subs.delete(cb); }; };

let started = false;
export function startTeam() {
  if (started || !isBackendConfigured) return;
  started = true;
  getBackend().then((b) => {
    if (!b) { set({ loading: false }); return; }
    b.onUser((u) => {
      set({ user: u, role: null, loading: false });
      if (u) b.getRole(u).then((role) => set({ role })).catch(() => set({ role: 'reader' })).finally(() => { void refresh(); });
      else set({ checks: [] });
    });
    refresh();
  });
}

export async function refresh() {
  const b = await getBackend();
  if (!b) return;
  try {
    const [checks, reviews] = await Promise.all([b.listReaderChecks(), b.listReviews()]);
    set({ checks, reviews, error: null });
  } catch { set({ error: navigator.onLine ? 'Could not load team checks.' : 'Offline: team checks load when you are online.' }); }
}

export function useTeam() {
  const s = useSyncExternalStore(subscribe, () => state);
  const isEditor = s.role === 'editor' || s.role === 'admin';
  return { ...s, configured: isBackendConfigured, isEditor };
}

/** Latest editor decision for a topic (null if none). */
export function teamStatus(s: { reviews: ReviewRecord[] }, topicId: string): ReviewRecord | null {
  return s.reviews.find((r) => r.slug === remoteSlug(topicId)) ?? null;
}

export function checkSummary(s: { checks: ReaderCheck[]; user: BackendUser | null }, topicId: string) {
  const rows = s.checks.filter((c) => c.slug === remoteSlug(topicId));
  return {
    matches: rows.filter((r) => r.verdict === 'matches').length,
    problems: rows.filter((r) => r.verdict === 'problem'),
    mine: s.user ? rows.find((r) => r.uid === s.user!.id) ?? null : null
  };
}

export const localChecks = () => read<Record<string, LocalCheck>>(LOCAL, {});

export async function submitCheck(topicId: string, verdict: CheckVerdict, note: string): Promise<{ ok: true; shared: boolean; verified: boolean } | { ok: false; error: string }> {
  const clean = note.trim().slice(0, 600);
  write(LOCAL, { ...localChecks(), [topicId]: { verdict, note: clean, at: Date.now() } });
  const b = await getBackend();
  if (!b || !state.user) return { ok: true, shared: false, verified: false };
  const slug = remoteSlug(topicId);
  let err = await b.setReaderCheck({ slug, uid: state.user.id, verdict, note: clean || null, name: state.user.name ?? state.user.email });
  const editor = state.role === 'editor' || state.role === 'admin';
  if (!err && verdict === 'matches' && editor) err = await b.addReview({ slug, status: 'verified', comment: 'Verified from topic page', reviewerId: state.user.id, reviewerName: state.user.name ?? state.user.email });
  if (err) return { ok: false, error: err };
  await refresh();
  return { ok: true, shared: true, verified: verdict === 'matches' && editor };
}

/** Editor only: set a topic's status (e.g. undo a verification). */
export async function setTopicStatus(topicId: string, status: ReviewStatus, comment: string) {
  const b = await getBackend();
  if (!b || !state.user) return 'Please sign in first.';
  const err = await b.addReview({ slug: remoteSlug(topicId), status, comment: comment.trim() || null, reviewerId: state.user.id, reviewerName: state.user.name ?? state.user.email });
  if (!err) await refresh();
  return err;
}

export async function signInGoogle() { const b = await getBackend(); return b ? b.signInWithGoogle() : 'Sign-in is not set up in this build.'; }
export async function signInEmail(email: string) { const b = await getBackend(); return b ? b.sendEmailLink(email) : 'Sign-in is not set up in this build.'; }
export async function signOutTeam() { const b = await getBackend(); await b?.signOut(); }
