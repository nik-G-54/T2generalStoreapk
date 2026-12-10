// import React, { useState } from 'react';
// import { StyleSheet } from 'react-native';
// import { StatusBar } from 'expo-status-bar';
// import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
// import { PinModal } from './src/components/PinModal';
// import { COLORS } from './src/constants/theme';
// import { useCatalog } from './src/hooks/useCatalog';
// import { useDeviceId } from './src/hooks/useDeviceId';
// import { useInquiries } from './src/hooks/useInquiries';
// import { AdminScreen } from './src/screens/AdminScreen';
// import { CustomerScreen } from './src/screens/CustomerScreen';

// export default function App() {
//   const [isAdmin, setIsAdmin] = useState(false);
//   const [pinModalVisible, setPinModalVisible] = useState(false);

//   const { deviceId, loadingDeviceId } = useDeviceId();
//   const catalog = useCatalog();
//   const inquiries = useInquiries({ deviceId, isAdmin });

//   return (
//     <SafeAreaProvider>
//       <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
//         <StatusBar style="light" backgroundColor={COLORS.primary} />

//         {isAdmin ? (
//           <AdminScreen
//             catalog={catalog}
//             inquiries={inquiries}
//             onExitAdmin={() => setIsAdmin(false)}
//           />
//         ) : (
//           <CustomerScreen
//             catalog={catalog}
//             inquiries={inquiries}
//             loadingDeviceId={loadingDeviceId}
//             onOpenAdminPin={() => setPinModalVisible(true)}
//           />
//         )}

//         <PinModal
//           visible={pinModalVisible}
//           onClose={() => setPinModalVisible(false)}
//           onSuccess={() => {
//             setPinModalVisible(false);
//             setIsAdmin(true);
//           }}
//         />
//       </SafeAreaView>
//     </SafeAreaProvider>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: COLORS.primary,
//   },
// });



import React, { useState } from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDeviceId } from './src/hooks/useDeviceId';
import { registerAdminPushToken } from './src/services/notificationService';
import Header from './src/components/Header';
import PinModal from './src/components/PinModal';
import CustomerScreen from './src/screens/CustomerScreen';
import AdminScreen from './src/screens/AdminScreen';
import { COLORS } from './src/constants/theme';

export default function App() {
  const deviceId = useDeviceId();
  const [isAdmin, setIsAdmin] = useState(false);
  const [pinModalVisible, setPinModalVisible] = useState(false);

  const handleSecretTrigger = () => {
    if (isAdmin) {
      setIsAdmin(false);
    } else {
      setPinModalVisible(true);
    }
  };

  const handleAdminUnlock = async () => {
    setPinModalVisible(false);
    setIsAdmin(true);
    await registerAdminPushToken(); // Saves your phone's push token for alerts
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Header isAdmin={isAdmin} onSecretTrigger={handleSecretTrigger} />

      {isAdmin ? <AdminScreen /> : <CustomerScreen deviceId={deviceId} />}

      <PinModal
        visible={pinModalVisible}
        onClose={() => setPinModalVisible(false)}
        onSuccess={handleAdminUnlock}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});