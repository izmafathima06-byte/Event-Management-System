import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, setPersistence, browserLocalPersistence } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBdQp_D_wNn1t5MngAVOwdWYAJ19qolhMQ",
  authDomain: "eventora-1a2b0.firebaseapp.com",
  projectId: "eventora-1a2b0",
  storageBucket: "eventora-1a2b0.firebasestorage.app",
  messagingSenderId: "781982489182",
  appId: "1:781982489182:web:3fcc7fdd531f9272a8b2cf"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Auth FIRST
export const auth = getAuth(app);

// ✅ Then persistence
setPersistence(auth, browserLocalPersistence);

// Firestore
export const db = getFirestore(app);