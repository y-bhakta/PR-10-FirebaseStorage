import { initializeApp } from "firebase/app";
import { getFirestore  } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAYlrIzwCtUy-d0RKc24DQJlLzNK9hb6Y8",
  authDomain: "practice-82d25.firebaseapp.com",
  databaseURL: "https://practice-82d25-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "practice-82d25",
  storageBucket: "practice-82d25.firebasestorage.app",
  messagingSenderId: "553765632426",
  appId: "1:553765632426:web:ee3cc4f00ecc952bb393d3"
};

export const app = initializeApp(firebaseConfig);
export const db=getFirestore(app);