# T2generalStoreapk

Mobile catalog search and customer item inquiry app for **T2 General Store**, built with Expo, React Native, Fuse.js, and Firebase Firestore.

## Features
- **Live Catalog Search:** Fuzzy product search with Fuse.js showing stock status, price, and aisle.
- **Warm Fallback Inquiries:** Customers can request unlisted or out-of-stock items and track store replies via an anonymous device ID.
- **Hidden Admin Mode:** Long-press the store header and enter the admin PIN (`1234` default in `src/constants/theme.js`) to manage inquiries and inventory.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Add your Firebase configuration in `src/config/firebase.js` (or set `EXPO_PUBLIC_FIREBASE_*` environment variables).
3. Start the app:
   ```bash
   npx expo start
   ```
