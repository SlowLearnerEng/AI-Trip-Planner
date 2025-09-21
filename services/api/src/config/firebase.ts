import admin from 'firebase-admin';

let db;

if (process.env.FIREBASE_ADMIN_KEY_PATH) {
  const serviceAccount = require(process.env.FIREBASE_ADMIN_KEY_PATH);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    projectId: process.env.FIREBASE_PROJECT_ID,
  });
  db = admin.firestore();
} else {
  console.log('Firebase Admin Key not found, using in-memory database.');
  // A simple in-memory store for development
  const mockDb = new Map();
  db = {
    collection: (name) => ({
      doc: (id) => ({
        get: async () => ({ exists: mockDb.has(`${name}/${id}`), data: () => mockDb.get(`${name}/${id}`) }),
        set: async (data) => mockDb.set(`${name}/${id}`, data),
      }),
    }),
  };
}

export default db;
