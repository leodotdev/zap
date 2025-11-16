import { Image } from 'expo-image';
import { router } from 'expo-router';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
  RefreshControl
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useVenues } from '@/hooks/data/useVenues';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Icon } from '@/components/ui/icon';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import type { Venue } from '@/lib/types/database';

export default function VenuesScreen() {
  const { venues, loading, error, refetch } = useVenues();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  if (loading && venues.length === 0) {
    return (
      <ThemedView style={styles.centerContainer}>
        <ActivityIndicator size="large" color={colors.tint} />
        <ThemedText style={styles.loadingText}>Loading venues...</ThemedText>
      </ThemedView>
    );
  }

  if (error) {
    return (
      <ThemedView style={styles.centerContainer}>
        <Icon name="exclamationmark.triangle" size={48} color={colors.tint} />
        <ThemedText type="subtitle" style={styles.errorText}>
          Unable to load venues
        </ThemedText>
        <ThemedText style={styles.errorSubtext}>{error.message}</ThemedText>
        <Pressable style={[styles.retryButton, { backgroundColor: colors.tint }]} onPress={refetch}>
          <Text style={styles.retryButtonText}>Try Again</Text>
        </Pressable>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <FlatList
        data={venues}
        renderItem={({ item }) => <VenueCard venue={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        contentInsetAdjustmentBehavior="automatic"
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refetch} tintColor={colors.tint} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Icon name="storefront" size={64} color={colors.icon} />
            <ThemedText type="subtitle" style={styles.emptyText}>
              No venues available
            </ThemedText>
            <ThemedText style={styles.emptySubtext}>
              Check back soon for new locations
            </ThemedText>
          </View>
        }
      />
    </ThemedView>
  );
}

function VenueCard({ venue }: { venue: Venue }) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <Pressable
      style={[styles.card, { backgroundColor: colorScheme === 'dark' ? '#1c1c1e' : '#fff' }]}
      onPress={() => router.push(`/venue/${venue.id}`)}
    >
      {venue.image_url ? (
        <Image
          source={{ uri: venue.image_url }}
          style={styles.cardImage}
          contentFit="cover"
        />
      ) : (
        <LinearGradient
          colors={['#667eea', '#764ba2']}
          style={styles.cardImage}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
      )}

      <View style={styles.cardContent}>
        <ThemedText type="subtitle" style={styles.venueName}>
          {venue.name}
        </ThemedText>

        <View style={styles.locationRow}>
          <Icon name="mappin.circle.fill" size={16} color={colors.icon} />
          <ThemedText style={styles.venueAddress}>
            {venue.address}, {venue.city}, {venue.state}
          </ThemedText>
        </View>

        {venue.description && (
          <ThemedText style={styles.venueDescription} numberOfLines={2}>
            {venue.description}
          </ThemedText>
        )}

        <View style={styles.cardFooter}>
          <ThemedText style={[styles.viewMenuText, { color: colors.tint, marginRight: 4 }]}>
            View Menu
          </ThemedText>
          <Icon name="chevron.right" size={16} color={colors.tint} />
        </View>
      </View>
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
  loadingText: {
    marginTop: 12,
    opacity: 0.6,
  },
  errorText: {
    marginTop: 16,
    textAlign: 'center',
  },
  errorSubtext: {
    marginTop: 8,
    textAlign: 'center',
    opacity: 0.6,
  },
  retryButton: {
    marginTop: 20,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  listContent: {
    padding: 16,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    marginTop: 16,
  },
  emptySubtext: {
    marginTop: 8,
    opacity: 0.6,
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 16,
  },
  cardImage: {
    width: '100%',
    height: 200,
  },
  cardContent: {
    padding: 16,
  },
  venueName: {
    marginBottom: 8,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  venueAddress: {
    fontSize: 14,
    opacity: 0.7,
    flex: 1,
    marginLeft: 6,
  },
  venueDescription: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
    marginTop: 4,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 12,
  },
  viewMenuText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
