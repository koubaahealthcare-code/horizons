import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyD28cvs_4qJTu8fvzLFsjt-Y8RLxffpgjg",
  authDomain: "koubaahealthcare-7f59a.firebaseapp.com",
  projectId: "koubaahealthcare-7f59a",
  storageBucket: "koubaahealthcare-7f59a.firebasestorage.app",
  messagingSenderId: "288097143965",
  appId: "1:288097143965:web:34a1825878b4b434579874",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

