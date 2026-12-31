import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyD3CzkDqtFo7BU_OIYp9iPCj6oeRvAxM7Y',
  authDomain: 'fitnessapp-be645.firebaseapp.com',
  projectId: 'fitnessapp-be645',
  storageBucket: 'fitnessapp-be645.firebasestorage.app',
  messagingSenderId: '239306486269',
  appId: '1:239306486269:web:a659650c347fa97cada994',
  measurementId: 'G-K5DT78SXHM',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
