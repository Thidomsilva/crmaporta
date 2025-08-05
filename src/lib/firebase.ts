// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "aportacrm",
  "appId": "1:896187598422:web:16d9835188c2b6e5269df7",
  "storageBucket": "aportacrm.firebasestorage.app",
  "apiKey": "AIzaSyAkJGO3ELa23OfdVYfnpSjeth17_BJ7-2g",
  "authDomain": "aportacrm.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "896187598422"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
