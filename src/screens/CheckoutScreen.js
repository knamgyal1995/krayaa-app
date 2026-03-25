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

const UPI_OPTIONS = [
  {id: 'gpay', label: 'Google Pay', icon: 'G', color: '#4285F4'},
  {id: 'phonepe', label: 'PhonePe', icon: 'P', color: '#5F259F'},
  {id: 'paytm', label: 'Paytm', icon: 'P', color: '#00BAF2'},
  {id: 'bhim', label: 'BHIM UPI', icon: 'B', color: '#00529B'},
];

export default function CheckoutScreen({navigation, route}) {
  const product = route?.params?.product ?? {
    name: 'Boho Floral Kurta Set',
    livePrice: '₹1,299',
    discount: '48% OFF',
  };

  const [selectedUPI, setSelectedUPI] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePay = () => {
    if (!selectedUPI) {
      Alert.alert('Select Payment', 'Please choose a UPI payment method.');
      return;
    }
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      navigation.navigate('OrderConfirmation', {product: product});
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>ORDER SUMMARY</Text>
          <View style={styles.orderCard}>
            <View style={styles.orderThumb}>
              <Text style={styles.orderThumbIcon}>👗</Text>
            </View>
            <View style={styles.orderInfo}>
              <Text style={styles.orderName}>{product.name}</Text>
              <Text style={styles.orderMeta}>Size: M · Qty: 1</Text>
              <Text style={styles.orderPrice}>{product.livePrice}</Text>
            </View>
          </View>
        </View>

        {/* Delivery Address */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>DELIVER TO</Text>
          <View style={styles.addressCard}>
            <Text style={styles.addressName}>Priya Sharma</Text>
            <Text style={styles.addressText}>
              42, Koramangala 5th Block, Bengaluru - 560095
            </Text>
            <TouchableOpacity>
              <Text style={styles.changeText}>Change address</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* UPI Payment Options */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>PAY WITH UPI</Text>
          {UPI_OPTIONS.map(opt => (
            <TouchableOpacity
              key={opt.id}
              style={[
                styles.upiOption,
                selectedUPI === opt.id && styles.upiOptionSelected,
              ]}
              onPress={() => setSelectedUPI(opt.id)}
              activeOpacity={0.8}>
              <View style={[styles.upiIcon, {backgroundColor: opt.color}]}>
                <Text style={styles.upiIconText}>{opt.icon}</Text>
              </View>
              <Text style={styles.upiLabel}>{opt.label}</Text>
              <View style={styles.radioOuter}>
                {selectedUPI === opt.id && <View style={styles.radioInner} />}
              </View>
            </TouchableOpacity>
          ))}

          {/* Other UPI option */}
          <TouchableOpacity style={styles.otherUpi}>
            <Text style={styles.otherUpiText}>+ Enter UPI ID</Text>
          </TouchableOpacity>
        </View>

        {/* Price Breakdown */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>PRICE DETAILS</Text>
          <View style={styles.priceCard}>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>MRP</Text>
              <Text style={styles.priceValue}>₹2,499</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Live Discount</Text>
              <Text style={[styles.priceValue, styles.discountValue]}>- ₹1,200</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Delivery</Text>
              <Text style={[styles.priceValue, styles.freeText]}>FREE</Text>
            </View>
            <View style={[styles.priceRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>TOTAL</Text>
              <Text style={styles.totalValue}>{product.livePrice}</Text>
            </View>
          </View>
        </View>

        <View style={styles.bottomPad} />
      </ScrollView>

      {/* Pay Button */}
      <View style={styles.footer}>
        <View style={styles.footerAmount}>
          <Text style={styles.footerAmountLabel}>Total</Text>
          <Text style={styles.footerAmountValue}>{product.livePrice}</Text>
        </View>
        <TouchableOpacity
          style={[styles.payBtn, isProcessing && styles.payBtnDisabled]}
          onPress={handlePay}
          disabled={isProcessing}
          activeOpacity={0.85}>
          <Text style={styles.payBtnText}>
            {isProcessing ? 'Processing...' : 'PAY NOW'}
          </Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 52,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  backBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  backIcon: {
    fontSize: 22,
    color: colors.textPrimary,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  headerRight: {
    width: 40,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  orderCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    gap: 12,
  },
  orderThumb: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  orderThumbIcon: {
    fontSize: 32,
  },
  orderInfo: {
    flex: 1,
  },
  orderName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  orderMeta: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  orderPrice: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.accentCoral,
  },
  addressCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
  },
  addressName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  addressText: {
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 10,
  },
  changeText: {
    fontSize: 13,
    color: colors.brandPurple,
    fontWeight: '600',
  },
  upiOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  upiOptionSelected: {
    borderColor: colors.brandPurple,
    backgroundColor: '#2A2A4A',
  },
  upiIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  upiIconText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
  },
  upiLabel: {
    flex: 1,
    fontSize: 14,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.brandPurple,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.brandPurple,
  },
  otherUpi: {
    padding: 14,
    alignItems: 'center',
  },
  otherUpiText: {
    fontSize: 14,
    color: colors.brandPurple,
    fontWeight: '600',
  },
  priceCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  priceLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  priceValue: {
    fontSize: 14,
    color: colors.textPrimary,
  },
  discountValue: {
    color: colors.successGreen,
  },
  freeText: {
    color: colors.successGreen,
    fontWeight: '600',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingTop: 12,
    marginBottom: 0,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: 1,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.accentCoral,
  },
  bottomPad: {
    height: 100,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.bottomNav,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: 32,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    gap: 16,
  },
  footerAmount: {
    flex: 1,
  },
  footerAmountLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  footerAmountValue: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  payBtn: {
    backgroundColor: colors.accentCoral,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    minWidth: 140,
    alignItems: 'center',
  },
  payBtnDisabled: {
    opacity: 0.6,
  },
  payBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 1,
  },
});
