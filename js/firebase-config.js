
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-analytics.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDR-8nNcQIJH3dXRx3jvix3mNNk1PUqgOc",
    authDomain: "quan-ly-sinh-1e61f.firebaseapp.com",
    projectId: "quan-ly-sinh-1e61f",
    storageBucket: "quan-ly-sinh-1e61f.firebasestorage.app",
    messagingSenderId: "543216122002",
    appId: "1:543216122002:web:8f9e9839e5b4836b848e4b",
    measurementId: "G-SMCNFFBXL5"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);


export {auth, db}