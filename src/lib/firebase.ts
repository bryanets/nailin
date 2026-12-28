import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
} from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyB71OL1uB9b99di2BnNl3O9jDZGGY2YxDw',
  authDomain: 'web-nai.firebaseapp.com',
  projectId: 'web-nai',
  storageBucket: 'web-nai.firebasestorage.app',
  messagingSenderId: '225333430120',
  appId: '1:225333430120:web:f3238d490db448aee8b8dd',
};

const isNewApp = getApps().length === 0;
export const firebaseApp = isNewApp ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(firebaseApp);
export const db = isNewApp
  ? initializeFirestore(firebaseApp, {
      localCache: persistentLocalCache({
        tabManager: persistentMultipleTabManager(),
      }),
    })
  : getFirestore(firebaseApp);
