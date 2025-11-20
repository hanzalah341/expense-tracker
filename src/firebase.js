import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyAFrudD0XiJz-3Sl2V_PorR3tjFXC2W3Dk",
  authDomain: "react-router-a88d6.firebaseapp.com",
  projectId: "react-router-a88d6",
  storageBucket: "react-router-a88d6.firebasestorage.app",
  messagingSenderId: "530845512286",
  appId: "1:530845512286:web:a4dfd5e4c045bbf2727acf",
  measurementId: "G-K7QPD5MF5B"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
