import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { MenuItemWithModifiers } from '@/lib/types/database';

export interface CartItem {
  id: string;
  item: MenuItemWithModifiers;
  quantity: number;
  selectedModifierIds: string[];
  totalPrice: number;
}

interface CartContextType {
  items: CartItem[];
  isAgeVerified: boolean;
  hasAnimatedFooter: boolean;
  setHasAnimatedFooter: (animated: boolean) => void;
  addItem: (item: MenuItemWithModifiers, quantity: number, modifierIds: string[]) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  setAgeVerified: (verified: boolean) => void;
  getTotal: () => number;
  getItemCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isAgeVerified, setIsAgeVerified] = useState(false);
  const [hasAnimatedFooter, setHasAnimatedFooter] = useState(false);

  // Load age verification state on mount
  useEffect(() => {
    loadAgeVerification();
  }, []);

  const loadAgeVerification = async () => {
    try {
      const verified = await AsyncStorage.getItem('age_verified');
      if (verified === 'true') {
        setIsAgeVerified(true);
      }
    } catch (error) {
      console.error('Error loading age verification:', error);
    }
  };

  const setAgeVerified = async (verified: boolean) => {
    setIsAgeVerified(verified);
    try {
      await AsyncStorage.setItem('age_verified', verified ? 'true' : 'false');
    } catch (error) {
      console.error('Error saving age verification:', error);
    }
  };

  const addItem = (item: MenuItemWithModifiers, quantity: number, modifierIds: string[]) => {
    const selectedModifiers = item.item_modifiers.filter((m) => modifierIds.includes(m.id));
    const modifiersTotal = selectedModifiers.reduce((sum, m) => sum + m.price_adjustment, 0);
    const totalPrice = (item.base_price + modifiersTotal) * quantity;

    const cartItem: CartItem = {
      id: `${item.id}-${Date.now()}`,
      item,
      quantity,
      selectedModifierIds: modifierIds,
      totalPrice,
    };

    setItems((prev) => [...prev, cartItem]);
  };

  const removeItem = (cartItemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(cartItemId);
      return;
    }

    setItems((prev) =>
      prev.map((cartItem) => {
        if (cartItem.id === cartItemId) {
          const selectedModifiers = cartItem.item.item_modifiers.filter((m) =>
            cartItem.selectedModifierIds.includes(m.id)
          );
          const modifiersTotal = selectedModifiers.reduce((sum, m) => sum + m.price_adjustment, 0);
          const totalPrice = (cartItem.item.base_price + modifiersTotal) * quantity;

          return {
            ...cartItem,
            quantity,
            totalPrice,
          };
        }
        return cartItem;
      })
    );
  };

  const clearCart = () => {
    setItems([]);
    setHasAnimatedFooter(false);
  };

  const getTotal = () => {
    return items.reduce((sum, item) => sum + item.totalPrice, 0);
  };

  const getItemCount = () => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        items,
        isAgeVerified,
        hasAnimatedFooter,
        setHasAnimatedFooter,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        setAgeVerified,
        getTotal,
        getItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
