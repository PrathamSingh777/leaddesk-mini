import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

let app = null;
let auth = null;

try {
  // Only initialize if a key is provided
  if (firebaseConfig.apiKey && firebaseConfig.apiKey !== 'your-api-key') {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    console.log('Firebase client SDK initialized successfully.');
  } else {
    console.warn(
      'Firebase client configuration is missing or holds placeholder values. Authentication features will be disabled.'
    );
  }
} catch (error) {
  console.error('Firebase initialization failed:', error.message);
}

export { auth };
export default app;
