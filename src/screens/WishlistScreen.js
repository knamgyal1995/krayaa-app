import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {colors} from '../theme/colors';

const INITIAL_ITEMS = [
  {
    id: '1',
    emoji: '👗',
    name: 'Boho Floral Kurta Set',
    host: '@priya_style',
    livePrice: '₹1,299',
    originalPrice: '₹2,499',
    discount: '48% OFF',
  },
  {
    id: '2',
    emoji: '💄',
    name: 'Seoul Lip Wand - Coral',
    host: '@glowwithneha',
    livePrice: '₹899',
    originalPrice: '₹1,499',
    discount: '40% OFF',
  },
  {
    id: '3',
    emoji: '🌸',
    name: 'K-Beauty Glow Serum',
    host: '@kbeautylove',
    livePrice: '₹1,599',
    originalPrice: '₹2,999',
    discount: '47% OFF',
  },
];

export default function WishlistScreen({navigation}) {
  const [items, setItems] = useState(INITIAL_ITEMS);

  const removeItem = id => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <View style={styles.header}>
        <Text style={styles.title}>Wishlist ❤️</Text>
        <Text style={styles.subtitle}>{items.length} saved items</Text>
      </View>

      {items.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>❤️</Text>
          <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
          <Text style={styles.emptySubtext}>
            Save items from live streams to buy later
          </Text>
          <TouchableOpacity
            style={styles.browseBtn}
            onPress={() => navigation.goBack()}
            activeOpacity={0.85}>
            <Text style={styles.browseBtnText}>Browse Streams</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.list}>
          {items.map(item => (
            <View key={item.id} style={styles.card}>
              <View style={styles.emojiBox}>
                <Text style={styles.emojiText}>{item.emoji}</Text>
              </View>
              <View style={styles.info}>
                <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.itemHost}>{item.host}</Text>
                <View style={styles.priceRow}>
                  <Text style={styles.livePrice}>{item.livePrice}</Text>
                  <Text style={styles.originalPrice}>{item.originalPrice}</Text>
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>{item.discount}</Text>
                  </View>
                </View>
              </View>
              <View style={styles.actions}>
                <TouchableOpacity onPress={() => removeItem(item.id)} style={styles.heartBtn}>
                  <Text style={styles.heartEmoji}>❤️</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.buyBtn}
                  onPress={() => navigation.navigate('Checkout')}
                  activeOpacity={0.85}>
                  <Text style={styles.buyBtnText}>BUY</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
          <View style={{height: 40}} />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingTop: 52,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
  },
  list: {
    paddingTop: 8,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  emojiBox: {
    width: 56,
    height: 56,
    backgroundColor: '#2A2A4A',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emojiText: {
    fontSize: 28,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  itemHost: {
    fontSize: 12,
    color: colors.brandPurple,
    marginTop: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    gap: 6,
    flexWrap: 'wrap',
  },
  livePrice: {
    fontSize: 14,
    fontWeight: '800',
    color: colors.accentCoral,
  },
  originalPrice: {
    fontSize: 12,
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    backgroundColor: colors.successGreen + '22',
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  discountText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.successGreen,
  },
  actions: {
    alignItems: 'center',
    marginLeft: 8,
    gap: 6,
  },
  heartBtn: {
    padding: 4,
  },
  heartEmoji: {
    fontSize: 20,
  },
  buyBtn: {
    backgroundColor: colors.accentCoral,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  buyBtnText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '800',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyEmoji: {
    fontSize: 64,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 20,
  },
  emptySubtext: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
  },
  browseBtn: {
    backgroundColor: colors.brandPurple,
    borderRadius: 12,
    height: 52,
    marginTop: 24,
    marginHorizontal: 0,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  browseBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});
