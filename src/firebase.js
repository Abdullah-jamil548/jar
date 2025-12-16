import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBmoGA1_TwIQKhZBQnH2rKcPAQsMKYMZPU",
  authDomain: "fullstack-752da.firebaseapp.com",
  projectId: "fullstack-752da",
  storageBucket: "fullstack-752da.firebasestorage.app",
  messagingSenderId: "863765972380",
  appId: "1:863765972380:web:b57d2b0b797d76b422f459"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// EXPORTS (IMPORTANT)
export const auth = getAuth(app);
export const db = getFirestore(app);
