import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDZ6Na330rVjQlnIxD4zblrFAl6i5HOD7s",
  authDomain: "cricket-scoreboard-a5b84.firebaseapp.com",
  projectId: "cricket-scoreboard-a5b84",
  storageBucket: "cricket-scoreboard-a5b84.firebasestorage.app",
  messagingSenderId: "1047510435160",
  appId: "1:1047510435160:web:cf31ad34e8a291fb28912d",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();