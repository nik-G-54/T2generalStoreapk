// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { useEffect, useState } from 'react';
// import { APP_CONFIG } from '../constants/theme';

// function generateDeviceId() {
//   const timePart = Date.now().toString(36);
//   const randomPart = Math.random().toString(36).slice(2, 10);
//   return `dev_${timePart}_${randomPart}`;
// }

// export function useDeviceId() {
//   const [deviceId, setDeviceId] = useState(null);
//   const [loadingDeviceId, setLoadingDeviceId] = useState(true);

//   useEffect(() => {
//     let cancelled = false;

//     async function loadOrCreateDeviceId() {
//       try {
//         const existingId = await AsyncStorage.getItem(APP_CONFIG.DEVICE_ID_STORAGE_KEY);
//         if (existingId) {
//           if (!cancelled) setDeviceId(existingId);
//           return;
//         }

//         const newId = generateDeviceId();
//         await AsyncStorage.setItem(APP_CONFIG.DEVICE_ID_STORAGE_KEY, newId);
//         if (!cancelled) setDeviceId(newId);
//       } catch {
//         if (!cancelled) {
//           setDeviceId(generateDeviceId());
//         }
//       } finally {
//         if (!cancelled) setLoadingDeviceId(false);
//       }
//     }

//     loadOrCreateDeviceId();

//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   return { deviceId, loadingDeviceId };
// }



import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 't2_store_device_id';

export const useDeviceId = () => {
  const [deviceId, setDeviceId] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const initDevice = async () => {
      let id = await AsyncStorage.getItem(STORAGE_KEY);
      if (!id) {
        id = `dev_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
        await AsyncStorage.setItem(STORAGE_KEY, id);
      }
      if (isMounted) setDeviceId(id);
    };

    initDevice();
    return () => {
      isMounted = false;
    };
  }, []);

  return deviceId;
};