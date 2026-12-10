// import Fuse from 'fuse.js';
// import { useEffect, useMemo, useState } from 'react';
// import { isFirebaseConfigured } from '../config/firebase';
// import { APP_CONFIG } from '../constants/theme';
// import {
//   addProduct,
//   deleteProduct,
//   subscribeCatalog,
//   toggleProductStock,
//   updateProduct,
// } from '../services/catalogService';

// export function useCatalog() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(isFirebaseConfigured);
//   const [error, setError] = useState(null);
//   const [searchQuery, setSearchQuery] = useState('');

//   useEffect(() => {
//     const unsubscribe = subscribeCatalog(
//       (items) => {
//         setError(null);
//         setProducts(items);
//         setLoading(false);
//       },
//       (err) => {
//         setError(err?.message || 'Unable to load store catalog.');
//         setLoading(false);
//       }
//     );

//     return () => unsubscribe();
//   }, []);

//   const fuse = useMemo(() => new Fuse(products, APP_CONFIG.FUSE_OPTIONS), [products]);

//   const trimmedQuery = searchQuery.trim();
//   const isSearching = trimmedQuery.length > 0;

//   const searchResults = useMemo(() => {
//     if (!trimmedQuery) return [];

//     if (trimmedQuery.length === 1) {
//       const needle = trimmedQuery.toLowerCase();
//       return products
//         .filter((item) => item.name?.toLowerCase().includes(needle))
//         .slice(0, 10)
//         .map((item) => ({ item, score: 0.2 }));
//     }

//     return fuse.search(trimmedQuery, { limit: 10 });
//   }, [fuse, products, trimmedQuery]);

//   const bestMatch = searchResults.length > 0 ? searchResults[0].item : null;
//   const hasMatch = searchResults.length > 0;

//   return {
//     products,
//     loading,
//     error,
//     searchQuery,
//     setSearchQuery,
//     trimmedQuery,
//     isSearching,
//     searchResults,
//     bestMatch,
//     hasMatch,
//     addProduct,
//     updateProduct,
//     toggleProductStock,
//     deleteProduct,
//   };
// }





import { useState, useEffect, useMemo } from 'react';
import Fuse from 'fuse.js';
import { subscribeToCatalog } from '../services/catalogService';
import { APP_CONFIG } from '../constants/theme';

export const useCatalog = (searchQuery = '') => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToCatalog(
      (items) => {
        setProducts(items);
        setLoading(false);
      },
      () => setLoading(false)
    );
    return unsubscribe;
  }, []);

  const fuse = useMemo(() => {
    return new Fuse(products, {
      threshold: APP_CONFIG.FUZZY_THRESHOLD,
      ignoreLocation: true,
    });
  }, [products]);

  const searchResults = useMemo(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) return [];
    return fuse.search(trimmed).map((result) => result.item);
  }, [searchQuery, fuse]);

  return { products, searchResults, loading };
};