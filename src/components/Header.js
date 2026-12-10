// import React from 'react';
// import { Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// import { APP_CONFIG, COLORS, RADII, SPACING, TYPOGRAPHY } from '../constants/theme';

// export function Header({
//   title = APP_CONFIG.STORE_NAME,
//   subtitle = APP_CONFIG.STORE_TAGLINE,
//   isAdmin = false,
//   onSecretLongPress,
//   onExitAdmin,
// }) {
//   return (
//     <View style={styles.container}>
//       <Pressable
//         onLongPress={onSecretLongPress}
//         delayLongPress={700}
//         disabled={isAdmin || !onSecretLongPress}
//         style={styles.brandArea}
//       >
//         <View style={styles.titleRow}>
//           <Text style={styles.title} numberOfLines={1}>
//             {title}
//           </Text>
//           {isAdmin ? (
//             <View style={styles.adminBadge}>
//               <Text style={styles.adminBadgeText}>ADMIN</Text>
//             </View>
//           ) : null}
//         </View>
//         {subtitle ? (
//           <Text style={styles.subtitle} numberOfLines={1}>
//             {subtitle}
//           </Text>
//         ) : null}
//       </Pressable>

//       {isAdmin && onExitAdmin ? (
//         <TouchableOpacity
//           onPress={onExitAdmin}
//           style={styles.exitButton}
//           activeOpacity={0.75}
//           accessibilityRole="button"
//           accessibilityLabel="Exit admin mode"
//         >
//           <Text style={styles.exitButtonText}>Exit</Text>
//         </TouchableOpacity>
//       ) : null}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     backgroundColor: COLORS.primary,
//     paddingHorizontal: SPACING.lg,
//     paddingVertical: SPACING.md,
//     borderBottomWidth: 1,
//     borderBottomColor: COLORS.primaryDark,
//   },
//   brandArea: {
//     flex: 1,
//     paddingRight: SPACING.sm,
//   },
//   titleRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: SPACING.sm,
//   },
//   title: {
//     ...TYPOGRAPHY.title,
//     color: COLORS.textOnPrimary,
//   },
//   subtitle: {
//     ...TYPOGRAPHY.subtitle,
//     color: COLORS.primaryLight,
//     marginTop: 2,
//   },
//   adminBadge: {
//     backgroundColor: COLORS.accent,
//     paddingHorizontal: SPACING.sm,
//     paddingVertical: 2,
//     borderRadius: RADII.full,
//   },
//   adminBadgeText: {
//     fontSize: 10,
//     fontWeight: '800',
//     color: COLORS.textOnPrimary,
//     letterSpacing: 0.6,
//   },
//   exitButton: {
//     backgroundColor: COLORS.primaryDark,
//     paddingHorizontal: SPACING.md,
//     paddingVertical: SPACING.xs + 2,
//     borderRadius: RADII.sm,
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.2)',
//   },
//   exitButtonText: {
//     color: COLORS.textOnPrimary,
//     fontSize: 13,
//     fontWeight: '600',
//   },
// });




import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { APP_CONFIG, COLORS } from '../constants/theme';

export default function Header({ isAdmin, onSecretTrigger }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.85}
        delayLongPress={1500}
        onLongPress={onSecretTrigger}
      >
        <Text style={styles.title}>{APP_CONFIG.SHOP_NAME}</Text>
        <Text style={styles.subtitle}>
          {isAdmin
            ? 'ADMIN MODE • Long-press title to exit'
            : 'Search below to check if an item is available in our shop'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingTop: 44,
    paddingBottom: 18,
  },
  title: {
    color: COLORS.surface,
    fontSize: 22,
    fontWeight: '700',
  },
  subtitle: {
    color: COLORS.textMuted,
    fontSize: 13,
    marginTop: 4,
  },
});