# Firebase and Expert AI plan

## Already wired
- Sign-in with Google and email link (shared ObGynVault Firebase project; public web config in deploy.yml).
- Team verification: readerChecks and topicReviews in Firestore; roles read from users.
- Expert AI: local cited passages always; written answers through Firebase AI Logic (App Check reCAPTCHA) or an optional Cloudflare worker at VITE_AI_URL. No secret key is in the app.
- Progress, saved topics, notes, recents and profile are stored on the device only.

## Still needed
1. Firebase console (owner): add the Pages domain under Authentication > Authorized domains; confirm App Check reCAPTCHA covers it; confirm Firebase AI Logic is enabled for the project.
2. Firestore rules for cloud sync (not written yet): a `userData/{uid}` document readable and writable only by that uid, size-capped, holding XP events, bookmarks, notes and profile. The app would merge by newest timestamp. Rules must be tested in the emulator before use.
3. AI hardening: keep the key server-side (Firebase AI Logic or the worker); per-user rate limit; the prompt already requires answers only from the cited passages and to say when the sources do not cover a question; add a visible "Draft, not verified" line to every written answer.
4. Optional later: custom claims for editor role instead of reading users, so rules stay simple.
