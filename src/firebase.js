import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Replace the following with your app's Firebase project configuration
// See: https://firebase.google.com/docs/web/setup#config-object
const firebaseConfig = {
    apiKey: "AIzaSyAm1ri5LhpwULC9Hu3Ao8Jwi-Vj-cLTVrY",
    authDomain: "mmherbal-6c658.firebaseapp.com",
    projectId: "mmherbal-6c658",
    storageBucket: "mmherbal-6c658.firebasestorage.app",
    messagingSenderId: "1039235476697",
    appId: "1:1039235476697:web:eb11f2a74c1073b82fe2c8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Initialize Firebase Auth
export const auth = getAuth(app);
