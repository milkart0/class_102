const fs = require('fs');
const config = {
  apiKey: process.env.FIREBASE_API_KEY || '',
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || '',
  projectId: process.env.FIREBASE_PROJECT_ID || '',
  appId: process.env.FIREBASE_APP_ID || '',
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || '',
  measurementId: process.env.FIREBASE_MEASUREMENT_ID || ''
};
if (!config.apiKey || !config.authDomain || !config.projectId || !config.appId) {
  throw new Error('Missing required GitHub Actions repo variables for Firebase Web app config.');
}
if (config.projectId !== 'drawref-6ef5f' || config.authDomain !== 'drawref-6ef5f.firebaseapp.com') {
  throw new Error('Firebase config must target the approved DrawRef project.');
}
fs.writeFileSync('firebase-config.js', `window.DRAWREF_FIREBASE_CONFIG = ${JSON.stringify(config, null, 2)};\n`);
