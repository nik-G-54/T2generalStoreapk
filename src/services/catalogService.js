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
// } from 'firebase/firestore';
// import { db, isFirebaseConfigured } from '../config/firebase';
// import { APP_CONFIG } from '../constants/theme';

// const productsRef = () => collection(db, APP_CONFIG.COLLECTIONS.PRODUCTS);

// function normalizeKeywords(keywords) {
//   if (Array.isArray(keywords)) {
//     return keywords.map((kw) => String(kw).trim()).filter(Boolean);
//   }
//   if (typeof keywords === 'string') {
//     return keywords
//       .split(',')
//       .map((kw) => kw.trim())
//       .filter(Boolean);
//   }
//   return [];
// }

// function assertConfigured() {
//   if (!isFirebaseConfigured) {
//     throw new Error(
//       'Firebase is not configured yet. Add your Firebase credentials in src/config/firebase.js or EXPO_PUBLIC_FIREBASE_* env vars.'
//     );
//   }
// }

// export function subscribeCatalog(onData, onError) {
//   if (!isFirebaseConfigured) {
//     onData([]);
//     return () => {};
//   }

//   const q = query(productsRef(), orderBy('name', 'asc'));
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

// export async function addProduct({
//   name,
//   category = '',
//   price = null,
//   aisle = '',
//   inStock = true,
//   keywords = [],
//   notes = '',
// }) {
//   assertConfigured();

//   const trimmedName = String(name || '').trim();
//   if (!trimmedName) {
//     throw new Error('Product name is required.');
//   }

//   const parsedPrice =
//     price === '' || price === null || price === undefined ? null : Number(price);

//   const payload = {
//     name: trimmedName,
//     category: String(category || '').trim(),
//     price: Number.isFinite(parsedPrice) ? parsedPrice : null,
//     aisle: String(aisle || '').trim(),
//     inStock: Boolean(inStock),
//     keywords: normalizeKeywords(keywords),
//     notes: String(notes || '').trim(),
//     createdAt: serverTimestamp(),
//     updatedAt: serverTimestamp(),
//   };

//   const docRef = await addDoc(productsRef(), payload);
//   return docRef.id;
// }

// export async function updateProduct(productId, updates) {
//   assertConfigured();

//   if (!productId) {
//     throw new Error('Product ID is required.');
//   }

//   const payload = { ...updates, updatedAt: serverTimestamp() };
//   if ('name' in payload) {
//     payload.name = String(payload.name || '').trim();
//   }
//   if ('category' in payload) {
//     payload.category = String(payload.category || '').trim();
//   }
//   if ('aisle' in payload) {
//     payload.aisle = String(payload.aisle || '').trim();
//   }
//   if ('notes' in payload) {
//     payload.notes = String(payload.notes || '').trim();
//   }
//   if ('keywords' in payload) {
//     payload.keywords = normalizeKeywords(payload.keywords);
//   }
//   if ('price' in payload) {
//     const parsed =
//       payload.price === '' || payload.price === null || payload.price === undefined
//         ? null
//         : Number(payload.price);
//     payload.price = Number.isFinite(parsed) ? parsed : null;
//   }

//   await updateDoc(doc(db, APP_CONFIG.COLLECTIONS.PRODUCTS, productId), payload);
// }

// export async function toggleProductStock(productId, currentInStock) {
//   return updateProduct(productId, { inStock: !currentInStock });
// }

// export async function deleteProduct(productId) {
//   assertConfigured();

//   if (!productId) {
//     throw new Error('Product ID is required.');
//   }

//   await deleteDoc(doc(db, APP_CONFIG.COLLECTIONS.PRODUCTS, productId));
// }



import {
  doc,
  onSnapshot,
  setDoc,
  updateDoc,
  arrayUnion,
  arrayRemove,
} from 'firebase/firestore';
import { db } from '../config/firebase';

const CATALOG_DOC = doc(db, 'shop', 'catalog');

export const subscribeToCatalog = (onUpdate, onError) => {
  return onSnapshot(
    CATALOG_DOC,
    (snapshot) => {
      if (snapshot.exists()) {
        onUpdate(snapshot.data().items || []);
      } else {
        setDoc(CATALOG_DOC, { items: [] });
        onUpdate([]);
      }
    },
    onError
  );
};

export const addCatalogItem = async (itemName) => {
  const cleaned = itemName.trim();
  if (!cleaned) return;
  await updateDoc(CATALOG_DOC, { items: arrayUnion(cleaned) });
};

export const removeCatalogItem = async (itemName) => {
  await updateDoc(CATALOG_DOC, { items: arrayRemove(itemName) });
};

export const updateCatalogItem = async (currentItems, oldName, newName) => {
  const cleaned = newName.trim();
  if (!cleaned || oldName === cleaned) return;
  const updatedList = currentItems.map((item) =>
    item === oldName ? cleaned : item
  );
  await setDoc(CATALOG_DOC, { items: updatedList });
};