import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyA6nq6Lq_v8sq1_3otSsyMeZJX5MAwK7jI",
  authDomain: "cse-iot-769d4.firebaseapp.com",
  databaseURL: "https://cse-iot-769d4-default-rtdb.firebaseio.com",
  projectId: "cse-iot-769d4",
  storageBucket: "cse-iot-769d4.firebasestorage.app",
  messagingSenderId: "242305266413",
  appId: "1:242305266413:web:d2841306814def70cd92e4",
  measurementId: "G-0NDDB9E4TV"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const database = getDatabase(app);

export { app, analytics, auth, database };
