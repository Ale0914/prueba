import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
apiKey: "AIzaSyDNB7ajoDC5B1INUEu3bv_aT5yo17Hncfo",
  authDomain: "prueba1-ae2ff.firebaseapp.com",
  projectId: "prueba1-ae2ff",
  storageBucket: "prueba1-ae2ff.firebasestorage.app",
  messagingSenderId: "839847270527",
  appId: "1:839847270527:web:f6ee71218fec82500f874a"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Exporta los servicios que usarás
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);
    