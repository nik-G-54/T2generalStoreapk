// import React, { useState } from 'react';
// import {
//   ActivityIndicator,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import { APP_CONFIG, COLORS, RADII, SPACING, TYPOGRAPHY } from '../constants/theme';

// function formatPrice(price) {
//   if (price === null || price === undefined || Number.isNaN(Number(price))) {
//     return null;
//   }
//   return `${APP_CONFIG.CURRENCY_SYMBOL}${Number(price).toFixed(2)}`;
// }

// export function SearchResultBox({
//   query,
//   isSearching,
//   hasMatch,
//   searchResults,
//   submitting,
//   onSubmitInquiry,
// }) {
//   const [customerNote, setCustomerNote] = useState('');
//   const [customFormQuery, setCustomFormQuery] = useState(null);
//   const [errorState, setErrorState] = useState({ query: '', message: null });

//   const showCustomForm = customFormQuery === query;
//   const localError = errorState.query === query ? errorState.message : null;

//   if (!isSearching) {
//     return null;
//   }

//   const handleSend = async (itemName, matchedProductId = null) => {
//     setErrorState({ query, message: null });
//     try {
//       await onSubmitInquiry({
//         itemName,
//         customerNote,
//         matchedProductId,
//       });
//       setCustomerNote('');
//       setCustomFormQuery(null);
//     } catch (err) {
//       setErrorState({
//         query,
//         message: err?.message || 'Unable to send inquiry right now.',
//       });
//     }
//   };

//   if (hasMatch) {
//     return (
//       <View style={styles.matchContainer}>
//         <View style={styles.matchBanner}>
//           <Text style={styles.matchBannerTitle}>
//             Found {searchResults.length} matching {searchResults.length === 1 ? 'item' : 'items'}
//           </Text>
//           <Text style={styles.matchBannerSubtitle}>Live store catalog</Text>
//         </View>

//         {searchResults.map(({ item }) => {
//           const priceLabel = formatPrice(item.price);
//           return (
//             <View key={item.id} style={styles.productCard}>
//               <View style={styles.productHeader}>
//                 <View style={styles.productTitleGroup}>
//                   <Text style={styles.productName}>{item.name}</Text>
//                   {item.category ? (
//                     <Text style={styles.productCategory}>{item.category}</Text>
//                   ) : null}
//                 </View>
//                 <View
//                   style={[
//                     styles.stockBadge,
//                     item.inStock ? styles.inStockBadge : styles.outOfStockBadge,
//                   ]}
//                 >
//                   <Text
//                     style={[
//                       styles.stockBadgeText,
//                       item.inStock ? styles.inStockText : styles.outOfStockText,
//                     ]}
//                   >
//                     {item.inStock ? 'In Stock' : 'Out of Stock'}
//                   </Text>
//                 </View>
//               </View>

//               <View style={styles.metaRow}>
//                 {priceLabel ? <Text style={styles.metaChip}>{priceLabel}</Text> : null}
//                 {item.aisle ? <Text style={styles.metaChip}>Aisle: {item.aisle}</Text> : null}
//               </View>

//               {item.notes ? <Text style={styles.productNotes}>{item.notes}</Text> : null}

//               {!item.inStock ? (
//                 <TouchableOpacity
//                   onPress={() => handleSend(item.name, item.id)}
//                   disabled={submitting}
//                   style={styles.restockButton}
//                   activeOpacity={0.8}
//                 >
//                   <Text style={styles.restockButtonText}>
//                     {submitting ? 'Sending...' : 'Ask Store About Restock'}
//                   </Text>
//                 </TouchableOpacity>
//               ) : null}
//             </View>
//           );
//         })}

//         {!showCustomForm ? (
//           <TouchableOpacity
//             onPress={() => setCustomFormQuery(query)}
//             style={styles.altInquiryToggle}
//             activeOpacity={0.7}
//           >
//             <Text style={styles.altInquiryText}>
//               Not what you meant? Ask us about “{query}”
//             </Text>
//           </TouchableOpacity>
//         ) : (
//           <View style={styles.fallbackCard}>
//             <Text style={styles.fallbackTitle}>Ask about “{query}”</Text>
//             <TextInput
//               value={customerNote}
//               onChangeText={setCustomerNote}
//               placeholder="Optional note (brand, size, quantity...)"
//               placeholderTextColor={COLORS.textMuted}
//               style={styles.noteInput}
//               multiline
//             />
//             {localError ? <Text style={styles.errorText}>{localError}</Text> : null}
//             <TouchableOpacity
//               onPress={() => handleSend(query)}
//               disabled={submitting || query.length < 2}
//               style={[
//                 styles.submitButton,
//                 (submitting || query.length < 2) && styles.disabledButton,
//               ]}
//               activeOpacity={0.85}
//             >
//               {submitting ? (
//                 <ActivityIndicator color={COLORS.textOnPrimary} size="small" />
//               ) : (
//                 <Text style={styles.submitButtonText}>Send Inquiry to Store</Text>
//               )}
//             </TouchableOpacity>
//           </View>
//         )}
//       </View>
//     );
//   }

//   return (
//     <View style={styles.fallbackCard}>
//       <Text style={styles.fallbackEyebrow}>Not in our live list yet</Text>
//       <Text style={styles.fallbackTitle}>Ask us about “{query}”</Text>
//       <Text style={styles.fallbackDescription}>
//         We may still have it on the shelf or can order it for you. Send a quick inquiry and
//         track our reply right below.
//       </Text>

//       {query.length < 2 ? (
//         <Text style={styles.minCharsHint}>Type at least 2 characters to send an inquiry.</Text>
//       ) : (
//         <>
//           <TextInput
//             value={customerNote}
//             onChangeText={setCustomerNote}
//             placeholder="Optional note (brand, size, quantity...)"
//             placeholderTextColor={COLORS.textMuted}
//             style={styles.noteInput}
//             multiline
//           />
//           {localError ? <Text style={styles.errorText}>{localError}</Text> : null}
//           <TouchableOpacity
//             onPress={() => handleSend(query)}
//             disabled={submitting}
//             style={[styles.submitButton, submitting && styles.disabledButton]}
//             activeOpacity={0.85}
//           >
//             {submitting ? (
//               <ActivityIndicator color={COLORS.textOnPrimary} size="small" />
//             ) : (
//               <Text style={styles.submitButtonText}>Send Inquiry to Store</Text>
//             )}
//           </TouchableOpacity>
//         </>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   matchContainer: {
//     marginTop: SPACING.md,
//     gap: SPACING.sm,
//   },
//   matchBanner: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     backgroundColor: COLORS.primaryLight,
//     paddingHorizontal: SPACING.md,
//     paddingVertical: SPACING.sm,
//     borderRadius: RADII.sm,
//     borderLeftWidth: 4,
//     borderLeftColor: COLORS.primary,
//   },
//   matchBannerTitle: {
//     fontSize: 13,
//     fontWeight: '700',
//     color: COLORS.primaryDark,
//   },
//   matchBannerSubtitle: {
//     fontSize: 11,
//     fontWeight: '600',
//     color: COLORS.primary,
//   },
//   productCard: {
//     backgroundColor: COLORS.surface,
//     borderRadius: RADII.md,
//     padding: SPACING.md,
//     borderWidth: 1,
//     borderColor: COLORS.border,
//   },
//   productHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//     gap: SPACING.sm,
//   },
//   productTitleGroup: {
//     flex: 1,
//   },
//   productName: {
//     fontSize: 16,
//     fontWeight: '700',
//     color: COLORS.text,
//   },
//   productCategory: {
//     fontSize: 12,
//     color: COLORS.textSecondary,
//     marginTop: 2,
//   },
//   stockBadge: {
//     paddingHorizontal: SPACING.sm,
//     paddingVertical: 4,
//     borderRadius: RADII.full,
//   },
//   inStockBadge: {
//     backgroundColor: COLORS.successBg,
//   },
//   outOfStockBadge: {
//     backgroundColor: COLORS.dangerBg,
//   },
//   stockBadgeText: {
//     fontSize: 11,
//     fontWeight: '700',
//   },
//   inStockText: {
//     color: COLORS.success,
//   },
//   outOfStockText: {
//     color: COLORS.danger,
//   },
//   metaRow: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     gap: SPACING.sm,
//     marginTop: SPACING.sm,
//   },
//   metaChip: {
//     fontSize: 12,
//     fontWeight: '600',
//     color: COLORS.text,
//     backgroundColor: COLORS.surfaceMuted,
//     paddingHorizontal: SPACING.sm,
//     paddingVertical: 3,
//     borderRadius: RADII.sm,
//   },
//   productNotes: {
//     ...TYPOGRAPHY.caption,
//     color: COLORS.textSecondary,
//     marginTop: SPACING.sm,
//   },
//   restockButton: {
//     marginTop: SPACING.md,
//     backgroundColor: COLORS.accentLight,
//     borderWidth: 1,
//     borderColor: COLORS.accent,
//     paddingVertical: SPACING.sm,
//     borderRadius: RADII.sm,
//     alignItems: 'center',
//   },
//   restockButtonText: {
//     fontSize: 13,
//     fontWeight: '700',
//     color: COLORS.warning,
//   },
//   altInquiryToggle: {
//     paddingVertical: SPACING.xs,
//     alignItems: 'center',
//   },
//   altInquiryText: {
//     fontSize: 13,
//     fontWeight: '600',
//     color: COLORS.primary,
//     textDecorationLine: 'underline',
//   },
//   fallbackCard: {
//     marginTop: SPACING.md,
//     backgroundColor: COLORS.accentLight,
//     borderRadius: RADII.md,
//     padding: SPACING.lg,
//     borderWidth: 1,
//     borderColor: '#FDE68A',
//   },
//   fallbackEyebrow: {
//     fontSize: 11,
//     fontWeight: '700',
//     color: COLORS.warning,
//     textTransform: 'uppercase',
//     letterSpacing: 0.6,
//   },
//   fallbackTitle: {
//     fontSize: 17,
//     fontWeight: '700',
//     color: COLORS.text,
//     marginTop: 4,
//   },
//   fallbackDescription: {
//     fontSize: 13,
//     lineHeight: 19,
//     color: COLORS.textSecondary,
//     marginTop: SPACING.xs,
//   },
//   minCharsHint: {
//     fontSize: 12,
//     color: COLORS.warning,
//     fontWeight: '600',
//     marginTop: SPACING.sm,
//   },
//   noteInput: {
//     marginTop: SPACING.md,
//     backgroundColor: COLORS.surface,
//     borderWidth: 1,
//     borderColor: COLORS.border,
//     borderRadius: RADII.sm,
//     paddingHorizontal: SPACING.md,
//     paddingVertical: SPACING.sm,
//     fontSize: 14,
//     color: COLORS.text,
//     minHeight: 44,
//   },
//   errorText: {
//     marginTop: SPACING.xs,
//     fontSize: 12,
//     color: COLORS.danger,
//     fontWeight: '600',
//   },
//   submitButton: {
//     marginTop: SPACING.md,
//     backgroundColor: COLORS.primary,
//     paddingVertical: SPACING.md,
//     borderRadius: RADII.sm,
//     alignItems: 'center',
//   },
//   disabledButton: {
//     opacity: 0.6,
//   },
//   submitButtonText: {
//     color: COLORS.textOnPrimary,
//     fontSize: 14,
//     fontWeight: '700',
//   },
// });




import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

export default function SearchResultBox({ query, results, onSendInquiry, submitting }) {
  if (!query.trim()) return null;

  if (results.length > 0) {
    return (
      <View style={styles.container}>
        <View style={styles.yesBanner}>
          <Text style={styles.yesTitle}>✅ Yes! We sell this product in our shop:</Text>
        </View>
        {results.slice(0, 6).map((item, idx) => (
          <View key={`${item}-${idx}`} style={styles.matchRow}>
            <Text style={styles.matchText}>• {item}</Text>
          </View>
        ))}
      </View>
    );
  }

  return (
    <View style={styles.warmBox}>
      <Text style={styles.warmTitle}>🤔 Not listed yet, but we might have it!</Text>
      <Text style={styles.warmDesc}>
        Please visit our store or tap below to send a quick inquiry to the shopkeeper.
      </Text>
      <TouchableOpacity
        style={[styles.inquiryBtn, submitting && { opacity: 0.6 }]}
        disabled={submitting}
        onPress={onSendInquiry}
      >
        <Text style={styles.inquiryBtnText}>
          {submitting ? 'Sending...' : `📩 Ask Shopkeeper About "${query.trim()}"`}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 18 },
  yesBanner: {
    backgroundColor: COLORS.successBg,
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
  yesTitle: {
    color: COLORS.successText,
    fontWeight: '700',
    fontSize: 15,
  },
  matchRow: {
    paddingVertical: 5,
    paddingHorizontal: 10,
  },
  matchText: {
    fontSize: 16,
    color: COLORS.textPrimary,
    fontWeight: '500',
  },
  warmBox: {
    backgroundColor: COLORS.warningBg,
    borderColor: COLORS.warningBorder,
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginBottom: 18,
  },
  warmTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.warningTitle,
    marginBottom: 6,
  },
  warmDesc: {
    fontSize: 14,
    color: COLORS.warningText,
    lineHeight: 20,
    marginBottom: 12,
  },
  inquiryBtn: {
    backgroundColor: COLORS.warningBtn,
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  inquiryBtnText: {
    color: COLORS.surface,
    fontWeight: '700',
    fontSize: 14,
  },
});