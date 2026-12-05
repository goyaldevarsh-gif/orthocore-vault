# Firebase and Expert AI: setup for OrthoCore's own project

OrthoCore Vault uses its own Firebase project. It shares nothing with ObGynVault or any other app: no users, data, quota or keys.
Until the values below exist, the app works fully on the device (reading, search, progress, local verify checks, cited Expert AI passages); only sign-in and written AI answers are off.

## What the app already does
- Sign-in: Google and email link. Team verify: `users`, `readerChecks`, `topicReviews`. Expert AI written answers through Firebase AI Logic (no key in the app), 250 per doctor per day.
- Progress, saved topics, notes and profile stay on the phone. Cloud sync is not built.

## Setup steps (about 20 minutes)
1. **Create the project.** console.firebase.google.com > Add project, name it `orthocore-vault`. Stay on the free Spark plan.
2. **Add a web app.** Project settings > Your apps > Web `</>`. Copy `apiKey`, `authDomain`, `projectId`, `appId`.
3. **Authentication.** Build > Authentication > Get started. Enable **Google** and **Email link (passwordless)**. Settings > Authorized domains > add `goyaldevarsh-gif.github.io`.
4. **Firestore.** Build > Firestore Database > Create (production mode, a region near you, e.g. asia-south1). Rules tab > paste the contents of `firestore.rules` from this repo > Publish.
5. **App Check.** Build > App Check > Register the web app with **reCAPTCHA Enterprise** (create a key for `goyaldevarsh-gif.github.io`); copy the site key. Turn on enforcement for Firestore after you have confirmed sign-in works.
6. **AI Logic.** Build > AI Logic > Get started > choose **Gemini Developer API**. Free tier needs no billing. Do not paste any key into the app.
7. **Budget alert.** Only if you ever link billing: Billing > Budgets & alerts > create a small monthly budget with email alerts.
8. **Give yourself the admin role.** Sign in once on the live site, then Firestore > `users` > your uid document > change `role` from `reader` to `admin`.

## Where to paste the values
The project `orthocore-vault` already exists and its public web config is built into the deploy workflow. Only the reCAPTCHA key (step 5) still needs to be added as a repo Variable; the table below is for changing any value later.

GitHub repo `orthocore-vault` > Settings > Secrets and variables > Actions > **Variables** tab > New repository variable. Add these five names exactly:

| Variable | Value |
|---|---|
| `VITE_FIREBASE_API_KEY` | apiKey from step 2 |
| `VITE_FIREBASE_AUTH_DOMAIN` | authDomain from step 2 |
| `VITE_FIREBASE_PROJECT_ID` | projectId from step 2 |
| `VITE_FIREBASE_APP_ID` | appId from step 2 |
| `VITE_RECAPTCHA_SITE_KEY` | site key from step 5 |

Then Actions > "Test and deploy to GitHub Pages" > Run workflow. These values are public by design; Firestore rules and App Check protect the data.

## Cost
Written answers use `gemini-3.5-flash-lite`. On the free tier there is no charge; Google may use free-tier prompts to improve its products, so never type patient identifiers into Expert AI. Daily cap 250 answers per doctor (VITE_AI_DAILY_LIMIT) is a courtesy limit; the real limits are App Check and the budget alert.

## Not built yet
Cloud sync of progress and saved topics: needs a `userData/{uid}` document with owner-only rules, tested in the Firebase emulator first.

## Option B: Cloudflare Workers AI instead of Gemini
`cloudflare/ai-worker.js` is a separate worker (`orthocore-ai`) that accepts only signed-in OrthoCore users (it checks the Firebase ID token for project `orthocore-vault`). Deploy: `cd cloudflare && npx wrangler deploy`, then add the worker URL as GitHub variable `VITE_AI_URL` (and add it to the deploy workflow env). The free Workers AI allowance (10,000 neurons a day, about 250 answers) is per Cloudflare account and per day in total, not per doctor, and it is shared with any other worker on the same account.
