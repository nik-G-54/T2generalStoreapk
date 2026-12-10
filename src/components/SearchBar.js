// import React from 'react';
// import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
// import { COLORS, RADII, SPACING, TYPOGRAPHY } from '../constants/theme';

// export function SearchBar({
//   value,
//   onChangeText,
//   placeholder = 'Search groceries, snacks, essentials...',
//   onClear,
//   editable = true,
// }) {
//   const handleClear = () => {
//     if (onClear) {
//       onClear();
//     } else {
//       onChangeText('');
//     }
//   };

//   return (
//     <View style={styles.wrapper}>
//       <Text style={styles.icon} accessible={false}>
//         🔍
//       </Text>
//       <TextInput
//         value={value}
//         onChangeText={onChangeText}
//         placeholder={placeholder}
//         placeholderTextColor={COLORS.textMuted}
//         style={styles.input}
//         returnKeyType="search"
//         autoCorrect={false}
//         autoCapitalize="none"
//         editable={editable}
//         accessibilityLabel="Search store products"
//       />
//       {value.length > 0 ? (
//         <TouchableOpacity
//           onPress={handleClear}
//           style={styles.clearButton}
//           hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
//           accessibilityRole="button"
//           accessibilityLabel="Clear search"
//         >
//           <Text style={styles.clearText}>✕</Text>
//         </TouchableOpacity>
//       ) : null}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   wrapper: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: COLORS.surface,
//     borderWidth: 1,
//     borderColor: COLORS.border,
//     borderRadius: RADII.md,
//     paddingHorizontal: SPACING.md,
//     paddingVertical: SPACING.xs,
//     shadowColor: '#000',
//     shadowOpacity: 0.04,
//     shadowRadius: 6,
//     shadowOffset: { width: 0, height: 2 },
//     elevation: 2,
//   },
//   icon: {
//     fontSize: 16,
//     marginRight: SPACING.sm,
//   },
//   input: {
//     flex: 1,
//     ...TYPOGRAPHY.body,
//     color: COLORS.text,
//     paddingVertical: SPACING.sm,
//   },
//   clearButton: {
//     width: 26,
//     height: 26,
//     borderRadius: RADII.full,
//     backgroundColor: COLORS.surfaceMuted,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginLeft: SPACING.xs,
//   },
//   clearText: {
//     fontSize: 12,
//     fontWeight: '700',
//     color: COLORS.textSecondary,
//   },
// });




import React from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

export default function SearchBar({ value, onChangeText, placeholder }) {
  return (
    <View style={styles.wrapper}>
      <TextInput
        style={styles.input}
        placeholder={placeholder || 'Search product (e.g. Rice, Colgate, Soap)...'}
        placeholderTextColor={COLORS.textMuted}
        value={value}
        onChangeText={onChangeText}
        autoCorrect={false}
      />
      {value.length > 0 && (
        <TouchableOpacity style={styles.clearBtn} onPress={() => onChangeText('')}>
          <Text style={styles.clearText}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderColor: COLORS.inputBorder,
    borderRadius: 12,
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  input: {
    flex: 1,
    paddingVertical: 13,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  clearBtn: {
    padding: 6,
  },
  clearText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
});