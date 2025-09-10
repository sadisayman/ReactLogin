// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDwDq0xeArR1jmCFZdgtt6ceM-C3jNFc2M",
  authDomain: "ayman69-1237b.firebaseapp.com",
  projectId: "ayman69-1237b",
  storageBucket: "ayman69-1237b.firebasestorage.app",
  messagingSenderId: "124051773395",
  appId: "1:124051773395:web:c0ed50fd6cc3501cedc126",
  measurementId: "G-PL3D0MLFCC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);