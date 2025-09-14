// src/lib/firebaseAdmin.ts
import admin from 'firebase-admin';

// This check prevents re-initializing the app on every hot reload
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      // These values are securely read from your .env.local file
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      // The replace method is important for formatting the private key
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    }),
  });
}

// Export the initialized firestore service
const firestore = admin.firestore();
export { firestore };