import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { Platform } from 'react-native';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../config/firebase';

const ADMIN_PUSH_DOC = doc(db, 'shop', 'adminPush');

// Show banner & play sound even when the app is open
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

// 1. Call this when Admin unlocks the Admin Panel to register their phone
export const registerAdminPushToken = async () => {
  if (!Device.isDevice) return null;

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('inquiries', {
      name: 'Customer Inquiries',
      importance: 5,
      vibrationPattern: [0, 250, 250, 250],
    });
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  if (finalStatus !== 'granted') return null;

  const projectId =
    Constants?.expoConfig?.extra?.eas?.projectId ??
    Constants?.easConfig?.projectId;

  const tokenData = await Notifications.getExpoPushTokenAsync(
    projectId ? { projectId } : undefined
  );
  const token = tokenData.data;

  // Save admin token to Firestore so customer phones can ping it
  await setDoc(ADMIN_PUSH_DOC, { token }, { merge: true });
  return token;
};

// 2. Call this when a customer submits an inquiry
export const notifyAdminOfInquiry = async (itemName) => {
  try {
    const snap = await getDoc(ADMIN_PUSH_DOC);
    if (!snap.exists() || !snap.data().token) return;

    const adminToken = snap.data().token;

    await fetch('https://exp.host/--/api/v2/push/send', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Accept-encoding': 'gzip, deflate',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to: adminToken,
        sound: 'default',
        channelId: 'inquiries',
        title: 'New Shop Inquiry 🛒',
        body: `A customer is asking: Do you sell "${itemName}"?`,
        data: { itemName },
      }),
    });
  } catch (error) {
    // Fail silently so inquiry still saves even if push fails
    console.log('Push notification skipped:', error.message);
  }
};