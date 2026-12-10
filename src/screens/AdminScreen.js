// import React, { useMemo, useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
//   StyleSheet,
//   Switch,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import { Header } from '../components/Header';
// import { InquiryCard } from '../components/InquiryCard';
// import { SearchBar } from '../components/SearchBar';
// import {
//   APP_CONFIG,
//   COLORS,
//   INQUIRY_STATUS,
//   INQUIRY_STATUS_META,
//   RADII,
//   SPACING,
// } from '../constants/theme';

// const EMPTY_PRODUCT_FORM = {
//   name: '',
//   category: '',
//   price: '',
//   aisle: '',
//   keywords: '',
//   notes: '',
//   inStock: true,
// };

// export function AdminScreen({ catalog, inquiries, onExitAdmin }) {
//   const [activeTab, setActiveTab] = useState('inquiries');
//   const [statusFilter, setStatusFilter] = useState('all');
//   const [productFilter, setProductFilter] = useState('');

//   const [showProductForm, setShowProductForm] = useState(false);
//   const [editingProductId, setEditingProductId] = useState(null);
//   const [productForm, setProductForm] = useState(EMPTY_PRODUCT_FORM);
//   const [savingProduct, setSavingProduct] = useState(false);
//   const [formError, setFormError] = useState('');

//   const pendingCount = useMemo(
//     () =>
//       inquiries.adminInquiries.filter(
//         (item) => item.status === INQUIRY_STATUS.PENDING
//       ).length,
//     [inquiries.adminInquiries]
//   );

//   const filteredInquiries = useMemo(() => {
//     if (statusFilter === 'all') return inquiries.adminInquiries;
//     return inquiries.adminInquiries.filter((item) => item.status === statusFilter);
//   }, [inquiries.adminInquiries, statusFilter]);

//   const filteredProducts = useMemo(() => {
//     const q = productFilter.trim().toLowerCase();
//     if (!q) return catalog.products;
//     return catalog.products.filter(
//       (item) =>
//         item.name?.toLowerCase().includes(q) ||
//         item.category?.toLowerCase().includes(q) ||
//         item.aisle?.toLowerCase().includes(q)
//     );
//   }, [catalog.products, productFilter]);

//   const openAddForm = () => {
//     setEditingProductId(null);
//     setProductForm(EMPTY_PRODUCT_FORM);
//     setFormError('');
//     setShowProductForm(true);
//   };

//   const openEditForm = (product) => {
//     setEditingProductId(product.id);
//     setProductForm({
//       name: product.name || '',
//       category: product.category || '',
//       price:
//         product.price !== null && product.price !== undefined
//           ? String(product.price)
//           : '',
//       aisle: product.aisle || '',
//       keywords: Array.isArray(product.keywords) ? product.keywords.join(', ') : '',
//       notes: product.notes || '',
//       inStock: Boolean(product.inStock),
//     });
//     setFormError('');
//     setShowProductForm(true);
//   };

//   const handleSaveProduct = async () => {
//     if (!productForm.name.trim()) {
//       setFormError('Product name is required.');
//       return;
//     }

//     setSavingProduct(true);
//     setFormError('');
//     try {
//       if (editingProductId) {
//         await catalog.updateProduct(editingProductId, productForm);
//       } else {
//         await catalog.addProduct(productForm);
//       }
//       setShowProductForm(false);
//       setEditingProductId(null);
//       setProductForm(EMPTY_PRODUCT_FORM);
//     } catch (err) {
//       setFormError(err?.message || 'Could not save product.');
//     } finally {
//       setSavingProduct(false);
//     }
//   };

//   const handleDeleteProduct = (product) => {
//     Alert.alert('Delete Product', `Remove "${product.name}" from catalog?`, [
//       { text: 'Cancel', style: 'cancel' },
//       {
//         text: 'Delete',
//         style: 'destructive',
//         onPress: () => catalog.deleteProduct(product.id),
//       },
//     ]);
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.root}
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//     >
//       <Header
//         isAdmin
//         subtitle="Manage customer inquiries & store inventory"
//         onExitAdmin={onExitAdmin}
//       />

//       <View style={styles.tabBar}>
//         <TouchableOpacity
//           onPress={() => setActiveTab('inquiries')}
//           style={[styles.tabButton, activeTab === 'inquiries' && styles.tabActive]}
//           activeOpacity={0.8}
//         >
//           <Text
//             style={[
//               styles.tabText,
//               activeTab === 'inquiries' && styles.tabTextActive,
//             ]}
//           >
//             Inquiries ({inquiries.adminInquiries.length})
//           </Text>
//           {pendingCount > 0 ? (
//             <View style={styles.pendingDot}>
//               <Text style={styles.pendingDotText}>{pendingCount}</Text>
//             </View>
//           ) : null}
//         </TouchableOpacity>

//         <TouchableOpacity
//           onPress={() => setActiveTab('products')}
//           style={[styles.tabButton, activeTab === 'products' && styles.tabActive]}
//           activeOpacity={0.8}
//         >
//           <Text
//             style={[
//               styles.tabText,
//               activeTab === 'products' && styles.tabTextActive,
//             ]}
//           >
//             Products ({catalog.products.length})
//           </Text>
//         </TouchableOpacity>
//       </View>

//       <ScrollView
//         style={styles.scroll}
//         contentContainerStyle={styles.content}
//         keyboardShouldPersistTaps="handled"
//       >
//         {activeTab === 'inquiries' ? (
//           <>
//             <ScrollView
//               horizontal
//               showsHorizontalScrollIndicator={false}
//               contentContainerStyle={styles.filterRow}
//             >
//               {['all', ...Object.values(INQUIRY_STATUS)].map((statusKey) => {
//                 const selected = statusFilter === statusKey;
//                 const label =
//                   statusKey === 'all'
//                     ? 'All'
//                     : INQUIRY_STATUS_META[statusKey]?.label || statusKey;
//                 return (
//                   <TouchableOpacity
//                     key={statusKey}
//                     onPress={() => setStatusFilter(statusKey)}
//                     style={[
//                       styles.filterChip,
//                       selected && styles.filterChipSelected,
//                     ]}
//                   >
//                     <Text
//                       style={[
//                         styles.filterChipText,
//                         selected && styles.filterChipTextSelected,
//                       ]}
//                     >
//                       {label}
//                     </Text>
//                   </TouchableOpacity>
//                 );
//               })}
//             </ScrollView>

//             {inquiries.loadingAdmin ? (
//               <View style={styles.centerBox}>
//                 <ActivityIndicator color={COLORS.primary} />
//                 <Text style={styles.mutedText}>Loading inquiries...</Text>
//               </View>
//             ) : filteredInquiries.length === 0 ? (
//               <View style={styles.emptyCard}>
//                 <Text style={styles.emptyTitle}>No inquiries in this view</Text>
//                 <Text style={styles.emptySubtitle}>
//                   New customer requests will appear here in real time.
//                 </Text>
//               </View>
//             ) : (
//               filteredInquiries.map((inquiry) => (
//                 <InquiryCard
//                   key={inquiry.id}
//                   inquiry={inquiry}
//                   variant="admin"
//                   onUpdateStatus={inquiries.updateInquiryStatus}
//                   onDelete={inquiries.removeInquiry}
//                 />
//               ))
//             )}
//           </>
//         ) : (
//           <>
//             <View style={styles.productToolbar}>
//               <View style={styles.searchWrap}>
//                 <SearchBar
//                   value={productFilter}
//                   onChangeText={setProductFilter}
//                   placeholder="Filter catalog..."
//                 />
//               </View>
//               <TouchableOpacity
//                 onPress={showProductForm ? () => setShowProductForm(false) : openAddForm}
//                 style={styles.addButton}
//                 activeOpacity={0.85}
//               >
//                 <Text style={styles.addButtonText}>
//                   {showProductForm ? 'Close' : '+ Add'}
//                 </Text>
//               </TouchableOpacity>
//             </View>

//             {showProductForm ? (
//               <View style={styles.formCard}>
//                 <Text style={styles.formTitle}>
//                   {editingProductId ? 'Edit Product' : 'Add New Product'}
//                 </Text>

//                 <TextInput
//                   value={productForm.name}
//                   onChangeText={(name) => setProductForm((prev) => ({ ...prev, name }))}
//                   placeholder="Product name *"
//                   placeholderTextColor={COLORS.textMuted}
//                   style={styles.input}
//                 />

//                 <View style={styles.rowInputs}>
//                   <TextInput
//                     value={productForm.category}
//                     onChangeText={(category) =>
//                       setProductForm((prev) => ({ ...prev, category }))
//                     }
//                     placeholder="Category"
//                     placeholderTextColor={COLORS.textMuted}
//                     style={[styles.input, styles.halfInput]}
//                   />
//                   <TextInput
//                     value={productForm.price}
//                     onChangeText={(price) =>
//                       setProductForm((prev) => ({ ...prev, price }))
//                     }
//                     placeholder={`Price (${APP_CONFIG.CURRENCY_SYMBOL})`}
//                     placeholderTextColor={COLORS.textMuted}
//                     keyboardType="decimal-pad"
//                     style={[styles.input, styles.halfInput]}
//                   />
//                 </View>

//                 <View style={styles.rowInputs}>
//                   <TextInput
//                     value={productForm.aisle}
//                     onChangeText={(aisle) =>
//                       setProductForm((prev) => ({ ...prev, aisle }))
//                     }
//                     placeholder="Aisle / Shelf"
//                     placeholderTextColor={COLORS.textMuted}
//                     style={[styles.input, styles.halfInput]}
//                   />
//                   <TextInput
//                     value={productForm.keywords}
//                     onChangeText={(keywords) =>
//                       setProductForm((prev) => ({ ...prev, keywords }))
//                     }
//                     placeholder="Keywords (comma separated)"
//                     placeholderTextColor={COLORS.textMuted}
//                     style={[styles.input, styles.halfInput]}
//                   />
//                 </View>

//                 <TextInput
//                   value={productForm.notes}
//                   onChangeText={(notes) => setProductForm((prev) => ({ ...prev, notes }))}
//                   placeholder="Notes (pack size, brand...)"
//                   placeholderTextColor={COLORS.textMuted}
//                   style={styles.input}
//                 />

//                 <View style={styles.switchRow}>
//                   <Text style={styles.switchLabel}>Currently in stock</Text>
//                   <Switch
//                     value={productForm.inStock}
//                     onValueChange={(inStock) =>
//                       setProductForm((prev) => ({ ...prev, inStock }))
//                     }
//                     trackColor={{ false: COLORS.border, true: COLORS.primaryLight }}
//                     thumbColor={productForm.inStock ? COLORS.primary : COLORS.textMuted}
//                   />
//                 </View>

//                 {formError ? <Text style={styles.errorText}>{formError}</Text> : null}

//                 <TouchableOpacity
//                   onPress={handleSaveProduct}
//                   disabled={savingProduct}
//                   style={[styles.saveButton, savingProduct && styles.disabled]}
//                   activeOpacity={0.85}
//                 >
//                   {savingProduct ? (
//                     <ActivityIndicator color={COLORS.textOnPrimary} size="small" />
//                   ) : (
//                     <Text style={styles.saveButtonText}>
//                       {editingProductId ? 'Update Product' : 'Save Product'}
//                     </Text>
//                   )}
//                 </TouchableOpacity>
//               </View>
//             ) : null}

//             {catalog.loading ? (
//               <View style={styles.centerBox}>
//                 <ActivityIndicator color={COLORS.primary} />
//                 <Text style={styles.mutedText}>Loading catalog...</Text>
//               </View>
//             ) : filteredProducts.length === 0 ? (
//               <View style={styles.emptyCard}>
//                 <Text style={styles.emptyTitle}>No products found</Text>
//                 <Text style={styles.emptySubtitle}>
//                   Tap “+ Add” to add items to your store catalog.
//                 </Text>
//               </View>
//             ) : (
//               filteredProducts.map((product) => (
//                 <View key={product.id} style={styles.productRow}>
//                   <View style={styles.productInfo}>
//                     <Text style={styles.productName}>{product.name}</Text>
//                     <Text style={styles.productMeta}>
//                       {[
//                         product.category,
//                         product.price !== null && product.price !== undefined
//                           ? `${APP_CONFIG.CURRENCY_SYMBOL}${Number(product.price).toFixed(2)}`
//                           : null,
//                         product.aisle ? `Aisle ${product.aisle}` : null,
//                       ]
//                         .filter(Boolean)
//                         .join(' • ') || 'No extra details'}
//                     </Text>
//                   </View>

//                   <View style={styles.productActions}>
//                     <TouchableOpacity
//                       onPress={() =>
//                         catalog.toggleProductStock(product.id, product.inStock)
//                       }
//                       style={[
//                         styles.stockPill,
//                         product.inStock ? styles.stockPillIn : styles.stockPillOut,
//                       ]}
//                     >
//                       <Text
//                         style={[
//                           styles.stockPillText,
//                           product.inStock
//                             ? styles.stockPillTextIn
//                             : styles.stockPillTextOut,
//                         ]}
//                       >
//                         {product.inStock ? 'In Stock' : 'Out'}
//                       </Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity
//                       onPress={() => openEditForm(product)}
//                       style={styles.iconAction}
//                     >
//                       <Text style={styles.editText}>Edit</Text>
//                     </TouchableOpacity>

//                     <TouchableOpacity
//                       onPress={() => handleDeleteProduct(product)}
//                       style={styles.iconAction}
//                     >
//                       <Text style={styles.deleteText}>Del</Text>
//                     </TouchableOpacity>
//                   </View>
//                 </View>
//               ))
//             )}
//           </>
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
//   tabBar: {
//     flexDirection: 'row',
//     backgroundColor: COLORS.surface,
//     borderBottomWidth: 1,
//     borderBottomColor: COLORS.border,
//     paddingHorizontal: SPACING.md,
//     gap: SPACING.sm,
//   },
//   tabButton: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: SPACING.xs,
//     paddingVertical: SPACING.md,
//     borderBottomWidth: 2,
//     borderBottomColor: 'transparent',
//   },
//   tabActive: {
//     borderBottomColor: COLORS.primary,
//   },
//   tabText: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: COLORS.textSecondary,
//   },
//   tabTextActive: {
//     color: COLORS.primary,
//     fontWeight: '700',
//   },
//   pendingDot: {
//     backgroundColor: COLORS.accent,
//     borderRadius: RADII.full,
//     paddingHorizontal: 6,
//     paddingVertical: 1,
//   },
//   pendingDotText: {
//     fontSize: 11,
//     fontWeight: '800',
//     color: COLORS.textOnPrimary,
//   },
//   scroll: {
//     flex: 1,
//   },
//   content: {
//     padding: SPACING.lg,
//     paddingBottom: SPACING.xxl,
//   },
//   filterRow: {
//     gap: SPACING.xs,
//     paddingBottom: SPACING.md,
//   },
//   filterChip: {
//     paddingHorizontal: SPACING.md,
//     paddingVertical: 6,
//     borderRadius: RADII.full,
//     backgroundColor: COLORS.surface,
//     borderWidth: 1,
//     borderColor: COLORS.border,
//   },
//   filterChipSelected: {
//     backgroundColor: COLORS.primary,
//     borderColor: COLORS.primary,
//   },
//   filterChipText: {
//     fontSize: 12,
//     fontWeight: '600',
//     color: COLORS.textSecondary,
//   },
//   filterChipTextSelected: {
//     color: COLORS.textOnPrimary,
//   },
//   productToolbar: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: SPACING.sm,
//     marginBottom: SPACING.md,
//   },
//   searchWrap: {
//     flex: 1,
//   },
//   addButton: {
//     backgroundColor: COLORS.primary,
//     paddingHorizontal: SPACING.md,
//     paddingVertical: SPACING.md,
//     borderRadius: RADII.md,
//   },
//   addButtonText: {
//     color: COLORS.textOnPrimary,
//     fontSize: 14,
//     fontWeight: '700',
//   },
//   formCard: {
//     backgroundColor: COLORS.surface,
//     borderRadius: RADII.md,
//     padding: SPACING.lg,
//     borderWidth: 1,
//     borderColor: COLORS.border,
//     marginBottom: SPACING.lg,
//     gap: SPACING.sm,
//   },
//   formTitle: {
//     fontSize: 16,
//     fontWeight: '700',
//     color: COLORS.text,
//     marginBottom: SPACING.xs,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: COLORS.border,
//     borderRadius: RADII.sm,
//     paddingHorizontal: SPACING.md,
//     paddingVertical: SPACING.sm,
//     fontSize: 14,
//     color: COLORS.text,
//     backgroundColor: COLORS.background,
//   },
//   rowInputs: {
//     flexDirection: 'row',
//     gap: SPACING.sm,
//   },
//   halfInput: {
//     flex: 1,
//   },
//   switchRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingVertical: SPACING.xs,
//   },
//   switchLabel: {
//     fontSize: 14,
//     fontWeight: '600',
//     color: COLORS.text,
//   },
//   errorText: {
//     fontSize: 12,
//     fontWeight: '600',
//     color: COLORS.danger,
//   },
//   saveButton: {
//     backgroundColor: COLORS.primary,
//     paddingVertical: SPACING.md,
//     borderRadius: RADII.sm,
//     alignItems: 'center',
//     marginTop: SPACING.xs,
//   },
//   disabled: {
//     opacity: 0.6,
//   },
//   saveButtonText: {
//     color: COLORS.textOnPrimary,
//     fontSize: 14,
//     fontWeight: '700',
//   },
//   productRow: {
//     backgroundColor: COLORS.surface,
//     borderRadius: RADII.md,
//     padding: SPACING.md,
//     borderWidth: 1,
//     borderColor: COLORS.border,
//     marginBottom: SPACING.sm,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     gap: SPACING.sm,
//   },
//   productInfo: {
//     flex: 1,
//   },
//   productName: {
//     fontSize: 15,
//     fontWeight: '700',
//     color: COLORS.text,
//   },
//   productMeta: {
//     fontSize: 12,
//     color: COLORS.textSecondary,
//     marginTop: 2,
//   },
//   productActions: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: SPACING.xs,
//   },
//   stockPill: {
//     paddingHorizontal: SPACING.sm,
//     paddingVertical: 5,
//     borderRadius: RADII.full,
//   },
//   stockPillIn: {
//     backgroundColor: COLORS.successBg,
//   },
//   stockPillOut: {
//     backgroundColor: COLORS.dangerBg,
//   },
//   stockPillText: {
//     fontSize: 11,
//     fontWeight: '700',
//   },
//   stockPillTextIn: {
//     color: COLORS.success,
//   },
//   stockPillTextOut: {
//     color: COLORS.danger,
//   },
//   iconAction: {
//     paddingHorizontal: SPACING.xs + 2,
//     paddingVertical: 5,
//   },
//   editText: {
//     fontSize: 12,
//     fontWeight: '600',
//     color: COLORS.primary,
//   },
//   deleteText: {
//     fontSize: 12,
//     fontWeight: '600',
//     color: COLORS.danger,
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
//   emptyCard: {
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
//     marginTop: SPACING.xs,
//     textAlign: 'center',
//   },
// });




import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from 'react-native';
import { useCatalog } from '../hooks/useCatalog';
import { useInquiries } from '../hooks/useInquiries';
import {
  addCatalogItem,
  removeCatalogItem,
  updateCatalogItem,
} from '../services/catalogService';
import {
  approveAndAddInquiry,
  rejectInquiry,
} from '../services/inquiryService';
import InquiryCard from '../components/InquiryCard';
import { COLORS } from '../constants/theme';

export default function AdminScreen() {
  const [activeTab, setActiveTab] = useState('inquiries'); // 'inquiries' | 'catalog'
  const [newProduct, setNewProduct] = useState('');
  const [catalogFilter, setCatalogFilter] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [editValue, setEditValue] = useState('');

  const { products } = useCatalog();
  const { pendingInquiries } = useInquiries();

  const handleAdd = async () => {
    if (!newProduct.trim()) return;
    await addCatalogItem(newProduct);
    setNewProduct('');
  };

  const handleSaveEdit = async () => {
    if (!editValue.trim() || !editingItem) return;
    await updateCatalogItem(products, editingItem, editValue);
    setEditingItem(null);
    setEditValue('');
  };

  const filteredProducts = [...products]
    .reverse()
    .filter((p) => p.toLowerCase().includes(catalogFilter.toLowerCase()));

  return (
    <View style={styles.container}>
      {/* Tab Switcher */}
      <View style={styles.tabRow}>
        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'inquiries' && styles.tabActive]}
          onPress={() => setActiveTab('inquiries')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'inquiries' && styles.tabTextActive,
            ]}
          >
            Inquiries ({pendingInquiries.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tabBtn, activeTab === 'catalog' && styles.tabActive]}
          onPress={() => setActiveTab('catalog')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'catalog' && styles.tabTextActive,
            ]}
          >
            Products ({products.length})
          </Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'inquiries' ? (
        <FlatList
          data={pendingInquiries}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <Text style={styles.emptyText}>No pending inquiries right now.</Text>
          }
          renderItem={({ item }) => (
            <InquiryCard
              item={item}
              isAdminView
              onApprove={approveAndAddInquiry}
              onReject={rejectInquiry}
            />
          )}
        />
      ) : (
        <View style={{ flex: 1 }}>
          {/* Add New Item Bar */}
          <View style={styles.addRow}>
            <TextInput
              style={[styles.input, { flex: 1, marginBottom: 0 }]}
              placeholder="Add new item (e.g. Basmati Rice)"
              value={newProduct}
              onChangeText={setNewProduct}
            />
            <TouchableOpacity style={styles.addBtn} onPress={handleAdd}>
              <Text style={styles.addBtnText}>+ Add</Text>
            </TouchableOpacity>
          </View>

          {/* Filter Existing Items */}
          <TextInput
            style={styles.input}
            placeholder="Filter your products..."
            value={catalogFilter}
            onChangeText={setCatalogFilter}
          />

          <FlatList
            data={filteredProducts}
            keyExtractor={(item, idx) => `${item}-${idx}`}
            renderItem={({ item }) => (
              <View style={styles.productRow}>
                {editingItem === item ? (
                  <View style={styles.editRow}>
                    <TextInput
                      style={[styles.input, { flex: 1, marginBottom: 0, paddingVertical: 6 }]}
                      value={editValue}
                      onChangeText={setEditValue}
                    />
                    <TouchableOpacity style={styles.saveBtn} onPress={handleSaveEdit}>
                      <Text style={styles.addBtnText}>Save</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <>
                    <Text style={styles.productName}>{item}</Text>
                    <View style={styles.rowActions}>
                      <TouchableOpacity
                        onPress={() => {
                          setEditingItem(item);
                          setEditValue(item);
                        }}
                      >
                        <Text style={styles.editLink}>Edit</Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => removeCatalogItem(item)}>
                        <Text style={styles.deleteLink}>Delete</Text>
                      </TouchableOpacity>
                    </View>
                  </>
                )}
              </View>
            )}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  tabRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  tabBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: COLORS.border,
    alignItems: 'center',
  },
  tabActive: { backgroundColor: COLORS.primary },
  tabText: { fontWeight: '600', color: COLORS.primaryLight },
  tabTextActive: { color: COLORS.surface },
  addRow: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  addBtn: {
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  saveBtn: {
    backgroundColor: COLORS.successBtn,
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  addBtnText: { color: COLORS.surface, fontWeight: '700' },
  input: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    marginBottom: 12,
  },
  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: 14,
    borderRadius: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  editRow: { flex: 1, flexDirection: 'row', gap: 8 },
  productName: { fontSize: 16, color: COLORS.textPrimary, flex: 1 },
  rowActions: { flexDirection: 'row', gap: 14 },
  editLink: { color: COLORS.accent, fontWeight: '600' },
  deleteLink: { color: COLORS.danger, fontWeight: '600' },
  emptyText: {
    textAlign: 'center',
    color: COLORS.textSecondary,
    marginTop: 28,
    fontSize: 14,
  },
});