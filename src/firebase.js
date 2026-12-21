// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB28fBeUR7mXpxC1KF1lzASfm3iNuea438",
  authDomain: "wt-assignment-4559b.firebaseapp.com",
  projectId: "wt-assignment-4559b",
  storageBucket: "wt-assignment-4559b.firebasestorage.app",
  messagingSenderId: "259816928587",
  appId: "1:259816928587:web:1b615e6fb31f1ac5d764ce",
  measurementId: "G-6P8D7ZFPCK",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

let analytics = null;
if (typeof window !== "undefined") {
  isSupported()
    .then((supported) => {
      if (supported) {
        analytics = getAnalytics(app);
      }
    })
    .catch(() => {});
}

export { app, auth, analytics };
export default app;
