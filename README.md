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
