// import { getApp, getApps, initializeApp } from 'firebase/app';
// import { getFirestore, initializeFirestore } from 'firebase/firestore';

// const PLACEHOLDER_API_KEY = 'YOUR_FIREBASE_API_KEY';
// const PLACEHOLDER_PROJECT_ID = 'YOUR_FIREBASE_PROJECT_ID';

// const firebaseConfig = {
//   apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || PLACEHOLDER_API_KEY,
//   authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || 'YOUR_PROJECT.firebaseapp.com',
//   projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || PLACEHOLDER_PROJECT_ID,
//   storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || 'YOUR_PROJECT.appspot.com',
//   messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || 'YOUR_SENDER_ID',
//   appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || 'YOUR_APP_ID',
// };

// export const isFirebaseConfigured =
//   Boolean(firebaseConfig.apiKey) &&
//   Boolean(firebaseConfig.projectId) &&
//   firebaseConfig.apiKey !== PLACEHOLDER_API_KEY &&
//   firebaseConfig.projectId !== PLACEHOLDER_PROJECT_ID;

// const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// let db;
// try {
//   // Auto-detect long polling improves Firestore reliability inside React Native / Expo Go.
//   db = initializeFirestore(app, {
//     experimentalAutoDetectLongPolling: true,
//   });
// } catch {
//   db = getFirestore(app);
// }

// export { app, db };



// import { initializeApp } from 'firebase/app';
// import { getFirestore } from 'firebase/firestore';

// const firebaseConfig = {
//   apiKey: 'AIzaSyDwLJd0Zs8fqk-WkfSn8pzvqv7WGomKV3k',
//   authDomain: 't2generalstore-df3dc.firebaseapp.com',
//   projectId: 't2generalstore-df3dc',
//   storageBucket: 't2generalstore-df3dc.firebasestorage.app',
//   messagingSenderId: '205173434520',
//   appId: '1:205173434520:web:a04cb01345a69d2290c8ed',
//   measurementId: 'G-9WEQ3FNZFE',
// };

// const app = initializeApp(firebaseConfig);
// export const db = getFirestore(app);



import { initializeApp } from 'firebase/app';
import { initializeFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyDwLJd0Zs8fqk-WkfSn8pzvqv7WGomKV3k',
  authDomain: 't2generalstore-df3dc.firebaseapp.com',
  projectId: 't2generalstore-df3dc',
  storageBucket: 't2generalstore-df3dc.firebasestorage.app',
  messagingSenderId: '205173434520',
  appId: '1:205173434520:web:a04cb01345a69d2290c8ed',
  measurementId: 'G-9WEQ3FNZFE',
};

const app = initializeApp(firebaseConfig);

// Fixes React Native / Android Firestore connection drops
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
});