// import {
//   addDoc,
//   collection,
//   deleteDoc,
//   doc,
//   onSnapshot,
//   orderBy,
//   query,
//   serverTimestamp,
//   updateDoc,
//   where,
// } from 'firebase/firestore';
// import { db, isFirebaseConfigured } from '../config/firebase';
// import { APP_CONFIG, INQUIRY_STATUS } from '../constants/theme';

// const inquiriesRef = () => collection(db, APP_CONFIG.COLLECTIONS.INQUIRIES);

// function getTimestampMillis(ts) {
//   if (!ts) return 0;
//   if (typeof ts.toMillis === 'function') return ts.toMillis();
//   if (typeof ts.seconds === 'number') return ts.seconds * 1000;
//   return 0;
// }

// function assertConfigured() {
//   if (!isFirebaseConfigured) {
//     throw new Error(
//       'Firebase is not configured yet. Add your Firebase credentials in src/config/firebase.js or EXPO_PUBLIC_FIREBASE_* env vars.'
//     );
//   }
// }

// export function subscribeCustomerInquiries(deviceId, onData, onError) {
//   if (!isFirebaseConfigured || !deviceId) {
//     onData([]);
//     return () => {};
//   }

//   // Sort client-side to avoid requiring a Firestore composite index on (deviceId, createdAt).
//   const q = query(inquiriesRef(), where('deviceId', '==', deviceId));
//   return onSnapshot(
//     q,
//     (snapshot) => {
//       const items = snapshot.docs
//         .map((docSnap) => ({
//           id: docSnap.id,
//           ...docSnap.data(),
//         }))
//         .sort((a, b) => getTimestampMillis(b.createdAt) - getTimestampMillis(a.createdAt));
//       onData(items);
//     },
//     (error) => {
//       if (onError) {
//         onError(error);
//       }
//     }
//   );
// }

// export function subscribeAllInquiries(onData, onError) {
//   if (!isFirebaseConfigured) {
//     onData([]);
//     return () => {};
//   }

//   const q = query(inquiriesRef(), orderBy('createdAt', 'desc'));
//   return onSnapshot(
//     q,
//     (snapshot) => {
//       const items = snapshot.docs.map((docSnap) => ({
//         id: docSnap.id,
//         ...docSnap.data(),
//       }));
//       onData(items);
//     },
//     (error) => {
//       if (onError) {
//         onError(error);
//       }
//     }
//   );
// }

// export async function createInquiry({
//   deviceId,
//   itemName,
//   customerNote = '',
//   matchedProductId = null,
// }) {
//   assertConfigured();

//   const trimmedItem = String(itemName || '').trim();
//   if (!trimmedItem) {
//     throw new Error('Item name is required.');
//   }
//   if (!deviceId) {
//     throw new Error('Device identity is not ready yet.');
//   }

//   const docRef = await addDoc(inquiriesRef(), {
//     deviceId,
//     itemName: trimmedItem,
//     customerNote: String(customerNote || '').trim(),
//     matchedProductId: matchedProductId || null,
//     status: INQUIRY_STATUS.PENDING,
//     adminReply: '',
//     createdAt: serverTimestamp(),
//     updatedAt: serverTimestamp(),
//   });

//   return docRef.id;
// }

// export async function updateInquiry(inquiryId, { status, adminReply }) {
//   assertConfigured();

//   if (!inquiryId) {
//     throw new Error('Inquiry ID is required.');
//   }

//   const payload = { updatedAt: serverTimestamp() };
//   if (status !== undefined) {
//     payload.status = status;
//   }
//   if (adminReply !== undefined) {
//     payload.adminReply = String(adminReply || '').trim();
//   }

//   await updateDoc(doc(db, APP_CONFIG.COLLECTIONS.INQUIRIES, inquiryId), payload);
// }

// export async function deleteInquiry(inquiryId) {
//   assertConfigured();

//   if (!inquiryId) {
//     throw new Error('Inquiry ID is required.');
//   }

//   await deleteDoc(doc(db, APP_CONFIG.COLLECTIONS.INQUIRIES, inquiryId));
// }





import {
  collection,
  addDoc,
  updateDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { addCatalogItem } from './catalogService';
import { notifyAdminOfInquiry } from './notificationService';

const INQUIRIES_COL = collection(db, 'inquiries');

export const subscribeToInquiries = (onUpdate, onError) => {
  const q = query(INQUIRIES_COL, orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      onUpdate(items);
    },
    onError
  );
};

export const createInquiry = async ({ queryText, deviceId }) => {
  const cleaned = queryText.trim();
  if (!cleaned || !deviceId) return;

  await addDoc(INQUIRIES_COL, {
    queryText: cleaned,
    deviceId,
    status: 'pending',
    createdAt: serverTimestamp(),
  });

  // Ping admin phone status bar
  await notifyAdminOfInquiry(cleaned);
};

export const approveAndAddInquiry = async (inquiry) => {
  await addCatalogItem(inquiry.queryText);
  await updateDoc(doc(db, 'inquiries', inquiry.id), { status: 'yes' });
};

export const rejectInquiry = async (inquiryId) => {
  await updateDoc(doc(db, 'inquiries', inquiryId), { status: 'no' });
};