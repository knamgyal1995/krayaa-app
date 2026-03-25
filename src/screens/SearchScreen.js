import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import {colors} from '../theme/colors';

const CATEGORIES = [
  {name: 'Fashion', emoji: '👗'},
  {name: 'Beauty', emoji: '💄'},
  {name: 'Electronics', emoji: '🎧'},
  {name: 'Home', emoji: '🏠'},
  {name: 'Food', emoji: '🍜'},
  {name: 'Fitness', emoji: '💪'},
  {name: 'K-Beauty', emoji: '🌸'},
  {name: 'Accessories', emoji: '👜'},
];

const TRENDING = [
  'Boho Kurta Set',
  'Seoul Lip Wand',
  'K-Drama Skincare',
  'Wireless Earbuds',
  'Ramen Gift Box',
  'Yoga Mat',
];

const MOCK_ITEMS = [
  {emoji: '👗', name: 'Boho Floral Kurta Set', host: '@priya_style', price: '₹1,299', viewers: '2.4K'},
  {emoji: '💄', name: 'Seoul Lip Wand - Coral', host: '@glowwithneha', price: '₹899', viewers: '1.8K'},
  {emoji: '🎧', name: 'Seoul Wireless Earbuds', host: '@techbytes_in', price: '₹2,499', viewers: '3.1K'},
  {emoji: '🌸', name: 'K-Beauty Glow Serum', host: '@kbeautylove', price: '₹1,599', viewers: '940'},
  {emoji: '🏮', name: 'Korean Home Decor Set', host: '@homedecor_in', price: '₹3,299', viewers: '610'},
];

export default function SearchScreen({navigation}) {
  const [searchQuery, setSearchQuery] = useState('');

  const results = MOCK_ITEMS.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const renderCategory = ({item}) => (
    <TouchableOpacity style={styles.categoryCard} activeOpacity={0.8}>
      <Text style={styles.categoryEmoji}>{item.emoji}</Text>
      <Text style={styles.categoryName}>{item.name}</Text>
    </TouchableOpacity>
  );

  const renderResult = ({item}) => (
    <TouchableOpacity
      style={styles.resultCard}
      onPress={() => navigation.navigate('LiveStream', {stream: item})}
      activeOpacity={0.85}>
      <View style={styles.resultEmoji}>
        <Text style={styles.resultEmojiText}>{item.emoji}</Text>
      </View>
      <View style={styles.resultInfo}>
        <Text style={styles.resultName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.resultHost}>{item.host}</Text>
        <Text style={styles.resultPrice}>{item.price}</Text>
      </View>
      <View style={styles.resultRight}>
        <View style={styles.liveBadge}>
          <Text style={styles.liveBadgeText}>LIVE</Text>
        </View>
        <Text style={styles.resultViewers}>{item.viewers}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search products, influencers..."
          placeholderTextColor={colors.textSecondary}
          autoFocus
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {searchQuery.length === 0 ? (
          <>
            {/* Categories Grid */}
            <Text style={styles.sectionLabel}>BROWSE CATEGORIES</Text>
            <FlatList
              data={CATEGORIES}
              renderItem={renderCategory}
              keyExtractor={item => item.name}
              numColumns={2}
              scrollEnabled={false}
              contentContainerStyle={styles.categoryGrid}
            />

            {/* Trending */}
            <Text style={styles.sectionLabel}>TRENDING NOW</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.trendingRow}>
              {TRENDING.map(item => (
                <TouchableOpacity key={item} style={styles.trendingChip} activeOpacity={0.8}>
                  <Text style={styles.trendingText}>🔥 {item}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        ) : (
          <>
            <Text style={styles.sectionLabel}>RESULTS FOR '{searchQuery.toUpperCase()}'</Text>
            <FlatList
              data={results}
              renderItem={renderResult}
              keyExtractor={item => item.name}
              scrollEnabled={false}
              contentContainerStyle={styles.resultsList}
            />
          </>
        )}
        <View style={{height: 40}} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 52,
    paddingHorizontal: 16,
    paddingBottom: 12,
    gap: 10,
  },
  backBtn: {
    padding: 4,
  },
  backArrow: {
    fontSize: 24,
    color: colors.textPrimary,
  },
  searchInput: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 20,
    paddingHorizontal: 16,
    height: 44,
    fontSize: 14,
    color: colors.textPrimary,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: colors.textSecondary,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 12,
  },
  categoryGrid: {
    paddingHorizontal: 14,
  },
  categoryCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 20,
    margin: 6,
    alignItems: 'center',
  },
  categoryEmoji: {
    fontSize: 32,
  },
  categoryName: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: 8,
  },
  trendingRow: {
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  trendingChip: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
  },
  trendingText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  resultsList: {
    paddingHorizontal: 20,
  },
  resultCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  resultEmoji: {
    width: 52,
    height: 52,
    backgroundColor: '#2A2A4A',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resultEmojiText: {
    fontSize: 26,
  },
  resultInfo: {
    flex: 1,
    marginLeft: 12,
  },
  resultName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  resultHost: {
    fontSize: 12,
    color: colors.brandPurple,
    marginTop: 2,
  },
  resultPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.accentCoral,
    marginTop: 3,
  },
  resultRight: {
    alignItems: 'center',
  },
  liveBadge: {
    backgroundColor: colors.accentCoral,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  liveBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '800',
  },
  resultViewers: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 4,
  },
});
