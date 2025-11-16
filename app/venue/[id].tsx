import { useState, useRef, useMemo, useCallback, useEffect } from 'react';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Animated } from 'react-native';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useMenu } from '@/hooks/data/useMenu';
import { useVenue } from '@/hooks/data/useVenue';
import { useCart } from '@/contexts/cart-context';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Icon } from '@/components/ui/icon';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { MenuItem, ItemModifier, MenuItemWithModifiers } from '@/lib/types/database';

export default function VenueDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { venue, loading: venueLoading } = useVenue(id || null);
  const { categories, loading: menuLoading, error } = useMenu(id || null);
  const cart = useCart();
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<MenuItemWithModifiers | null>(null);
  const [showItemModal, setShowItemModal] = useState(false);
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const router = useRouter();
  const slideAnim = useRef(new Animated.Value(200)).current;
  const prevItemCount = useRef(0);

  const loading = venueLoading || menuLoading;

  // Animate footer up when first item is added
  useEffect(() => {
    const itemCount = cart.getItemCount();

    if (!cart.hasAnimatedFooter && prevItemCount.current === 0 && itemCount > 0) {
      cart.setHasAnimatedFooter(true);
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }).start();
    }

    if (itemCount === 0) {
      slideAnim.setValue(200);
    }

    prevItemCount.current = itemCount;
  }, [cart.items.length, cart.hasAnimatedFooter, slideAnim]);

  const handleOpenItem = useCallback((item: MenuItemWithModifiers) => {
    setSelectedItem(item);
    setShowItemModal(true);
  }, []);

  const handleCloseItemModal = useCallback(() => {
    setShowItemModal(false);
    setSelectedItem(null);
  }, []);

  const handleViewOrder = useCallback(() => {
    router.push('/(tabs)');
    // The global order sheet will be accessible from the tabs
  }, [router]);

  // Show loading skeleton
  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <Stack.Screen
          options={{
            title: 'Loading...',
            headerLargeTitle: false,
          }}
        />
        <View style={styles.loadingSkeleton}>
          <View style={[styles.skeletonBox, styles.skeletonHeader]} />
          <View style={[styles.skeletonBox, styles.skeletonTabs]} />
          <View style={styles.skeletonItems}>
            {[1, 2, 3, 4, 5].map((i) => (
              <View key={i} style={[styles.skeletonBox, styles.skeletonItem]} />
            ))}
          </View>
        </View>
      </ThemedView>
    );
  }

  if (error || !categories.length) {
    return (
      <ThemedView style={styles.centerContainer}>
        <Icon name="exclamationmark.triangle" size={48} color={colors.tint} />
        <ThemedText type="subtitle" style={styles.errorText}>
          Unable to load menu
        </ThemedText>
      </ThemedView>
    );
  }

  // Filter categories based on selection (null = show all)
  const filteredCategories = selectedCategoryId
    ? categories.filter(cat => cat.id === selectedCategoryId)
    : categories;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemedView style={styles.container}>
        <Stack.Screen
          options={{
            title: venue?.name || 'Menu',
            headerLargeTitle: false,
          }}
        />

        {/* Venue Header with Meta Info */}
        {venue && (
          <View style={[styles.venueHeader, { borderBottomColor: colors.border }]}>
            <View>
              <View style={styles.venueInfoRow}>
                <Icon name="location.fill" size={14} color={colors.icon} />
                <ThemedText style={styles.venueMetaText}>
                  {venue.address}, {venue.city}, {venue.state}
                </ThemedText>
              </View>
              {venue.phone && (
                <View style={styles.venueInfoRow}>
                  <Icon name="phone.fill" size={14} color={colors.icon} />
                  <ThemedText style={styles.venueMetaText}>{venue.phone}</ThemedText>
                </View>
              )}
            </View>
          </View>
        )}

        {/* Filter Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabsContainer}
          contentContainerStyle={styles.tabsContent}
        >
          {/* All Tab */}
          <Pressable
            style={[
              styles.tab,
              selectedCategoryId === null && {
                backgroundColor: colors.tint,
              },
            ]}
            onPress={() => setSelectedCategoryId(null)}
          >
            <Text
              style={[
                styles.tabText,
                {
                  color: selectedCategoryId === null ? '#fff' : colors.text,
                },
              ]}
            >
              All
            </Text>
          </Pressable>

          {/* Category Tabs */}
          {categories.map((category) => (
            <Pressable
              key={category.id}
              style={[
                styles.tab,
                selectedCategoryId === category.id && {
                  backgroundColor: colors.tint,
                },
              ]}
              onPress={() => setSelectedCategoryId(category.id)}
            >
              <Text
                style={[
                  styles.tabText,
                  {
                    color: selectedCategoryId === category.id ? '#fff' : colors.text,
                  },
                ]}
              >
                {category.name}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Menu Items - Grouped by Category */}
        <ScrollView
          style={styles.menuContainer}
          contentContainerStyle={styles.menuContent}
          contentInsetAdjustmentBehavior="automatic"
        >
          {filteredCategories.map((category) => (
            <View key={category.id}>
              {/* Category Header (only show when viewing All) */}
              {selectedCategoryId === null && (
                <ThemedText type="subtitle" style={styles.categoryHeader}>
                  {category.name}
                </ThemedText>
              )}

              {/* Category Items */}
              {category.menu_items.map((item) => (
                <MenuItemCard key={item.id} item={item} onPress={() => handleOpenItem(item)} />
              ))}
            </View>
          ))}
        </ScrollView>

        {/* Item Detail Modal */}
        {selectedItem && (
          <ItemDetailModal
            item={selectedItem}
            visible={showItemModal}
            onClose={handleCloseItemModal}
          />
        )}

        {/* Floating Order Footer */}
        {cart.getItemCount() > 0 && (
          <Animated.View
            style={[
              styles.venueFloatingFooter,
              {
                backgroundColor: colors.tint,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Pressable onPress={handleViewOrder} style={styles.footerPressable}>
              <View style={styles.footerContent}>
                <View style={styles.footerBadge}>
                  <Text style={styles.footerBadgeText}>{cart.getItemCount()}</Text>
                </View>
                <Text style={styles.footerText}>View Order</Text>
                <Text style={styles.footerPrice}>${cart.getTotal().toFixed(2)}</Text>
              </View>
            </Pressable>
          </Animated.View>
        )}
      </ThemedView>
    </GestureHandlerRootView>
  );
}

function ItemDetailModal({
  item,
  visible,
  onClose,
}: {
  item: MenuItemWithModifiers;
  visible: boolean;
  onClose: () => void;
}) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const cart = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedModifiers, setSelectedModifiers] = useState<Set<string>>(new Set());
  const [showAgeVerification, setShowAgeVerification] = useState(false);

  // Group modifiers by type
  const modifiersByType = useMemo(() => {
    const groups: Record<string, ItemModifier[]> = {};
    item.item_modifiers.forEach((modifier) => {
      const type = modifier.modifier_type || 'other';
      if (!groups[type]) {
        groups[type] = [];
      }
      groups[type].push(modifier);
    });
    return groups;
  }, [item.item_modifiers]);

  const toggleModifier = (modifierId: string) => {
    const newSelected = new Set(selectedModifiers);
    if (newSelected.has(modifierId)) {
      newSelected.delete(modifierId);
    } else {
      newSelected.add(modifierId);
    }
    setSelectedModifiers(newSelected);
  };

  const calculateTotal = () => {
    let total = item.base_price * quantity;
    selectedModifiers.forEach((modifierId) => {
      const modifier = item.item_modifiers.find((m) => m.id === modifierId);
      if (modifier) {
        total += modifier.price_adjustment * quantity;
      }
    });
    return total;
  };

  const handleAddToCart = () => {
    if (!cart.isAgeVerified) {
      setShowAgeVerification(true);
    } else {
      addToOrder();
    }
  };

  const addToOrder = () => {
    cart.addItem(item, quantity, Array.from(selectedModifiers));
    onClose();
  };

  const handleConfirmAge = (isOver21: boolean) => {
    setShowAgeVerification(false);
    if (isOver21) {
      cart.setAgeVerified(true);
      addToOrder();
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <ThemedView style={styles.modalContainer}>
        {/* Close Button */}
        <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
          <Pressable style={styles.closeButton} onPress={onClose}>
            <Icon name="xmark.circle.fill" size={28} color={colors.icon} />
          </Pressable>
        </View>

        <ScrollView
          style={styles.modalScroll}
          contentContainerStyle={styles.modalContent}
          contentInsetAdjustmentBehavior="automatic"
          showsVerticalScrollIndicator={false}
        >
        {/* Large Image */}
        <View style={styles.sheetImageContainer}>
          {item.image_url ? (
            <Image
              source={{ uri: item.image_url }}
              style={styles.sheetImage}
              contentFit="cover"
            />
          ) : (
            <LinearGradient
              colors={['#FF6B9D', '#C239B3', '#667EEA']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.sheetImagePlaceholder}
            >
              <Icon name="wineglass" size={64} color="rgba(255,255,255,0.6)" />
            </LinearGradient>
          )}
        </View>

        {/* Item Info */}
        <View style={styles.sheetInfo}>
          <ThemedText type="title" style={styles.sheetTitle}>
            {item.name}
          </ThemedText>
          {item.description && (
            <ThemedText style={styles.sheetDescription}>{item.description}</ThemedText>
          )}
          <ThemedText type="subtitle" style={[styles.sheetPrice, { color: colors.tint }]}>
            ${item.base_price.toFixed(2)}
          </ThemedText>
        </View>

        {/* Modifiers by Type */}
        {Object.entries(modifiersByType).map(([type, modifiers]) => (
          <View key={type} style={styles.modifierGroup}>
            <ThemedText type="defaultSemiBold" style={styles.modifierGroupTitle}>
              {type.charAt(0).toUpperCase() + type.slice(1)}s
            </ThemedText>
            {modifiers.map((modifier) => (
              <Pressable
                key={modifier.id}
                style={[
                  styles.modifierOption,
                  {
                    backgroundColor: colorScheme === 'dark' ? '#2c2c2e' : '#f5f5f5',
                    borderColor: selectedModifiers.has(modifier.id)
                      ? colors.tint
                      : 'transparent',
                    borderWidth: 2,
                  },
                ]}
                onPress={() => toggleModifier(modifier.id)}
              >
                <View style={styles.modifierOptionContent}>
                  <ThemedText type="defaultSemiBold" style={styles.modifierName}>
                    {modifier.name}
                  </ThemedText>
                  {modifier.description && (
                    <ThemedText style={styles.modifierDescription}>
                      {modifier.description}
                    </ThemedText>
                  )}
                </View>
                {modifier.price_adjustment > 0 && (
                  <ThemedText style={[styles.modifierPrice, { color: colors.tint }]}>
                    +${modifier.price_adjustment.toFixed(2)}
                  </ThemedText>
                )}
              </Pressable>
            ))}
          </View>
        ))}

        {/* Quantity Selector */}
        <View style={styles.quantityContainer}>
          <ThemedText type="defaultSemiBold" style={styles.quantityLabel}>
            Quantity
          </ThemedText>
          <View style={styles.quantityControls}>
            <Pressable
              style={[styles.quantityButton, { backgroundColor: colors.tint }]}
              onPress={() => setQuantity(Math.max(1, quantity - 1))}
            >
              <Icon name="minus" size={20} color="#fff" />
            </Pressable>
            <ThemedText type="title" style={styles.quantityValue}>
              {quantity}
            </ThemedText>
            <Pressable
              style={[styles.quantityButton, { backgroundColor: colors.tint }]}
              onPress={() => setQuantity(quantity + 1)}
            >
              <Icon name="plus" size={20} color="#fff" />
            </Pressable>
          </View>
        </View>
        </ScrollView>

        {/* Add to Order Button - Fixed at Bottom */}
        <View style={styles.modalFooter}>
          <Pressable
            style={[styles.addToCartButton, { backgroundColor: colors.tint }]}
            onPress={handleAddToCart}
          >
            <Text style={styles.addToCartButtonText}>Add to Order</Text>
            <Text style={styles.addToCartButtonPrice}>${calculateTotal().toFixed(2)}</Text>
          </Pressable>
        </View>

        {/* Age Verification Modal */}
        <Modal
          visible={showAgeVerification}
          transparent
          animationType="fade"
          onRequestClose={() => handleConfirmAge(false)}
        >
          <View style={styles.ageModalOverlay}>
            <View
              style={[
                styles.ageModalContent,
                { backgroundColor: colorScheme === 'dark' ? '#1c1c1e' : '#fff' },
              ]}
            >
              <Icon name="checkmark.shield.fill" size={64} color={colors.tint} />
              <ThemedText type="title" style={styles.ageModalTitle}>
                Age Verification
              </ThemedText>
              <ThemedText style={styles.ageModalMessage}>
                Are you 21 years of age or older?
              </ThemedText>
              <View style={styles.ageModalButtons}>
                <Pressable
                  style={[styles.ageModalButton, styles.ageModalButtonNo]}
                  onPress={() => handleConfirmAge(false)}
                >
                  <Text style={styles.ageModalButtonTextNo}>No</Text>
                </Pressable>
                <Pressable
                  style={[styles.ageModalButton, styles.ageModalButtonYes, { backgroundColor: colors.tint }]}
                  onPress={() => handleConfirmAge(true)}
                >
                  <Text style={styles.ageModalButtonTextYes}>Yes</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>
      </ThemedView>
    </Modal>
  );
}

function MenuItemCard({
  item,
  onPress
}: {
  item: MenuItem & { item_modifiers: ItemModifier[] };
  onPress: () => void;
}) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const cart = useCart();
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [showAgeVerification, setShowAgeVerification] = useState(false);

  const handleQuickAdd = () => {
    setShowQuickAdd(true);
  };

  const confirmQuickAdd = () => {
    setShowQuickAdd(false);
    if (!cart.isAgeVerified) {
      setShowAgeVerification(true);
    } else {
      addToCart();
    }
  };

  const addToCart = () => {
    cart.addItem(item, 1, []);
  };

  const handleConfirmAge = (isOver21: boolean) => {
    setShowAgeVerification(false);
    if (isOver21) {
      cart.setAgeVerified(true);
      addToCart();
    }
  };

  return (
    <Pressable
      style={[
        styles.itemCard,
        {
          backgroundColor: colorScheme === 'dark' ? '#1c1c1e' : '#fff',
        },
      ]}
      onPress={onPress}
    >
      <View style={styles.itemCardContent}>
        {/* Image Placeholder */}
        <View style={styles.itemImageContainer}>
          {item.image_url ? (
            <Image
              source={{ uri: item.image_url }}
              style={styles.itemImage}
              contentFit="cover"
            />
          ) : (
            <LinearGradient
              colors={['#FF6B9D', '#C239B3', '#667EEA']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.itemImagePlaceholder}
            >
              <Icon name="wineglass" size={24} color="rgba(255,255,255,0.6)" />
            </LinearGradient>
          )}
        </View>

        {/* Item Info */}
        <View style={styles.itemInfo}>
          <ThemedText type="defaultSemiBold" style={styles.itemName}>
            {item.name}
          </ThemedText>
          {item.description && (
            <ThemedText style={styles.itemDescription} numberOfLines={2}>
              {item.description}
            </ThemedText>
          )}
          <ThemedText type="defaultSemiBold" style={[styles.itemPrice, { color: colors.tint }]}>
            ${item.base_price.toFixed(2)}
          </ThemedText>
        </View>

        {/* Compact Add Button */}
        <Pressable
          style={[styles.compactAddButton, { backgroundColor: colors.tint }]}
          onPress={(e) => {
            e.stopPropagation();
            handleQuickAdd();
          }}
        >
          <Icon name="plus" size={20} color="#fff" />
        </Pressable>
      </View>

      {/* Quick Add Confirmation Modal */}
      <Modal
        visible={showQuickAdd}
        transparent
        animationType="fade"
        onRequestClose={() => setShowQuickAdd(false)}
      >
        <View style={styles.quickAddOverlay}>
          <View
            style={[
              styles.quickAddContent,
              { backgroundColor: colorScheme === 'dark' ? '#1c1c1e' : '#fff' },
            ]}
          >
            <Icon name="cart.fill.badge.plus" size={64} color={colors.tint} />
            <ThemedText type="title" style={styles.quickAddTitle}>
              Add to Order?
            </ThemedText>
            <ThemedText style={styles.quickAddMessage}>
              {item.name}
            </ThemedText>
            <ThemedText style={[styles.quickAddPrice, { color: colors.tint }]}>
              ${item.base_price.toFixed(2)}
            </ThemedText>
            <View style={styles.quickAddButtons}>
              <Pressable
                style={[styles.quickAddButton, styles.quickAddButtonCancel]}
                onPress={() => setShowQuickAdd(false)}
              >
                <Text style={styles.quickAddButtonTextCancel}>Cancel</Text>
              </Pressable>
              <Pressable
                style={[styles.quickAddButton, styles.quickAddButtonConfirm, { backgroundColor: colors.tint }]}
                onPress={confirmQuickAdd}
              >
                <Text style={styles.quickAddButtonTextConfirm}>Add</Text>
              </Pressable>
            </View>
            <Pressable
              onPress={() => {
                setShowQuickAdd(false);
                onPress();
              }}
              style={styles.customizeLink}
            >
              <ThemedText style={{ color: colors.tint, fontSize: 14 }}>
                Customize instead
              </ThemedText>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* Age Verification Modal */}
      <Modal
        visible={showAgeVerification}
        transparent
        animationType="fade"
        onRequestClose={() => handleConfirmAge(false)}
      >
        <View style={styles.ageModalOverlay}>
          <View
            style={[
              styles.ageModalContent,
              { backgroundColor: colorScheme === 'dark' ? '#1c1c1e' : '#fff' },
            ]}
          >
            <Icon name="checkmark.shield.fill" size={64} color={colors.tint} />
            <ThemedText type="title" style={styles.ageModalTitle}>
              Age Verification
            </ThemedText>
            <ThemedText style={styles.ageModalMessage}>
              Are you 21 years of age or older?
            </ThemedText>
            <View style={styles.ageModalButtons}>
              <Pressable
                style={[styles.ageModalButton, styles.ageModalButtonNo]}
                onPress={() => handleConfirmAge(false)}
              >
                <Text style={styles.ageModalButtonTextNo}>No</Text>
              </Pressable>
              <Pressable
                style={[styles.ageModalButton, styles.ageModalButtonYes, { backgroundColor: colors.tint }]}
                onPress={() => handleConfirmAge(true)}
              >
                <Text style={styles.ageModalButtonTextYes}>Yes</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  // Venue Header Styles
  venueHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  venueInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  venueMetaText: {
    fontSize: 13,
    opacity: 0.7,
    marginLeft: 6,
  },
  // Loading Skeleton Styles
  loadingSkeleton: {
    flex: 1,
    padding: 16,
  },
  skeletonBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.08)',
    borderRadius: 8,
  },
  skeletonHeader: {
    height: 60,
    marginBottom: 16,
  },
  skeletonTabs: {
    height: 44,
    marginBottom: 16,
  },
  skeletonItem: {
    height: 90,
    marginBottom: 12,
  },
  errorText: {
    marginTop: 16,
    textAlign: 'center',
  },
  tabsContainer: {
    maxHeight: 60,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  tabsContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.05)',
    marginRight: 8,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
  },
  menuContainer: {
    flex: 1,
  },
  menuContent: {
    padding: 16,
  },
  categoryHeader: {
    marginTop: 8,
    marginBottom: 12,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  itemCard: {
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 12,
  },
  itemCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemImageContainer: {
    width: 70,
    height: 70,
    borderRadius: 8,
    overflow: 'hidden',
    marginRight: 12,
  },
  itemImage: {
    width: '100%',
    height: '100%',
  },
  itemImagePlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemInfo: {
    flex: 1,
    marginRight: 12,
  },
  itemName: {
    fontSize: 16,
    marginBottom: 2,
  },
  itemDescription: {
    fontSize: 13,
    opacity: 0.7,
    lineHeight: 18,
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 16,
  },
  compactAddButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Floating Footer Styles (Venue Screen)
  venueFloatingFooter: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 1000,
  },
  footerPressable: {
    borderRadius: 16,
  },
  footerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  footerBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    minWidth: 32,
    alignItems: 'center',
  },
  footerBadgeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  footerText: {
    flex: 1,
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
    marginHorizontal: 12,
  },
  footerPrice: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  // Item Detail Modal Styles
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  closeButton: {
    padding: 4,
  },
  modalScroll: {
    flex: 1,
  },
  modalContent: {
    paddingBottom: 120,
  },
  modalFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingBottom: 40,
  },
  sheetImageContainer: {
    width: '100%',
    height: 250,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden',
  },
  sheetImage: {
    width: '100%',
    height: '100%',
  },
  sheetImagePlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sheetInfo: {
    padding: 20,
    paddingBottom: 12,
  },
  sheetTitle: {
    fontSize: 28,
    marginBottom: 8,
  },
  sheetDescription: {
    fontSize: 16,
    opacity: 0.7,
    lineHeight: 24,
    marginBottom: 12,
  },
  sheetPrice: {
    fontSize: 24,
  },
  modifierGroup: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  modifierGroupTitle: {
    fontSize: 18,
    marginBottom: 12,
  },
  modifierOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  modifierOptionContent: {
    flex: 1,
    marginRight: 12,
  },
  modifierName: {
    fontSize: 16,
    marginBottom: 2,
  },
  modifierDescription: {
    fontSize: 13,
    opacity: 0.6,
  },
  modifierPrice: {
    fontSize: 16,
    fontWeight: '600',
  },
  quantityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  quantityLabel: {
    fontSize: 18,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityValue: {
    fontSize: 24,
    minWidth: 40,
    textAlign: 'center',
    marginHorizontal: 20,
  },
  sheetFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingBottom: 30,
    backgroundColor: 'transparent',
  },
  addToCartButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 24,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  addToCartButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  addToCartButtonPrice: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  // Quick Add Modal Styles
  quickAddOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  quickAddContent: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  quickAddTitle: {
    marginTop: 16,
    marginBottom: 8,
    fontSize: 24,
    textAlign: 'center',
  },
  quickAddMessage: {
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '600',
    marginBottom: 8,
  },
  quickAddPrice: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 24,
  },
  quickAddButtons: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 12,
  },
  quickAddButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 6,
  },
  quickAddButtonCancel: {
    backgroundColor: 'rgba(255, 59, 48, 0.1)',
    borderWidth: 2,
    borderColor: 'rgba(255, 59, 48, 0.3)',
  },
  quickAddButtonConfirm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  quickAddButtonTextCancel: {
    color: '#FF3B30',
    fontSize: 17,
    fontWeight: '700',
  },
  quickAddButtonTextConfirm: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
  customizeLink: {
    paddingVertical: 8,
  },
  // Age Verification Modal Styles
  ageModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  ageModalContent: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 20,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  ageModalTitle: {
    marginTop: 16,
    marginBottom: 8,
    fontSize: 24,
    textAlign: 'center',
  },
  ageModalMessage: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.7,
    marginBottom: 24,
  },
  ageModalButtons: {
    flexDirection: 'row',
    width: '100%',
  },
  ageModalButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 6,
  },
  ageModalButtonNo: {
    backgroundColor: 'rgba(255, 59, 48, 0.1)',
    borderWidth: 2,
    borderColor: 'rgba(255, 59, 48, 0.3)',
  },
  ageModalButtonYes: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  ageModalButtonTextNo: {
    color: '#FF3B30',
    fontSize: 17,
    fontWeight: '700',
  },
  ageModalButtonTextYes: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
});
