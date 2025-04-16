import { initializeApp, getApps } from "firebase/app"
import { getFirestore } from "firebase/firestore"
import { getStorage } from "firebase/storage"
import { getAuth } from "firebase/auth"

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDUYEXSCjcHO3Vbmp4d12xMrX-X-rYsoIU",
  authDomain: "nyayati-3f762.firebaseapp.com",
  projectId: "nyayati-3f762",
  storageBucket: "nyayati-3f762.firebasestorage.app",
  messagingSenderId: "786910760103",
  appId: "1:786910760103:web:a79ffcce926d25eda35f82",
  measurementId: "G-L20H8WEK2X"
};
// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
const db = getFirestore(app)
const storage = getStorage(app)
const auth = getAuth(app)

export { app, db, storage, auth }

