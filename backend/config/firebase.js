import admin from 'firebase-admin';
import dotenv from 'dotenv';

dotenv.config();

let app;

const projectId = process.env.FIREBASE_PROJECT_ID;
const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
const privateKey = process.env.FIREBASE_PRIVATE_KEY;

try {
  if (projectId && clientEmail && privateKey) {
    // Format private key correctly if passed as a single-line string with escaped newlines
    const formattedPrivateKey = privateKey.replace(/\\n/g, '\n');
    app = admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        privateKey: formattedPrivateKey,
      }),
    });
    console.log('Firebase Admin SDK initialized successfully with environment variables.');
  } else {
    // Fallback to default initialization if running in GCP environment or test setups
    app = admin.initializeApp();
    console.log('Firebase Admin SDK initialized using application default credentials.');
  }
} catch (error) {
  console.error('Firebase Admin SDK initialization warning/error:', error.message);
}

const db = admin.firestore();
const auth = admin.auth();

export { db, auth, admin };
