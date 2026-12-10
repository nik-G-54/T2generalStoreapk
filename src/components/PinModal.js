// import React, { useState } from 'react';
// import {
//   KeyboardAvoidingView,
//   Modal,
//   Platform,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import { APP_CONFIG, COLORS, RADII, SPACING } from '../constants/theme';

// function PinDialog({ onClose, onSuccess, expectedPin }) {
//   const [pin, setPin] = useState('');
//   const [error, setError] = useState('');

//   const handleVerify = () => {
//     if (pin.trim() === expectedPin) {
//       setPin('');
//       setError('');
//       onSuccess();
//     } else {
//       setError('Incorrect PIN. Please try again.');
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       style={styles.backdrop}
//     >
//       <View style={styles.dialog}>
//         <Text style={styles.title}>Admin Access</Text>
//         <Text style={styles.subtitle}>
//           Enter your store PIN to manage inquiries and inventory.
//         </Text>

//         <TextInput
//           value={pin}
//           onChangeText={(text) => {
//             setPin(text);
//             if (error) setError('');
//           }}
//           placeholder="Enter PIN"
//           placeholderTextColor={COLORS.textMuted}
//           keyboardType="number-pad"
//           secureTextEntry
//           maxLength={8}
//           autoFocus
//           onSubmitEditing={handleVerify}
//           style={styles.input}
//         />

//         {error ? <Text style={styles.errorText}>{error}</Text> : null}

//         <View style={styles.actions}>
//           <TouchableOpacity
//             onPress={onClose}
//             style={styles.cancelButton}
//             activeOpacity={0.75}
//           >
//             <Text style={styles.cancelText}>Cancel</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             onPress={handleVerify}
//             style={styles.verifyButton}
//             activeOpacity={0.85}
//           >
//             <Text style={styles.verifyText}>Unlock</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </KeyboardAvoidingView>
//   );
// }

// export function PinModal({
//   visible,
//   onClose,
//   onSuccess,
//   expectedPin = APP_CONFIG.ADMIN_PIN,
// }) {
//   return (
//     <Modal
//       visible={visible}
//       transparent
//       animationType="fade"
//       onRequestClose={onClose}
//     >
//       {visible ? (
//         <PinDialog
//           onClose={onClose}
//           onSuccess={onSuccess}
//           expectedPin={expectedPin}
//         />
//       ) : null}
//     </Modal>
//   );
// }

// const styles = StyleSheet.create({
//   backdrop: {
//     flex: 1,
//     backgroundColor: 'rgba(15, 23, 42, 0.55)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     padding: SPACING.lg,
//   },
//   dialog: {
//     width: '100%',
//     maxWidth: 360,
//     backgroundColor: COLORS.surface,
//     borderRadius: RADII.lg,
//     padding: SPACING.xl,
//     borderWidth: 1,
//     borderColor: COLORS.border,
//   },
//   title: {
//     fontSize: 19,
//     fontWeight: '700',
//     color: COLORS.text,
//   },
//   subtitle: {
//     fontSize: 13,
//     color: COLORS.textSecondary,
//     marginTop: SPACING.xs,
//     lineHeight: 18,
//   },
//   input: {
//     marginTop: SPACING.lg,
//     borderWidth: 1,
//     borderColor: COLORS.border,
//     borderRadius: RADII.sm,
//     paddingHorizontal: SPACING.md,
//     paddingVertical: SPACING.md,
//     fontSize: 18,
//     letterSpacing: 6,
//     textAlign: 'center',
//     color: COLORS.text,
//     backgroundColor: COLORS.background,
//   },
//   errorText: {
//     marginTop: SPACING.sm,
//     fontSize: 12,
//     fontWeight: '600',
//     color: COLORS.danger,
//     textAlign: 'center',
//   },
//   actions: {
//     flexDirection: 'row',
//     gap: SPACING.sm,
//     marginTop: SPACING.lg,
//   },
//   cancelButton: {
//     flex: 1,
//     paddingVertical: SPACING.md,
//     borderRadius: RADII.sm,
//     backgroundColor: COLORS.surfaceMuted,
//     alignItems: 'center',
//   },
//   cancelText: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: COLORS.textSecondary,
//   },
//   verifyButton: {
//     flex: 1,
//     paddingVertical: SPACING.md,
//     borderRadius: RADII.sm,
//     backgroundColor: COLORS.primary,
//     alignItems: 'center',
//   },
//   verifyText: {
//     fontSize: 14,
//     fontWeight: '700',
//     color: COLORS.textOnPrimary,
//   },
// });



import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { APP_CONFIG, COLORS } from '../constants/theme';

export default function PinModal({ visible, onClose, onSuccess }) {
  const [pin, setPin] = useState('');

  const handleVerify = () => {
    if (pin === APP_CONFIG.ADMIN_PIN) {
      setPin('');
      onSuccess();
    } else {
      Alert.alert('Incorrect PIN', 'Please enter the valid 4-digit Admin PIN.');
    }
  };

  const handleCancel = () => {
    setPin('');
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>Admin Access</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter 4-digit PIN"
            keyboardType="numeric"
            secureTextEntry
            maxLength={6}
            value={pin}
            onChangeText={setPin}
          />
          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.btn, { backgroundColor: COLORS.successBtn }]}
              onPress={handleVerify}
            >
              <Text style={styles.btnText}>Unlock</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btn, { backgroundColor: COLORS.textSecondary }]}
              onPress={handleCancel}
            >
              <Text style={styles.btnText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 14,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  btn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnText: {
    color: COLORS.surface,
    fontWeight: '700',
    fontSize: 14,
  },
});