# DrawRef Studio — 畫畫小助手

GitHub Pages static web application.

## Local preview

Serve this repository root over HTTP (ES modules and GLB assets do not load reliably from `file://`), then open `index.html` or `draw.html`.

## GitHub Pages deployment

1. Push the site files to the GitHub repository's `main` branch.
2. In **Settings → Pages**, select **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Wait for the Pages workflow to finish. The project URL should be `https://milkart0.github.io/class_102/`.

The repository currently has no deployed branch, so the Pages URL will return 404 until those steps are completed. Static assets use relative paths for a repository-subpath deployment.

## Files required for the site

- `index.html`, `draw.html`
- `vendor/three/`
- `drawref-human-rigged.glb`
- `.nojekyll`

Do not publish `.blend` backups or project documents as part of the site.

## Firebase Google sign-in

Copy `firebase-config.example.js` to `firebase-config.js`, set values from Firebase Console, enable **Authentication → Google**, and add the exact GitHub Pages domain to Authorized domains. `firebase-config.js` is git-ignored. Without this configuration, Google sign-in is intentionally disabled and shows a setup message.

The site does not sync scenes to Firebase yet; scene data remains local in this front-end build.
