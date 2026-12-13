// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB5i4mzfVOmPgevViUfDF6aps5njRN_oCI",
  authDomain: "tmdb-fa9ce.firebaseapp.com",
  projectId: "tmdb-fa9ce",
  storageBucket: "tmdb-fa9ce.firebasestorage.app",
  messagingSenderId: "877829292501",
  appId: "1:877829292501:web:9eae1580581b6343dd7d5c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider();