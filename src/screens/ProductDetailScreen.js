import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from 'react-native';
import {colors} from '../theme/colors';

const SIZES = ['S', 'M', 'L', 'XL'];

export default function ProductDetailScreen({route, navigation}) {
  const {product} = route.params;
  const [selectedSize, setSelectedSize] = useState('M');
  const [qty, setQty] = useState(1);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2A2A4A" />

      {/* Product Visual */}
      <View style={styles.visualArea}>
        <Text style={styles.emoji}>{product.emoji}</Text>
        <TouchableOpacity
          style={styles.closeBtn}
          onPress={() => navigation.goBack()}>
          <Text style={styles.closeBtnText}>✕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Product Name + Brand */}
        <Text style={styles.productName}>{product.name}</Text>
        <View style={styles.brandTag}>
          <Text style={styles.brandTagText}>Korean Import</Text>
        </View>

        {/* Price Row */}
        <View style={styles.priceRow}>
          <Text style={styles.livePrice}>₹{product.livePrice}</Text>
          <Text style={styles.originalPrice}>₹{product.originalPrice}</Text>
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{product.discount}% OFF</Text>
          </View>
        </View>

        {/* Stock Warning */}
        {product.stock <= 15 && (
          <Text style={styles.stockWarning}>Only {product.stock} left!</Text>
        )}

        <View style={styles.divider} />

        {/* Description */}
        <Text style={styles.description}>
          Handpicked from Korea's top fashion districts. Premium quality with
          authentic Korean craftsmanship.
        </Text>

        {/* Size Selector */}
        <Text style={styles.sectionLabel}>SIZE</Text>
        <View style={styles.sizeRow}>
          {SIZES.map(size => (
            <TouchableOpacity
              key={size}
              style={[
                styles.sizeChip,
                selectedSize === size && styles.sizeChipActive,
              ]}
              onPress={() => setSelectedSize(size)}>
              <Text
                style={[
                  styles.sizeChipText,
                  selectedSize === size && styles.sizeChipTextActive,
                ]}>
                {size}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quantity Row */}
        <View style={styles.qtyRow}>
          <Text style={styles.sectionLabel}>QTY</Text>
          <View style={styles.qtyControls}>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setQty(q => Math.max(1, q - 1))}>
              <Text style={styles.qtyBtnText}>−</Text>
            </TouchableOpacity>
            <Text style={styles.qtyCount}>{qty}</Text>
            <TouchableOpacity
              style={styles.qtyBtn}
              onPress={() => setQty(q => Math.min(10, q + 1))}>
              <Text style={styles.qtyBtnText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Footer spacer */}
        <View style={styles.footerSpacer} />
      </ScrollView>

      {/* Fixed Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.addToCartBtn}>
          <Text style={styles.addToCartText}>ADD TO CART</Text>
        </TouchableOpacity>
        <View style={styles.gap} />
        <TouchableOpacity
          style={styles.buyNowBtn}
          onPress={() =>
            navigation.navigate('Checkout', {product: route.params.product})
          }>
          <Text style={styles.buyNowText}>BUY NOW</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  visualArea: {
    height: 260,
    backgroundColor: '#2A2A4A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 80,
  },
  closeBtn: {
    position: 'absolute',
    top: 48,
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  productName: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 8,
  },
  brandTag: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 14,
  },
  brandTagText: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 8,
  },
  livePrice: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.accentCoral,
  },
  originalPrice: {
    fontSize: 15,
    color: colors.textSecondary,
    textDecorationLine: 'line-through',
  },
  discountBadge: {
    backgroundColor: '#1E3A1E',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  discountText: {
    fontSize: 12,
    color: colors.successGreen,
    fontWeight: '700',
  },
  stockWarning: {
    fontSize: 12,
    color: colors.accentCoral,
    marginBottom: 10,
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: 16,
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: colors.textSecondary,
    marginBottom: 10,
  },
  sizeRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 20,
  },
  sizeChip: {
    width: 48,
    height: 48,
    borderRadius: 20,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sizeChipActive: {
    backgroundColor: colors.brandPurple,
  },
  sizeChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  sizeChipTextActive: {
    color: '#fff',
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  qtyBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyBtnText: {
    fontSize: 20,
    color: colors.textPrimary,
    fontWeight: '600',
    lineHeight: 24,
  },
  qtyCount: {
    fontSize: 16,
    color: colors.textPrimary,
    fontWeight: '600',
    minWidth: 24,
    textAlign: 'center',
  },
  footerSpacer: {
    height: 140,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.bottomNav,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 28,
  },
  addToCartBtn: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addToCartText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: 1,
  },
  gap: {
    height: 8,
  },
  buyNowBtn: {
    backgroundColor: colors.accentCoral,
    borderRadius: 12,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buyNowText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 1,
  },
});
