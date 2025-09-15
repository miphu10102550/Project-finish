// Firebase config & init for Google Login
import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider, signInWithPopup, setPersistence, browserLocalPersistence } from 'firebase/auth'

const firebaseConfig = {
  apiKey: 'AIzaSyBd86whpN8Yckg--Kz2bs45hwRiNhg8PWw',
  authDomain: 'fir-12d2e.firebaseapp.com',
  projectId: 'fir-12d2e',
  storageBucket: 'fir-12d2e.firebasestorage.app',
  messagingSenderId: '673951511728',
  appId: '1:673951511728:web:6e596ad83bdbed1a4cf775',
}

const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export { auth, provider, signInWithPopup, setPersistence, browserLocalPersistence }
