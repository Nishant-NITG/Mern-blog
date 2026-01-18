import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,

  authDomain: "mern-blog-auth-35d19.firebaseapp.com",
  projectId: "mern-blog-auth-35d19",
  storageBucket: "mern-blog-auth-35d19.firebasestorage.app",
  messagingSenderId: "355105488608",
  appId: "1:355105488608:web:03acc6f8c7f8567e709a85",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
