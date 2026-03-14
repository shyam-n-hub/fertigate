import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyAYChOyXeOSO0T_xcBO4vpvZKDqWeLfMas",
  authDomain: "fertigation-56605.firebaseapp.com",
  databaseURL: "https://fertigation-56605-default-rtdb.firebaseio.com",
  projectId: "fertigation-56605",
  storageBucket: "fertigation-56605.firebasestorage.app",
  messagingSenderId: "453359598330",
  appId: "1:453359598330:web:7b1169bb23100126d36743",
  measurementId: "G-FWX2E8QSTW"
};
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const database = getDatabase(app);

export { app, analytics, auth, database };
