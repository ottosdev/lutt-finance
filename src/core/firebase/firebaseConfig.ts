import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyDj_9WAlaJ_27B2sA5_lIGx4E7iAlzwpSs",
  authDomain: "lutt-finance.firebaseapp.com",
  projectId: "lutt-finance",
  storageBucket: "lutt-finance.firebasestorage.app",
  messagingSenderId: "340992216365",
  appId: "1:340992216365:web:b8acecaebfdc835a17d7a4",
  measurementId: "G-2QWH880MN8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };