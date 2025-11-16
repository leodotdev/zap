import { StyleSheet, View, Pressable, ScrollView, Alert } from 'react-native';
import { useState } from 'react';
import { Link } from 'expo-router';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Icon } from '@/components/ui/icon';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useTheme } from '@/contexts/theme-context';
import { ThemeSelector } from '@/components/theme-selector';

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const { themeMode } = useTheme();
  const [isThemeSelectorVisible, setIsThemeSelectorVisible] = useState(false);

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign Out', style: 'destructive', onPress: () => console.log('Sign out') },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} contentInsetAdjustmentBehavior="automatic">
      <ThemedView style={styles.container}>
        {/* Profile Header */}
        <View style={styles.header}>
          <Icon name="person.crop.circle.fill" size={80} color={colors.icon} />
          <ThemedText type="title" style={styles.name}>
            Guest User
          </ThemedText>
          <ThemedText style={[styles.subtitle, { color: colors.icon }]}>
            guest@example.com
          </ThemedText>
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionHeader}>
            ACCOUNT
          </ThemedText>

          <View style={[styles.menuItem, { borderBottomColor: colors.border }]}>
            <Pressable style={styles.menuItemPressable}>
              <View style={styles.menuItemLeft}>
                <Icon name="person.fill" size={24} color={colors.tint} />
                <ThemedText type="defaultSemiBold" style={styles.menuItemText}>
                  Personal Information
                </ThemedText>
              </View>
              <Icon name="chevron.right" size={20} color={colors.icon} />
            </Pressable>
          </View>

          <View style={[styles.menuItem, { borderBottomColor: colors.border }]}>
            <Pressable style={styles.menuItemPressable}>
              <View style={styles.menuItemLeft}>
                <Icon name="lock.fill" size={24} color={colors.tint} />
                <ThemedText type="defaultSemiBold" style={styles.menuItemText}>
                  Password & Security
                </ThemedText>
              </View>
              <Icon name="chevron.right" size={20} color={colors.icon} />
            </Pressable>
          </View>
        </View>

        {/* Orders & Activity */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionHeader}>
            ORDERS & ACTIVITY
          </ThemedText>

          <View style={[styles.menuItem, { borderBottomColor: colors.border }]}>
            <Link href="/profile/orders" asChild>
              <Pressable style={styles.menuItemPressable}>
                <View style={styles.menuItemLeft}>
                  <Icon name="receipt.fill" size={24} color={colors.tint} />
                  <ThemedText type="defaultSemiBold" style={styles.menuItemText}>
                    Order History
                  </ThemedText>
                </View>
                <Icon name="chevron.right" size={20} color={colors.icon} />
              </Pressable>
            </Link>
          </View>

          <View style={[styles.menuItem, { borderBottomColor: colors.border }]}>
            <Pressable style={styles.menuItemPressable}>
              <View style={styles.menuItemLeft}>
                <Icon name="star.fill" size={24} color={colors.tint} />
                <View style={styles.menuItemTextWrapper}>
                  <ThemedText type="defaultSemiBold">
                    Loyalty Points
                  </ThemedText>
                  <ThemedText style={[styles.menuItemSubtext, { color: colors.icon }]}>
                    Coming soon
                  </ThemedText>
                </View>
              </View>
              <Icon name="chevron.right" size={20} color={colors.icon} />
            </Pressable>
          </View>
        </View>

        {/* Payment */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionHeader}>
            PAYMENT
          </ThemedText>

          <View style={[styles.menuItem, { borderBottomColor: colors.border }]}>
            <Pressable style={styles.menuItemPressable}>
              <View style={styles.menuItemLeft}>
                <Icon name="creditcard.fill" size={24} color={colors.tint} />
                <ThemedText type="defaultSemiBold" style={styles.menuItemText}>
                  Payment Methods
                </ThemedText>
              </View>
              <Icon name="chevron.right" size={20} color={colors.icon} />
            </Pressable>
          </View>

          <View style={[styles.menuItem, { borderBottomColor: colors.border }]}>
            <Pressable style={styles.menuItemPressable}>
              <View style={styles.menuItemLeft}>
                <Icon name="dollarsign.circle.fill" size={24} color={colors.tint} />
                <ThemedText type="defaultSemiBold" style={styles.menuItemText}>
                  Tipping Preferences
                </ThemedText>
              </View>
              <Icon name="chevron.right" size={20} color={colors.icon} />
            </Pressable>
          </View>
        </View>

        {/* Favorites */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionHeader}>
            FAVORITES
          </ThemedText>

          <View style={[styles.menuItem, { borderBottomColor: colors.border }]}>
            <Pressable style={styles.menuItemPressable}>
              <View style={styles.menuItemLeft}>
                <Icon name="heart.fill" size={24} color={colors.tint} />
                <ThemedText type="defaultSemiBold" style={styles.menuItemText}>
                  Favorite Locations
                </ThemedText>
              </View>
              <Icon name="chevron.right" size={20} color={colors.icon} />
            </Pressable>
          </View>

          <View style={[styles.menuItem, { borderBottomColor: colors.border }]}>
            <Pressable style={styles.menuItemPressable}>
              <View style={styles.menuItemLeft}>
                <Icon name="person.2.fill" size={24} color={colors.tint} />
                <ThemedText type="defaultSemiBold" style={styles.menuItemText}>
                  Favorite Bartenders
                </ThemedText>
              </View>
              <Icon name="chevron.right" size={20} color={colors.icon} />
            </Pressable>
          </View>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <ThemedText type="defaultSemiBold" style={styles.sectionHeader}>
            SETTINGS
          </ThemedText>

          <View style={[styles.menuItem, { borderBottomColor: colors.border }]}>
            <Pressable
              style={styles.menuItemPressable}
              onPress={() => setIsThemeSelectorVisible(true)}
            >
              <View style={styles.menuItemLeft}>
                <Icon name="paint.palette" size={24} color={colors.tint} />
                <View style={styles.menuItemTextWrapper}>
                  <ThemedText type="defaultSemiBold">
                    Theme
                  </ThemedText>
                  <ThemedText style={[styles.menuItemSubtext, { color: colors.icon }]}>
                    {themeMode === 'system' ? 'System' : themeMode === 'dark' ? 'Dark' : 'Light'}
                  </ThemedText>
                </View>
              </View>
              <Icon name="chevron.right" size={20} color={colors.icon} />
            </Pressable>
          </View>

          <View style={[styles.menuItem, { borderBottomColor: colors.border }]}>
            <Pressable style={styles.menuItemPressable}>
              <View style={styles.menuItemLeft}>
                <Icon name="bell.fill" size={24} color={colors.tint} />
                <ThemedText type="defaultSemiBold" style={styles.menuItemText}>
                  Notifications
                </ThemedText>
              </View>
              <Icon name="chevron.right" size={20} color={colors.icon} />
            </Pressable>
          </View>

          <View style={[styles.menuItem, { borderBottomColor: colors.border }]}>
            <Pressable style={styles.menuItemPressable}>
              <View style={styles.menuItemLeft}>
                <Icon name="location.fill" size={24} color={colors.tint} />
                <ThemedText type="defaultSemiBold" style={styles.menuItemText}>
                  Location Services
                </ThemedText>
              </View>
              <Icon name="chevron.right" size={20} color={colors.icon} />
            </Pressable>
          </View>

          <View style={[styles.menuItem, { borderBottomColor: colors.border }]}>
            <Pressable style={styles.menuItemPressable}>
              <View style={styles.menuItemLeft}>
                <Icon name="envelope.fill" size={24} color={colors.tint} />
                <ThemedText type="defaultSemiBold" style={styles.menuItemText}>
                  Email Preferences
                </ThemedText>
              </View>
              <Icon name="chevron.right" size={20} color={colors.icon} />
            </Pressable>
          </View>
        </View>

        {/* Sign Out */}
        <View style={styles.section}>
          <View style={[styles.menuItem, styles.signOutButton, { borderBottomColor: colors.border }]}>
            <Pressable
              style={styles.menuItemPressable}
              onPress={handleSignOut}
            >
              <View style={styles.menuItemLeft}>
                <Icon name="rectangle.portrait.and.arrow.right" size={24} color="#FF3B30" />
                <ThemedText type="defaultSemiBold" style={[styles.menuItemText, styles.signOutText]}>
                  Sign Out
                </ThemedText>
              </View>
            </Pressable>
          </View>
        </View>

        <View style={styles.footer}>
          <ThemedText style={[styles.footerText, { color: colors.icon }]}>
            Version 1.0.0
          </ThemedText>
        </View>
      </ThemedView>

      <ThemeSelector
        visible={isThemeSelectorVisible}
        onClose={() => setIsThemeSelectorVisible(false)}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 20,
  },
  name: {
    marginTop: 16,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 4,
    textAlign: 'center',
    opacity: 0.6,
    fontSize: 14,
  },
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    fontSize: 13,
    opacity: 0.6,
    paddingHorizontal: 20,
    paddingBottom: 8,
    letterSpacing: 0.5,
  },
  menuItem: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  menuItemPressable: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    flex: 1,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuItemTextWrapper: {
    marginLeft: 16,
  },
  menuItemText: {
    fontSize: 17,
    marginLeft: 16,
  },
  menuItemSubtext: {
    fontSize: 13,
    opacity: 0.6,
    marginTop: 2,
  },
  signOutButton: {
    marginTop: 8,
  },
  signOutText: {
    color: '#FF3B30',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingBottom: 120,
  },
  footerText: {
    fontSize: 13,
    opacity: 0.5,
  },
});
