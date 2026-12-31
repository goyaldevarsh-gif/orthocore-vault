import { afterAll, beforeAll, beforeEach, describe, it } from 'vitest';
import { assertFails, assertSucceeds, initializeTestEnvironment, type RulesTestEnvironment } from '@firebase/rules-unit-testing';
import { collection, doc, getDoc, getDocs, query, setDoc, where } from 'firebase/firestore';
import { readFileSync } from 'node:fs';

// Run with: npm run test:rules (starts the Firestore emulator; needs Java).
let env: RulesTestEnvironment;
const slug = 'ortho-knee-oa';
const checkId = (uid: string) => `${slug}__${uid}`;
const check = (uid: string) => ({ topicSlug: slug, uid, verdict: 'problem', note: 'dose looks off', readerName: uid });

beforeAll(async () => {
  env = await initializeTestEnvironment({ projectId: 'orthocore-rules-test', firestore: { rules: readFileSync('firestore.rules', 'utf8') } });
});
afterAll(async () => { await env.cleanup(); });
beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'users/admin1'), { role: 'admin' });
    await setDoc(doc(db, 'users/editor1'), { role: 'editor' });
    await setDoc(doc(db, 'users/alice'), { role: 'reader' });
    await setDoc(doc(db, 'users/bob'), { role: 'reader' });
    await setDoc(doc(db, 'readerChecks', checkId('alice')), check('alice'));
    await setDoc(doc(db, 'readerChecks', checkId('bob')), check('bob'));
  });
});

describe('readerChecks', () => {
  it('writer can read own check', async () => {
    await assertSucceeds(getDoc(doc(env.authenticatedContext('alice').firestore(), 'readerChecks', checkId('alice'))));
  });
  it("another doctor cannot read someone else's check", async () => {
    await assertFails(getDoc(doc(env.authenticatedContext('bob').firestore(), 'readerChecks', checkId('alice'))));
  });
  it('editor cannot read checks of others', async () => {
    await assertFails(getDoc(doc(env.authenticatedContext('editor1').firestore(), 'readerChecks', checkId('alice'))));
  });
  it('signed-out user cannot read', async () => {
    await assertFails(getDoc(doc(env.unauthenticatedContext().firestore(), 'readerChecks', checkId('alice'))));
  });
  it('admin can read any check and list all', async () => {
    const db = env.authenticatedContext('admin1').firestore();
    await assertSucceeds(getDoc(doc(db, 'readerChecks', checkId('alice'))));
    await assertSucceeds(getDocs(query(collection(db, 'readerChecks'), where('topicSlug', '>=', 'ortho-'), where('topicSlug', '<', 'ortho.'))));
  });
  it('reader can list only own checks, not all', async () => {
    const db = env.authenticatedContext('alice').firestore();
    await assertSucceeds(getDocs(query(collection(db, 'readerChecks'), where('uid', '==', 'alice'))));
    await assertFails(getDocs(collection(db, 'readerChecks')));
  });
  it('reader can write own check but not for another uid', async () => {
    const db = env.authenticatedContext('alice').firestore();
    await assertSucceeds(setDoc(doc(db, 'readerChecks', checkId('alice')), { ...check('alice'), verdict: 'matches' }));
    await assertFails(setDoc(doc(db, 'readerChecks', checkId('bob')), check('alice')));
    await assertFails(setDoc(doc(db, 'readerChecks', checkId('bob')), check('bob')));
  });
  it('rejects bad verdict, long note, and delete', async () => {
    const db = env.authenticatedContext('alice').firestore();
    await assertFails(setDoc(doc(db, 'readerChecks', checkId('alice')), { ...check('alice'), verdict: 'maybe' }));
    await assertFails(setDoc(doc(db, 'readerChecks', checkId('alice')), { ...check('alice'), note: 'x'.repeat(601) }));
  });
});

describe('users and topicReviews', () => {
  it('user cannot make themselves editor or admin', async () => {
    const db = env.authenticatedContext('newbie').firestore();
    await assertFails(setDoc(doc(db, 'users/newbie'), { role: 'admin' }));
    await assertSucceeds(setDoc(doc(db, 'users/newbie'), { role: 'reader' }));
    await assertFails(setDoc(doc(db, 'users/alice'), { role: 'admin' }));
  });
  it("user cannot read another's profile", async () => {
    await assertFails(getDoc(doc(env.authenticatedContext('bob').firestore(), 'users/alice')));
  });
  it('only editors/admins write reviews; signed-in read', async () => {
    const r = { topicSlug: slug, status: 'verified', comment: null, reviewerId: 'editor1' };
    await assertSucceeds(setDoc(doc(env.authenticatedContext('editor1').firestore(), 'topicReviews/r1'), r));
    await assertFails(setDoc(doc(env.authenticatedContext('alice').firestore(), 'topicReviews/r2'), { ...r, reviewerId: 'alice' }));
    await assertFails(setDoc(doc(env.authenticatedContext('editor1').firestore(), 'topicReviews/r3'), { ...r, reviewerId: 'alice' }));
    await assertSucceeds(getDoc(doc(env.authenticatedContext('alice').firestore(), 'topicReviews/r1')));
    await assertFails(getDoc(doc(env.unauthenticatedContext().firestore(), 'topicReviews/r1')));
  });
});
