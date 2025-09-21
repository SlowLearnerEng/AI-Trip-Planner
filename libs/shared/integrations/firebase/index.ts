import admin from 'firebase-admin';

let app: admin.app.App;

if (process.env.FIREBASE_EMULATOR_HOST) {
  // Connect to emulator
  app = admin.initializeApp({ projectId: process.env.FIREBASE_PROJECT_ID });
  app.firestore().settings({ host: process.env.FIREBASE_EMULATOR_HOST, ssl: false });
} else if (process.env.FIREBASE_ADMIN_KEY_PATH) {
  // Connect to production Firebase
  const serviceAccount = require(process.env.FIREBASE_ADMIN_KEY_PATH);
  app = admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    projectId: process.env.FIREBASE_PROJECT_ID,
  });
} else {
  console.log('Firebase not configured. Using mock implementation.');
}

export const firestore = app ? app.firestore() : null;
export const auth = app ? app.auth() : null;
export const messaging = app ? app.messaging() : null;
