// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAVSb164EykChVBINT04Uq4873IGzdbkaM",
  authDomain: "npcglobal-a655a.firebaseapp.com",
  projectId: "npcglobal-a655a",
  storageBucket: "npcglobal-a655a.firebasestorage.app",
  messagingSenderId: "1040365457625",
  appId: "1:1040365457625:web:420959b369473b08adaec8",
  measurementId: "G-Y3QLMNDWHJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };
