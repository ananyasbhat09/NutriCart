
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCHmbaD5ijOSfHKB5EpjELJOCjNgSHtRV8",
  authDomain: "nutricart-3714d.firebaseapp.com",
  projectId: "nutricart-3714d",
  storageBucket: "nutricart-3714d.firebasestorage.app",
  messagingSenderId: "141810274868",
  appId: "1:141810274868:web:e2f3f7c3c9178d3d943061"
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
