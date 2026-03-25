import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  StatusBar,
} from 'react-native';
import {colors} from '../theme/colors';

const CATEGORIES = ['All', 'Fashion', 'Beauty', 'Electronics', 'Home', 'Food'];

const LIVE_STREAMS = [
  {
    id: '1',
    title: 'Summer Collection Drop',
    host: '@priya_style',
    viewers: '2.4K',
    category: 'Fashion',
    thumbnail: null,
  },
  {
    id: '2',
    title: 'Skincare Secrets Live',
    host: '@glowwithneha',
    viewers: '1.8K',
    category: 'Beauty',
    thumbnail: null,
  },
  {
    id: '3',
    title: 'Tech Gadgets Unboxing',
    host: '@techbytes_in',
    viewers: '3.1K',
    category: 'Electronics',
    thumbnail: null,
  },
  {
    id: '4',
    title: 'Home Decor Haul',
    host: '@homedecor_in',
    viewers: '980',
    category: 'Home',
    thumbnail: null,
  },
  {
    id: '5',
    title: 'Lip Shades Try-On',
    host: '@makeupbysonal',
    viewers: '1.2K',
    category: 'Beauty',
    thumbnail: null,
  },
];

const UPCOMING = [
  {id: '1', title: 'Ethnic Wear Sale', host: '@rangrez', time: '3:00 PM', category: 'Fashion'},
  {id: '2', title: 'Makeup Masterclass', host: '@beautybyasha', time: '5:30 PM', category: 'Beauty'},
  {id: '3', title: 'Smart Home Gadgets', host: '@techbytes_in', time: '7:00 PM', category: 'Electronics'},
];

export default function HomeScreen({navigation}) {
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filteredStreams =
    selectedCategory === 'All'
      ? LIVE_STREAMS
      : LIVE_STREAMS.filter(s => s.category === selectedCategory);

  const filteredUpcoming =
    selectedCategory === 'All'
      ? UPCOMING
      : UPCOMING.filter(s => s.category === selectedCategory);

  const renderLiveCard = ({item}) => (
    <TouchableOpacity
      style={styles.liveCard}
      onPress={() => navigation.navigate('LiveStream', {stream: item})}
      activeOpacity={0.85}>
      <View style={styles.liveThumbnail}>
        <View style={styles.liveBadge}>
          <Text style={styles.liveBadgeText}>LIVE</Text>
        </View>
        <Text style={styles.thumbnailPlaceholder}>▶</Text>
      </View>
      <View style={styles.liveInfo}>
        <Text style={styles.liveTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.liveHost}>{item.host}</Text>
        <Text style={styles.liveViewers}>👁 {item.viewers} watching</Text>
      </View>
    </TouchableOpacity>
  );

  const renderUpcomingCard = ({item}) => (
    <View style={styles.upcomingCard}>
      <View style={styles.upcomingTime}>
        <Text style={styles.upcomingTimeText}>{item.time}</Text>
      </View>
      <View style={styles.upcomingInfo}>
        <Text style={styles.upcomingTitle}>{item.title}</Text>
        <Text style={styles.upcomingHost}>{item.host}</Text>
      </View>
      <TouchableOpacity style={styles.remindBtn}>
        <Text style={styles.remindBtnText}>Remind</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>KRAYAA</Text>
        <TouchableOpacity style={styles.searchBtn}>
          <Text style={styles.searchIcon}>🔍</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => navigation.navigate('Search')}
          activeOpacity={0.8}>
          <Text style={styles.searchBarIcon}>🔍</Text>
          <Text style={styles.searchBarPlaceholder}>Search products, influencers...</Text>
        </TouchableOpacity>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesRow}
          contentContainerStyle={styles.categoriesContent}>
          {CATEGORIES.map(cat => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryChip,
                selectedCategory === cat && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(cat)}>
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === cat && styles.categoryTextActive,
                ]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* LIVE NOW Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.liveDot} />
            <Text style={styles.sectionTitle}>LIVE NOW</Text>
            <Text style={styles.sectionCount}>{filteredStreams.length}</Text>
          </View>
          {filteredStreams.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No live streams in {selectedCategory} right now</Text>
            </View>
          ) : (
            <FlatList
              data={filteredStreams}
              renderItem={renderLiveCard}
              keyExtractor={item => item.id}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.liveList}
              scrollEnabled={filteredStreams.length > 1}
              nestedScrollEnabled
            />
          )}
        </View>

        {/* Upcoming Section */}
        {filteredUpcoming.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>COMING UP</Text>
            <FlatList
              data={filteredUpcoming}
              renderItem={renderUpcomingCard}
              keyExtractor={item => item.id}
              scrollEnabled={false}
            />
          </View>
        )}

        <View style={styles.bottomPad} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 52,
    paddingBottom: 16,
  },
  logo: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.brandPurple,
    letterSpacing: 3,
  },
  searchBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchIcon: {
    fontSize: 18,
  },
  searchBar: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    marginHorizontal: 20,
    marginBottom: 8,
    paddingHorizontal: 16,
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchBarIcon: {
    fontSize: 16,
    marginRight: 8,
    color: colors.textSecondary,
  },
  searchBarPlaceholder: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  categoriesRow: {
    marginBottom: 8,
  },
  categoriesContent: {
    paddingHorizontal: 20,
    gap: 10,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.surface,
    marginRight: 8,
  },
  categoryChipActive: {
    backgroundColor: colors.brandPurple,
  },
  categoryText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#fff',
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accentCoral,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: 1.5,
    flex: 1,
  },
  sectionCount: {
    fontSize: 12,
    color: colors.textSecondary,
    backgroundColor: colors.surface,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  emptyState: {
    paddingVertical: 24,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  liveList: {
    gap: 12,
  },
  liveCard: {
    width: 180,
    backgroundColor: colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    marginRight: 12,
  },
  liveThumbnail: {
    height: 110,
    backgroundColor: '#2A2A4A',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  liveBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: colors.accentCoral,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  liveBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  thumbnailPlaceholder: {
    fontSize: 32,
    color: colors.textSecondary,
  },
  liveInfo: {
    padding: 10,
  },
  liveTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 3,
  },
  liveHost: {
    fontSize: 11,
    color: colors.brandPurple,
    marginBottom: 4,
  },
  liveViewers: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  upcomingCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  upcomingTime: {
    backgroundColor: colors.background,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 12,
  },
  upcomingTimeText: {
    fontSize: 12,
    color: colors.brandPurple,
    fontWeight: '600',
  },
  upcomingInfo: {
    flex: 1,
  },
  upcomingTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  upcomingHost: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  remindBtn: {
    borderWidth: 1,
    borderColor: colors.brandPurple,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  remindBtnText: {
    fontSize: 12,
    color: colors.brandPurple,
    fontWeight: '600',
  },
  bottomPad: {
    height: 80,
  },
});
