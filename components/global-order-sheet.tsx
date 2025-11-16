import React from 'react';
import { View, ScrollView, Pressable, Text, StyleSheet } from 'react-native';
import { BottomSheetView } from '@gorhom/bottom-sheet';
import { useCart } from '@/contexts/cart-context';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Icon } from '@/components/ui/icon';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function GlobalOrderSheet({ onClose }: { onClose: () => void }) {
  const cart = useCart();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  if (cart.items.length === 0) {
    return (
      <BottomSheetView style={styles.orderSheet}>
        <View style={styles.orderEmpty}>
          <Icon name="cart" size={48} color={colors.icon} />
          <ThemedText type="subtitle" style={styles.orderEmptyText}>
            Your order is empty
          </ThemedText>
        </View>
      </BottomSheetView>
    );
  }

  return (
    <BottomSheetView style={styles.orderSheet}>
      <View style={[styles.orderHeader, { borderBottomColor: colors.border }]}>
        <ThemedText type="title">Your Order</ThemedText>
        <Pressable onPress={() => cart.clearCart()}>
          <ThemedText style={{ color: colors.tint }}>Clear All</ThemedText>
        </Pressable>
      </View>

      <ScrollView style={styles.orderItems} showsVerticalScrollIndicator={false}>
        {cart.items.map((cartItem) => (
          <View key={cartItem.id} style={[styles.orderItem, { borderBottomColor: colors.border }]}>
            <View style={styles.orderItemInfo}>
              <ThemedText type="defaultSemiBold">{cartItem.item.name}</ThemedText>
              {cartItem.selectedModifierIds.length > 0 && (
                <ThemedText style={styles.orderItemModifiers}>
                  {cartItem.item.item_modifiers
                    .filter((m) => cartItem.selectedModifierIds.includes(m.id))
                    .map((m) => m.name)
                    .join(', ')}
                </ThemedText>
              )}
              <ThemedText style={{ color: colors.tint, fontWeight: '600', marginTop: 4 }}>
                ${cartItem.totalPrice.toFixed(2)}
              </ThemedText>
            </View>
            <View style={styles.orderItemActions}>
              <Pressable
                style={[styles.quantityBtn, { backgroundColor: colors.tint }]}
                onPress={() => cart.updateQuantity(cartItem.id, cartItem.quantity - 1)}
              >
                <Icon name="minus" size={16} color="#fff" />
              </Pressable>
              <ThemedText style={styles.orderItemQuantity}>{cartItem.quantity}</ThemedText>
              <Pressable
                style={[styles.quantityBtn, { backgroundColor: colors.tint }]}
                onPress={() => cart.updateQuantity(cartItem.id, cartItem.quantity + 1)}
              >
                <Icon name="plus" size={16} color="#fff" />
              </Pressable>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={[styles.orderFooter, { borderTopColor: colors.border }]}>
        <View style={styles.orderTotal}>
          <ThemedText type="subtitle">Total</ThemedText>
          <ThemedText type="title" style={{ color: colors.tint }}>
            ${cart.getTotal().toFixed(2)}
          </ThemedText>
        </View>
        <Pressable
          style={[styles.checkoutButton, { backgroundColor: colors.tint }]}
          onPress={() => {
            alert('Checkout coming soon!');
          }}
        >
          <Text style={styles.checkoutButtonText}>Checkout</Text>
        </Pressable>
      </View>
    </BottomSheetView>
  );
}

const styles = StyleSheet.create({
  orderSheet: {
    flex: 1,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
  },
  orderEmpty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  orderEmptyText: {
    marginTop: 16,
    opacity: 0.6,
  },
  orderItems: {
    flex: 1,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  orderItemInfo: {
    flex: 1,
  },
  orderItemModifiers: {
    fontSize: 13,
    opacity: 0.6,
    marginTop: 4,
  },
  orderItemActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  orderItemQuantity: {
    fontSize: 16,
    fontWeight: '600',
    minWidth: 24,
    textAlign: 'center',
    marginHorizontal: 12,
  },
  orderFooter: {
    padding: 20,
    borderTopWidth: 1,
  },
  orderTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  checkoutButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
  },
});
