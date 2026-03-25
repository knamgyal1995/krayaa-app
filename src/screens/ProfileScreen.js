import React from 'react';
import {View, Text, StyleSheet, ScrollView, StatusBar, TouchableOpacity} from 'react-native';
import {colors} from '../theme/colors';

const ORDERS = [
  {emoji: '👗', name: 'Boho Floral Kurta Set', price: 'Rs.1,299', status: 'Delivered', badgeBg: '#1E3A1E', badgeColor: colors.successGreen},
  {emoji: '💄', name: 'K-Beauty Lip Wand Set', price: 'Rs.899', status: 'In Transit', badgeBg: '#2A1F4A', badgeColor: colors.brandPurple},
  {emoji: '🎧', name: 'Seoul Wireless Headphones', price: 'Rs.2,499', status: 'Processing', badgeBg: '#3A2A1A', badgeColor: '#F5A623'},
];

const SETTINGS = ['Notifications', 'Addresses', 'Payment Methods', 'Help & Support', 'Logout'];

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>
          <View style={styles.avatarRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>KZ</Text>
            </View>
            <View style={styles.avatarInfo}>
              <Text style={styles.userName}>Kunzang</Text>
              <Text style={styles.userSub}>Live shopper since 2025</Text>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[{num: '12', label: 'Orders'}, {num: '8', label: 'Wishlist'}, {num: '24', label: 'Following'}].map(stat => (
            <View key={stat.label} style={styles.statCard}>
              <Text style={styles.statNum}>{stat.num}</Text>
              <Text style={styles.statLabel}>{stat.label.toUpperCase()}</Text>
            </View>
          ))}
        </View>

        {/* My Orders */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>MY ORDERS</Text>
          {ORDERS.map(order => (
            <View key={order.name} style={styles.orderCard}>
              <View style={styles.orderEmoji}>
                <Text style={styles.orderEmojiText}>{order.emoji}</Text>
              </View>
              <View style={styles.orderInfo}>
                <Text style={styles.orderName}>{order.name}</Text>
                <Text style={styles.orderPrice}>{order.price}</Text>
              </View>
              <View style={[styles.statusBadge, {backgroundColor: order.badgeBg}]}>
                <Text style={[styles.statusText, {color: order.badgeColor}]}>{order.status}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Settings */}
        <View style={styles.settingsSection}>
          <Text style={styles.sectionLabel}>SETTINGS</Text>
          <View style={styles.settingsCard}>
            {SETTINGS.map((item, index) => (
              <TouchableOpacity
                key={item}
                style={[styles.settingsItem, index < SETTINGS.length - 1 && styles.settingsItemBorder]}
                activeOpacity={0.7}>
                <Text style={[styles.settingsLabel, item === 'Logout' && styles.logoutLabel]}>{item}</Text>
                <Text style={styles.chevron}>{'>'}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={{height: 100}} />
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
    paddingTop: 52,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.brandPurple,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
  },
  avatarInfo: {
    marginLeft: 16,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  userSub: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 3,
  },
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 24,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  statNum: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.brandPurple,
  },
  statLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    letterSpacing: 1,
    marginTop: 4,
  },
  section: {
    paddingHorizontal: 20,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  orderCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  orderEmoji: {
    width: 44,
    height: 44,
    backgroundColor: colors.background,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  orderEmojiText: {
    fontSize: 22,
  },
  orderInfo: {
    flex: 1,
  },
  orderName: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 3,
  },
  orderPrice: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  settingsSection: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  settingsCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  settingsItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  settingsLabel: {
    flex: 1,
    fontSize: 14,
    color: colors.textPrimary,
  },
  logoutLabel: {
    color: colors.accentCoral,
  },
  chevron: {
    fontSize: 18,
    color: colors.textSecondary,
  },
});
