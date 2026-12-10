// import { useCallback, useEffect, useState } from 'react';
// import { isFirebaseConfigured } from '../config/firebase';
// import {
//   createInquiry,
//   deleteInquiry,
//   subscribeAllInquiries,
//   subscribeCustomerInquiries,
//   updateInquiry,
// } from '../services/inquiryService';

// export function useInquiries({ deviceId, isAdmin = false }) {
//   const [customerInquiries, setCustomerInquiries] = useState([]);
//   const [adminInquiries, setAdminInquiries] = useState([]);
//   const [loadedDeviceId, setLoadedDeviceId] = useState(null);
//   const [loadedAdmin, setLoadedAdmin] = useState(false);
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (!deviceId) {
//       return undefined;
//     }

//     const unsubscribe = subscribeCustomerInquiries(
//       deviceId,
//       (items) => {
//         setCustomerInquiries(items);
//         setLoadedDeviceId(deviceId);
//       },
//       (err) => {
//         setError(err?.message || 'Unable to sync your inquiries.');
//         setLoadedDeviceId(deviceId);
//       }
//     );

//     return () => unsubscribe();
//   }, [deviceId]);

//   useEffect(() => {
//     if (!isAdmin) {
//       return undefined;
//     }

//     const unsubscribe = subscribeAllInquiries(
//       (items) => {
//         setAdminInquiries(items);
//         setLoadedAdmin(true);
//       },
//       (err) => {
//         setError(err?.message || 'Unable to sync customer inquiries.');
//         setLoadedAdmin(true);
//       }
//     );

//     return () => unsubscribe();
//   }, [isAdmin]);

//   const submitInquiry = useCallback(
//     async ({ itemName, customerNote = '', matchedProductId = null }) => {
//       setSubmitting(true);
//       setError(null);
//       try {
//         return await createInquiry({
//           deviceId,
//           itemName,
//           customerNote,
//           matchedProductId,
//         });
//       } catch (err) {
//         setError(err?.message || 'Could not send inquiry.');
//         throw err;
//       } finally {
//         setSubmitting(false);
//       }
//     },
//     [deviceId]
//   );

//   const updateInquiryStatus = useCallback(async (inquiryId, updates) => {
//     setError(null);
//     try {
//       await updateInquiry(inquiryId, updates);
//     } catch (err) {
//       setError(err?.message || 'Could not update inquiry.');
//       throw err;
//     }
//   }, []);

//   const removeInquiry = useCallback(async (inquiryId) => {
//     setError(null);
//     try {
//       await deleteInquiry(inquiryId);
//     } catch (err) {
//       setError(err?.message || 'Could not delete inquiry.');
//       throw err;
//     }
//   }, []);

//   return {
//     customerInquiries: deviceId ? customerInquiries : [],
//     adminInquiries: isAdmin ? adminInquiries : [],
//     loadingCustomer: Boolean(deviceId) && isFirebaseConfigured && loadedDeviceId !== deviceId,
//     loadingAdmin: Boolean(isAdmin) && isFirebaseConfigured && !loadedAdmin,
//     submitting,
//     error,
//     submitInquiry,
//     updateInquiryStatus,
//     removeInquiry,
//   };
// }





import { useState, useEffect, useMemo } from 'react';
import { subscribeToInquiries } from '../services/inquiryService';

export const useInquiries = (deviceId) => {
  const [allInquiries, setAllInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToInquiries(
      (items) => {
        setAllInquiries(items);
        setLoading(false);
      },
      () => setLoading(false)
    );
    return unsubscribe;
  }, []);

  const customerInquiries = useMemo(
    () => allInquiries.filter((item) => item.deviceId === deviceId),
    [allInquiries, deviceId]
  );

  const pendingInquiries = useMemo(
    () => allInquiries.filter((item) => item.status === 'pending'),
    [allInquiries]
  );

  return { allInquiries, customerInquiries, pendingInquiries, loading };
};