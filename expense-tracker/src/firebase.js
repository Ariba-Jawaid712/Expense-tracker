import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAHXvMkTJeFfc_42fGvmZr1JBTqFWGOTi0",
  authDomain: "expensetracker-5ca8b.firebaseapp.com",
  projectId: "expensetracker-5ca8b",
  storageBucket: "expensetracker-5ca8b.firebasestorage.app",
  messagingSenderId: "341004824448",
  appId: "1:341004824448:web:09af23b03b668af0da5b65",
  measurementId: "G-QVXK10NRR1"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);