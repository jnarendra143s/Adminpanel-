// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyADv3P2nvqTabiafJ3mlKxc33TI1Pto8Wc",
  authDomain: "app-store-eca8d.firebaseapp.com",
  databaseURL: "https://app-store-eca8d-default-rtdb.firebaseio.com",
  projectId: "app-store-eca8d",
  storageBucket: "app-store-eca8d.firebasestorage.app",
  messagingSenderId: "409448353315",
  appId: "1:409448353315:web:938e7af479af893713ab96",
  measurementId: "G-8382BSSMLJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };