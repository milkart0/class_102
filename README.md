# DrawRef Studio — 畫畫小助手

GitHub Pages static web application.

## Local preview

Serve this repository root over HTTP (ES modules and GLB assets do not load reliably from `file://`), then open `index.html` or `draw.html`.

## GitHub Pages deployment

The live project is published at <https://milkart0.github.io/class_102/> from the `pages-deploy` branch root. GitHub Actions performs the Pages build and deployment. Static assets use relative paths for the repository subpath.

## Files required for the site

- `index.html`, `draw.html`
- `vendor/three/`
- `drawref-human-rigged.glb`
- `.nojekyll`

Do not publish `.blend` backups or project documents as part of the site.

## Firebase Google sign-in

Copy `firebase-config.example.js` to `firebase-config.js`, set values from Firebase Console, enable **Authentication → Google**, and add the exact GitHub Pages domain to Authorized domains. `firebase-config.js` is git-ignored. Without this configuration, Google sign-in is intentionally disabled and shows a setup message.

The site does not sync scenes to Firebase yet; scene data remains local in this front-end build.


### Firebase Web App settings needed for Google sign-in

In Firebase Console, open **Project settings → General → Your apps → Web app**. Copy the public `firebaseConfig` values (`apiKey`, `authDomain`, `projectId`, `appId`) into the ignored local `firebase-config.js` file based on `firebase-config.example.js`. Do not share service-account JSON, private keys, OAuth client secrets, or passwords.

Then enable **Authentication → Sign-in method → Google**, and add `milkart0.github.io` to **Authentication → Settings → Authorized domains**. Google sign-in is separate from scene sync; scenes remain in local browser storage in this build.


## Firebase setup status and deployment

This static GitHub Pages client supports Firebase Authentication (Email/Password and Google) and a Firestore scene and per-user saved-pose repository adapters. To enable it for project `drawref-6ef5f`:

1. In Firebase Console, register a **Web app** under Project settings and put its public `apiKey`, `authDomain`, `projectId`, and `appId` in the local ignored `firebase-config.js` (copy `firebase-config.example.js`). Never use service-account credentials in the browser.
2. Enable **Authentication → Sign-in method → Email/Password** and **Google**; add `milkart0.github.io` to Authorized domains.
3. Create the Firestore database and deploy `firestore.rules`. It restricts scenes and saved poses to the signed-in owner under `/users/{uid}/...`. Do not use open test-mode rules.
4. The `firebase-config.js` file is git-ignored and will not exist on GitHub Pages by default. For Pages, add a tracked, public config file with only Firebase Web app public fields, or configure a GitHub Actions secret/build step to inject it. Do not commit private service credentials. GitHub Actions/Pages deployment must include `firebase-service.js`.

The Firebase Agent Skills install prompt shown in Firebase Console is `npx skills add firebase/agent-skills --agent=codex`; this environment currently lacks npm/npx and network access, so the skill could not be installed or consulted here. The app config is still a placeholder, so live Firebase calls cannot be verified until the Web app config and provider/database setup are complete.

### GitHub Pages Firebase config injection

The Pages workflow writes `firebase-config.js` only into the generated `_site` artifact from GitHub repository **Variables** (Settings → Secrets and variables → Actions → Variables): `FIREBASE_API_KEY`, `FIREBASE_AUTH_DOMAIN`, `FIREBASE_PROJECT_ID`, `FIREBASE_APP_ID` (required), and optionally `FIREBASE_STORAGE_BUCKET`, `FIREBASE_MESSAGING_SENDER_ID`, `FIREBASE_MEASUREMENT_ID`. These are Firebase Web client configuration values, not service-account credentials. The source `firebase-config.js` remains git-ignored.

Firestore rules are in `firestore.rules`; deploy them with Firebase CLI when available: `firebase deploy --only firestore:rules --project drawref-6ef5f`. Rules limit scene and saved-pose reads/writes to the authenticated user's own `/users/{uid}/scenes/{sceneId}` and `/users/{uid}/poses/{poseId}` paths. Deploy rules after pushing this update.
