import { initializeApp, getApps, getApp, type FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, type Auth } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer, type Firestore } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

let app: FirebaseApp | null = null;
let dbInstance: Firestore | null = null;
let authInstance: Auth | null = null;

export const googleProvider = new GoogleAuthProvider();

if (typeof window !== 'undefined') {
  app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  dbInstance = getFirestore(app, firebaseConfig.firestoreDatabaseId);
  authInstance = getAuth(app);

  // Validate Firestore connectivity once at startup
  (async function testConnection() {
    if (!dbInstance) return;
    try {
      await getDocFromServer(doc(dbInstance, 'test', 'connection'));
    } catch (error) {
      if (error instanceof Error && error.message.includes('the client is offline')) {
        console.error('Please check your Firebase configuration.');
      }
    }
  })();
}

export const db = dbInstance;
export const auth = authInstance;

export async function signInWithGoogle() {
  if (!authInstance) throw new Error('Firebase Auth is only available in the browser.');
  return signInWithPopup(authInstance, googleProvider);
}

export async function logOut() {
  if (!authInstance) return;
  return signOut(authInstance);
}
