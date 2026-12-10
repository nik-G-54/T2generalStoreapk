// import React, { useState } from 'react';
// import {
//   ActivityIndicator,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
//   StyleSheet,
//   Text,
//   View,
// } from 'react-native';
// import { Header } from '../components/Header';
// import { InquiryCard } from '../components/InquiryCard';
// import { SearchBar } from '../components/SearchBar';
// import { SearchResultBox } from '../components/SearchResultBox';
// import { isFirebaseConfigured } from '../config/firebase';
// import { COLORS, RADII, SPACING, TYPOGRAPHY } from '../constants/theme';

// export function CustomerScreen({
//   catalog,
//   inquiries,
//   loadingDeviceId,
//   onOpenAdminPin,
// }) {
//   const [sentNotice, setSentNotice] = useState('');

//   const handleSubmitInquiry = async (payload) => {
//     await inquiries.submitInquiry(payload);
//     setSentNotice(`Inquiry sent for "${payload.itemName}". Track updates below.`);
//     catalog.setSearchQuery('');
//   };

//   const isLoadingList = loadingDeviceId || inquiries.loadingCustomer;
//   const activeError = catalog.error || inquiries.error;

//   return (
//     <KeyboardAvoidingView
//       style={styles.root}
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//     >
//       <Header onSecretLongPress={onOpenAdminPin} />

//       <ScrollView
//         style={styles.scroll}
//         contentContainerStyle={styles.content}
//         keyboardShouldPersistTaps="handled"
//       >
//         {!isFirebaseConfigured ? (
//           <View style={styles.setupBanner}>
//             <Text style={styles.setupTitle}>Firebase Setup Needed</Text>
//             <Text style={styles.setupText}>
//               Add your Firebase config in src/config/firebase.js (or EXPO_PUBLIC_FIREBASE_*
//               variables) to sync catalog and inquiries live.
//             </Text>
//           </View>
//         ) : null}

//         {activeError ? (
//           <View style={styles.errorBanner}>
//             <Text style={styles.errorBannerText}>{activeError}</Text>
//           </View>
//         ) : null}

//         <SearchBar
//           value={catalog.searchQuery}
//           onChangeText={(text) => {
//             if (sentNotice) setSentNotice('');
//             catalog.setSearchQuery(text);
//           }}
//           onClear={() => catalog.setSearchQuery('')}
//         />

//         {sentNotice ? (
//           <View style={styles.noticeBanner}>
//             <Text style={styles.noticeText}>{sentNotice}</Text>
//           </View>
//         ) : null}

//         {catalog.loading && catalog.isSearching ? (
//           <View style={styles.loadingRow}>
//             <ActivityIndicator color={COLORS.primary} size="small" />
//             <Text style={styles.loadingText}>Syncing store catalog...</Text>
//           </View>
//         ) : (
//           <SearchResultBox
//             query={catalog.trimmedQuery}
//             isSearching={catalog.isSearching}
//             hasMatch={catalog.hasMatch}
//             searchResults={catalog.searchResults}
//             submitting={inquiries.submitting}
//             onSubmitInquiry={handleSubmitInquiry}
//           />
//         )}

//         <View style={styles.sectionHeader}>
//           <Text style={styles.sectionTitle}>Your Inquiries</Text>
//           <View style={styles.countPill}>
//             <Text style={styles.countPillText}>{inquiries.customerInquiries.length}</Text>
//           </View>
//         </View>

//         {isLoadingList ? (
//           <View style={styles.centerBox}>
//             <ActivityIndicator color={COLORS.primary} />
//             <Text style={styles.mutedText}>Loading your inquiries...</Text>
//           </View>
//         ) : inquiries.customerInquiries.length === 0 ? (
//           <View style={styles.emptyBox}>
//             <Text style={styles.emptyTitle}>No inquiries yet</Text>
//             <Text style={styles.emptySubtitle}>
//               Search above to check if we stock an item. If it isn’t listed, you can ask
//               the store in one tap.
//             </Text>
//           </View>
//         ) : (
//           inquiries.customerInquiries.map((inquiry) => (
//             <InquiryCard
//               key={inquiry.id}
//               inquiry={inquiry}
//               variant="customer"
//               onDelete={inquiries.removeInquiry}
//             />
//           ))
//         )}
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   root: {
//     flex: 1,
//     backgroundColor: COLORS.background,
//   },
//   scroll: {
//     flex: 1,
//   },
//   content: {
//     padding: SPACING.lg,
//     paddingBottom: SPACING.xxl,
//   },
//   setupBanner: {
//     backgroundColor: COLORS.infoBg,
//     borderRadius: RADII.md,
//     padding: SPACING.md,
//     marginBottom: SPACING.md,
//     borderWidth: 1,
//     borderColor: '#BFDBFE',
//   },
//   setupTitle: {
//     fontSize: 13,
//     fontWeight: '700',
//     color: COLORS.info,
//   },
//   setupText: {
//     fontSize: 12,
//     color: COLORS.text,
//     marginTop: 4,
//     lineHeight: 17,
//   },
//   errorBanner: {
//     backgroundColor: COLORS.dangerBg,
//     borderRadius: RADII.sm,
//     padding: SPACING.sm,
//     marginBottom: SPACING.md,
//   },
//   errorBannerText: {
//     fontSize: 12,
//     fontWeight: '600',
//     color: COLORS.danger,
//   },
//   noticeBanner: {
//     marginTop: SPACING.md,
//     backgroundColor: COLORS.successBg,
//     borderRadius: RADII.sm,
//     padding: SPACING.md,
//     borderLeftWidth: 4,
//     borderLeftColor: COLORS.success,
//   },
//   noticeText: {
//     fontSize: 13,
//     fontWeight: '600',
//     color: COLORS.success,
//   },
//   loadingRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: SPACING.sm,
//     marginTop: SPACING.md,
//   },
//   loadingText: {
//     fontSize: 13,
//     color: COLORS.textSecondary,
//   },
//   sectionHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: SPACING.sm,
//     marginTop: SPACING.xl,
//     marginBottom: SPACING.md,
//   },
//   sectionTitle: {
//     ...TYPOGRAPHY.sectionTitle,
//     color: COLORS.text,
//   },
//   countPill: {
//     backgroundColor: COLORS.surfaceMuted,
//     paddingHorizontal: SPACING.sm,
//     paddingVertical: 2,
//     borderRadius: RADII.full,
//   },
//   countPillText: {
//     fontSize: 12,
//     fontWeight: '700',
//     color: COLORS.textSecondary,
//   },
//   centerBox: {
//     paddingVertical: SPACING.xl,
//     alignItems: 'center',
//     gap: SPACING.sm,
//   },
//   mutedText: {
//     fontSize: 13,
//     color: COLORS.textSecondary,
//   },
//   emptyBox: {
//     backgroundColor: COLORS.surface,
//     borderRadius: RADII.md,
//     padding: SPACING.xl,
//     borderWidth: 1,
//     borderColor: COLORS.border,
//     alignItems: 'center',
//   },
//   emptyTitle: {
//     fontSize: 15,
//     fontWeight: '700',
//     color: COLORS.text,
//   },
//   emptySubtitle: {
//     fontSize: 13,
//     color: COLORS.textSecondary,
//     textAlign: 'center',
//     marginTop: SPACING.xs,
//     lineHeight: 19,
//   },
// });




import React, { useState } from 'react';
import { View, Text, FlatList, Alert, StyleSheet } from 'react-native';
import { useCatalog } from '../hooks/useCatalog';
import { useInquiries } from '../hooks/useInquiries';
import { createInquiry } from '../services/inquiryService';
import SearchBar from '../components/SearchBar';
import SearchResultBox from '../components/SearchResultBox';
import InquiryCard from '../components/InquiryCard';
import { COLORS } from '../constants/theme';

export default function CustomerScreen({ deviceId }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { searchResults } = useCatalog(searchQuery);
  const { customerInquiries } = useInquiries(deviceId);

  const handleSendInquiry = async () => {
    const item = searchQuery.trim();
    if (!item) return;

    try {
      setSubmitting(true);
      await createInquiry({ queryText: item, deviceId });
      setSearchQuery('');
      Alert.alert(
        'Inquiry Sent!',
        `We notified the shopkeeper about "${item}". Check "Your Recent Inquiries" below for live confirmation.`
      );
    } catch (error) {
      Alert.alert('Network Error', 'Could not send inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />

      <SearchResultBox
        query={searchQuery}
        results={searchResults}
        onSendInquiry={handleSendInquiry}
        submitting={submitting}
      />

      <Text style={styles.sectionHeader}>Your Recent Inquiries</Text>
      <FlatList
        data={customerInquiries}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Search any product above. If it is not listed, ask us with 1 tap!
          </Text>
        }
        renderItem={({ item }) => <InquiryCard item={item} isAdminView={false} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primaryLight,
    marginBottom: 10,
  },
  emptyText: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    marginTop: 28,
    fontSize: 14,
  },
});