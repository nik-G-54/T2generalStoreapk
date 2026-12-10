// import React, { useState } from 'react';
// import {
//   Alert,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import {
//   COLORS,
//   INQUIRY_STATUS,
//   INQUIRY_STATUS_META,
//   RADII,
//   SPACING,
// } from '../constants/theme';

// function formatTimestamp(ts) {
//   if (!ts) return 'Just now';
//   const date =
//     typeof ts.toDate === 'function'
//       ? ts.toDate()
//       : typeof ts.seconds === 'number'
//         ? new Date(ts.seconds * 1000)
//         : null;

//   if (!date) return 'Just now';

//   const diffMs = Date.now() - date.getTime();
//   const diffMins = Math.floor(diffMs / 60000);
//   if (diffMins < 1) return 'Just now';
//   if (diffMins < 60) return `${diffMins}m ago`;

//   const diffHours = Math.floor(diffMins / 60);
//   if (diffHours < 24) return `${diffHours}h ago`;

//   return date.toLocaleDateString();
// }

// const ADMIN_STATUS_OPTIONS = [
//   INQUIRY_STATUS.PENDING,
//   INQUIRY_STATUS.AVAILABLE,
//   INQUIRY_STATUS.ORDERED,
//   INQUIRY_STATUS.UNAVAILABLE,
// ];

// export function InquiryCard({
//   inquiry,
//   variant = 'customer',
//   onUpdateStatus,
//   onDelete,
// }) {
//   const [replyDraftOverride, setReplyDraftOverride] = useState(null);
//   const [saving, setSaving] = useState(false);

//   const replyDraft = replyDraftOverride ?? (inquiry.adminReply || '');

//   const statusMeta =
//     INQUIRY_STATUS_META[inquiry.status] || INQUIRY_STATUS_META[INQUIRY_STATUS.PENDING];

//   const isAdmin = variant === 'admin';

//   const handleStatusChange = async (nextStatus) => {
//     if (!onUpdateStatus || saving) return;
//     setSaving(true);
//     try {
//       await onUpdateStatus(inquiry.id, { status: nextStatus });
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleSaveReply = async () => {
//     if (!onUpdateStatus || saving) return;
//     setSaving(true);
//     try {
//       await onUpdateStatus(inquiry.id, { adminReply: replyDraft });
//       setReplyDraftOverride(null);
//     } finally {
//       setSaving(false);
//     }
//   };

//   const confirmDelete = () => {
//     if (!onDelete) return;
//     Alert.alert('Remove Inquiry', `Remove "${inquiry.itemName}"?`, [
//       { text: 'Cancel', style: 'cancel' },
//       {
//         text: 'Remove',
//         style: 'destructive',
//         onPress: () => onDelete(inquiry.id),
//       },
//     ]);
//   };

//   return (
//     <View style={styles.card}>
//       <View style={styles.topRow}>
//         <View style={styles.titleBlock}>
//           <Text style={styles.itemName}>{inquiry.itemName}</Text>
//           <Text style={styles.timestamp}>{formatTimestamp(inquiry.createdAt)}</Text>
//         </View>

//         <View
//           style={[
//             styles.statusBadge,
//             { backgroundColor: statusMeta.backgroundColor },
//           ]}
//         >
//           <Text style={[styles.statusText, { color: statusMeta.color }]}>
//             {statusMeta.label}
//           </Text>
//         </View>
//       </View>

//       {inquiry.customerNote ? (
//         <View style={styles.noteBox}>
//           <Text style={styles.noteLabel}>Customer note:</Text>
//           <Text style={styles.noteText}>{inquiry.customerNote}</Text>
//         </View>
//       ) : null}

//       {!isAdmin && inquiry.adminReply ? (
//         <View style={styles.replyBox}>
//           <Text style={styles.replyLabel}>Store reply:</Text>
//           <Text style={styles.replyText}>{inquiry.adminReply}</Text>
//         </View>
//       ) : null}

//       {isAdmin ? (
//         <View style={styles.adminControls}>
//           <Text style={styles.controlLabel}>Update status</Text>
//           <View style={styles.statusPillRow}>
//             {ADMIN_STATUS_OPTIONS.map((statusKey) => {
//               const optionMeta = INQUIRY_STATUS_META[statusKey];
//               const selected = inquiry.status === statusKey;
//               return (
//                 <TouchableOpacity
//                   key={statusKey}
//                   onPress={() => handleStatusChange(statusKey)}
//                   disabled={saving}
//                   style={[
//                     styles.statusOptionPill,
//                     selected && {
//                       backgroundColor: optionMeta.backgroundColor,
//                       borderColor: optionMeta.color,
//                     },
//                   ]}
//                   activeOpacity={0.8}
//                 >
//                   <Text
//                     style={[
//                       styles.statusOptionText,
//                       selected && { color: optionMeta.color, fontWeight: '700' },
//                     ]}
//                   >
//                     {optionMeta.label}
//                   </Text>
//                 </TouchableOpacity>
//               );
//             })}
//           </View>

//           <Text style={styles.controlLabel}>Store reply</Text>
//           <View style={styles.replyInputRow}>
//             <TextInput
//               value={replyDraft}
//               onChangeText={setReplyDraftOverride}
//               placeholder="Write a reply for the customer..."
//               placeholderTextColor={COLORS.textMuted}
//               style={styles.replyInput}
//             />
//             <TouchableOpacity
//               onPress={handleSaveReply}
//               disabled={saving}
//               style={[styles.saveReplyButton, saving && styles.disabled]}
//               activeOpacity={0.8}
//             >
//               <Text style={styles.saveReplyText}>{saving ? '...' : 'Save'}</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       ) : null}

//       {onDelete ? (
//         <View style={styles.footerRow}>
//           {isAdmin && inquiry.deviceId ? (
//             <Text style={styles.deviceHint} numberOfLines={1}>
//               Device: {inquiry.deviceId.slice(0, 14)}…
//             </Text>
//           ) : (
//             <View />
//           )}
//           <TouchableOpacity onPress={confirmDelete} hitSlop={8}>
//             <Text style={styles.deleteText}>{isAdmin ? 'Delete' : 'Remove'}</Text>
//           </TouchableOpacity>
//         </View>
//       ) : null}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   card: {
//     backgroundColor: COLORS.surface,
//     borderRadius: RADII.md,
//     padding: SPACING.md,
//     borderWidth: 1,
//     borderColor: COLORS.border,
//     marginBottom: SPACING.sm,
//   },
//   topRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//     gap: SPACING.sm,
//   },
//   titleBlock: {
//     flex: 1,
//   },
//   itemName: {
//     fontSize: 16,
//     fontWeight: '700',
//     color: COLORS.text,
//   },
//   timestamp: {
//     fontSize: 11,
//     color: COLORS.textMuted,
//     marginTop: 2,
//   },
//   statusBadge: {
//     paddingHorizontal: SPACING.sm,
//     paddingVertical: 4,
//     borderRadius: RADII.full,
//   },
//   statusText: {
//     fontSize: 11,
//     fontWeight: '700',
//   },
//   noteBox: {
//     marginTop: SPACING.sm,
//     backgroundColor: COLORS.surfaceMuted,
//     padding: SPACING.sm,
//     borderRadius: RADII.sm,
//   },
//   noteLabel: {
//     fontSize: 11,
//     fontWeight: '700',
//     color: COLORS.textSecondary,
//   },
//   noteText: {
//     fontSize: 13,
//     color: COLORS.text,
//     marginTop: 2,
//   },
//   replyBox: {
//     marginTop: SPACING.sm,
//     backgroundColor: COLORS.primaryLight,
//     padding: SPACING.sm,
//     borderRadius: RADII.sm,
//     borderLeftWidth: 3,
//     borderLeftColor: COLORS.primary,
//   },
//   replyLabel: {
//     fontSize: 11,
//     fontWeight: '700',
//     color: COLORS.primaryDark,
//   },
//   replyText: {
//     fontSize: 13,
//     color: COLORS.text,
//     marginTop: 2,
//   },
//   adminControls: {
//     marginTop: SPACING.md,
//     paddingTop: SPACING.sm,
//     borderTopWidth: 1,
//     borderTopColor: COLORS.border,
//   },
//   controlLabel: {
//     fontSize: 11,
//     fontWeight: '700',
//     color: COLORS.textSecondary,
//     textTransform: 'uppercase',
//     letterSpacing: 0.4,
//     marginBottom: SPACING.xs,
//     marginTop: SPACING.xs,
//   },
//   statusPillRow: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     gap: SPACING.xs,
//     marginBottom: SPACING.xs,
//   },
//   statusOptionPill: {
//     paddingHorizontal: SPACING.sm,
//     paddingVertical: 5,
//     borderRadius: RADII.full,
//     borderWidth: 1,
//     borderColor: COLORS.border,
//     backgroundColor: COLORS.surfaceMuted,
//   },
//   statusOptionText: {
//     fontSize: 12,
//     color: COLORS.textSecondary,
//     fontWeight: '600',
//   },
//   replyInputRow: {
//     flexDirection: 'row',
//     gap: SPACING.xs,
//     alignItems: 'center',
//   },
//   replyInput: {
//     flex: 1,
//     borderWidth: 1,
//     borderColor: COLORS.border,
//     borderRadius: RADII.sm,
//     paddingHorizontal: SPACING.sm,
//     paddingVertical: SPACING.xs + 2,
//     fontSize: 13,
//     color: COLORS.text,
//     backgroundColor: COLORS.background,
//   },
//   saveReplyButton: {
//     backgroundColor: COLORS.primary,
//     paddingHorizontal: SPACING.md,
//     paddingVertical: SPACING.sm,
//     borderRadius: RADII.sm,
//   },
//   saveReplyText: {
//     color: COLORS.textOnPrimary,
//     fontSize: 12,
//     fontWeight: '700',
//   },
//   disabled: {
//     opacity: 0.6,
//   },
//   footerRow: {
//     marginTop: SPACING.sm,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   deviceHint: {
//     fontSize: 11,
//     color: COLORS.textMuted,
//     maxWidth: '70%',
//   },
//   deleteText: {
//     fontSize: 12,
//     fontWeight: '600',
//     color: COLORS.danger,
//   },
// });




import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

export default function InquiryCard({ item, isAdminView, onApprove, onReject }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        {isAdminView ? `Customer asked: "${item.queryText}"` : item.queryText}
      </Text>

      {isAdminView ? (
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.btn, { backgroundColor: COLORS.successBtn }]}
            onPress={() => onApprove(item)}
          >
            <Text style={styles.btnText}>✅ Yes, Add & Reply</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btn, { backgroundColor: COLORS.danger }]}
            onPress={() => onReject(item.id)}
          >
            <Text style={styles.btnText}>❌ Not Available</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          {item.status === 'pending' && (
            <Text style={styles.pending}>⏳ Waiting for shopkeeper confirmation...</Text>
          )}
          {item.status === 'yes' && (
            <Text style={styles.yes}>✅ Yes! This product is available in our shop.</Text>
          )}
          {item.status === 'no' && (
            <Text style={styles.no}>❌ Currently not available in our shop.</Text>
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 6,
  },
  btn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnText: {
    color: COLORS.surface,
    fontWeight: '700',
    fontSize: 13,
  },
  pending: { color: COLORS.warningBtn, fontWeight: '500' },
  yes: { color: COLORS.successBtn, fontWeight: '700' },
  no: { color: COLORS.danger, fontWeight: '500' },
});