import { Tabs } from 'expo-router';
import React, { useRef, useMemo, useCallback, useState, useEffect } from 'react';
import { View, Pressable, Text, StyleSheet, Animated, Platform } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import BottomSheet, { BottomSheetBackdrop } from '@gorhom/bottom-sheet';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useCart } from '@/contexts/cart-context';
import { GlobalOrderSheet } from '@/components/global-order-sheet';
import { Icon } from '@/components/ui/icon';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const cart = useCart();
  const colors = Colors[colorScheme ?? 'light'];
  const [isOrderSheetOpen, setIsOrderSheetOpen] = useState(false);
  const orderBottomSheetRef = useRef<BottomSheet>(null);
  const slideAnim = useRef(new Animated.Value(200)).current; // Start 200px below
  const prevItemCount = useRef(0);

  const orderSnapPoints = useMemo(() => ['50%', '90%'], []);

  // Animate footer up when first item is added
  useEffect(() => {
    const itemCount = cart.getItemCount();

    // Trigger animation when going from 0 items to 1+ items (first time only)
    if (!cart.hasAnimatedFooter && prevItemCount.current === 0 && itemCount > 0) {
      cart.setHasAnimatedFooter(true);
      Animated.spring(slideAnim, {
        toValue: 0,
        useNativeDriver: true,
        tension: 50,
        friction: 7,
      }).start();
    }

    // Reset animation when cart is empty
    if (itemCount === 0) {
      slideAnim.setValue(200);
    }

    prevItemCount.current = itemCount;
  }, [cart.items.length, cart.hasAnimatedFooter, slideAnim]);

  const handleOpenOrder = useCallback(() => {
    orderBottomSheetRef.current?.expand();
  }, []);

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
      />
    ),
    []
  );

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.tint,
          tabBarInactiveTintColor: colors.tabIconDefault,
          headerShown: false,
          tabBarStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Venues',
            tabBarIcon: ({ color, size }) => (
              <Icon name="storefront" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ color, size }) => (
              <Icon name="person.fill" size={size} color={color} />
            ),
          }}
        />
      </Tabs>

      {/* Global Order Bottom Sheet */}
      <BottomSheet
        ref={orderBottomSheetRef}
        index={-1}
        snapPoints={orderSnapPoints}
        enablePanDownToClose
        backdropComponent={renderBackdrop}
        backgroundStyle={{
          backgroundColor: colorScheme === 'dark' ? '#1c1c1e' : '#fff',
        }}
        handleIndicatorStyle={{
          backgroundColor: colorScheme === 'dark' ? '#fff' : '#000',
        }}
        onChange={(index) => setIsOrderSheetOpen(index >= 0)}
      >
        <GlobalOrderSheet onClose={() => orderBottomSheetRef.current?.close()} />
      </BottomSheet>

      {/* Global Floating Order Footer */}
      {(() => {
        const itemCount = cart.getItemCount();

        if (itemCount > 0 && !isOrderSheetOpen) {
          return (
            <Animated.View
              style={[
                styles.floatingFooter,
                {
                  backgroundColor: colors.tint,
                  transform: [{ translateY: slideAnim }],
                },
              ]}
            >
              <Pressable onPress={handleOpenOrder} style={styles.footerPressable}>
                <View style={styles.footerContent}>
                  <View style={styles.footerBadge}>
                    <Text style={styles.footerBadgeText}>{itemCount}</Text>
                  </View>
                  <Text style={styles.footerText}>View Order</Text>
                  <Text style={styles.footerPrice}>${cart.getTotal().toFixed(2)}</Text>
                </View>
              </Pressable>
            </Animated.View>
          );
        }
        return null;
      })()}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  floatingFooter: {
    position: 'absolute',
    bottom: 90,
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
});
