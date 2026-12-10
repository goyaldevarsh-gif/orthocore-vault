import type { Backend } from './types';

export * from './types';

/**
 * Firebase web config from build-time env vars (public by design; access is enforced by
 * Firestore rules). OrthoCore has its OWN Firebase project, separate from every other app.
 * With no config the app runs on this device only. Topic ids are stored with the "ortho-" prefix.
 */
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
  recaptchaKey: import.meta.env.VITE_RECAPTCHA_SITE_KEY as string | undefined
};

export const isBackendConfigured = !!(config.apiKey && config.authDomain && config.projectId && config.appId);

/** Firestore key for a topic. */
export const remoteSlug = (topicId: string) => `ortho-${topicId}`;

let pending: Promise<Backend | null> | null = null;

/** Loads the Firebase SDK only when configured and needed, so the offline app stays small. */
export function getBackend(): Promise<Backend | null> {
  if (!isBackendConfigured) return Promise.resolve(null);
  pending ??= import('./firebase')
    .then((m) => m.createFirebaseBackend(config as { apiKey: string; authDomain: string; projectId: string; appId: string; recaptchaKey?: string }))
    .catch(() => { pending = null; return null; });
  return pending;
}
