import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {colors} from '../theme/colors';

export default function OrderConfirmationScreen({route, navigation}) {
  const {product} = route.params;
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const [orderNumber] = useState(
    'KR-2025-' + Math.floor(1000 + Math.random() * 9000),
  );

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 5,
      tension: 80,
      useNativeDriver: true,
    }).start();
  }, [scaleAnim]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      <View style={styles.content}>
        {/* Animated Checkmark */}
        <Animated.View style={[styles.checkCircle, {transform: [{scale: scaleAnim}]}]}>
          <Text style={styles.checkmark}>✓</Text>
        </Animated.View>

        {/* Order Info */}
        <Text style={styles.orderPlaced}>Order Placed!</Text>
        <Text style={styles.orderNumber}>{orderNumber}</Text>
        <Text style={styles.productName}>{product.name}</Text>
        <Text style={styles.price}>₹{product.livePrice}</Text>

        {/* Delivery */}
        <View style={styles.deliveryRow}>
          <Text style={styles.truckEmoji}>🚚</Text>
          <Text style={styles.deliveryText}>
            Estimated delivery: 3-5 business days
          </Text>
        </View>
      </View>

      {/* Bottom Buttons */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.trackBtn}
          onPress={() =>
            navigation.navigate('OrderTracking', {
              orderId: orderNumber,
              product: route.params?.product,
            })
          }>
          <Text style={styles.trackBtnText}>Track Order</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.continueBtn}
          onPress={() => navigation.popToTop()}>
          <Text style={styles.continueBtnText}>Continue Shopping</Text>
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
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  checkCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(76, 175, 80, 0.15)',
    borderWidth: 3,
    borderColor: colors.successGreen,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmark: {
    fontSize: 48,
    color: colors.successGreen,
    fontWeight: '700',
  },
  orderPlaced: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.textPrimary,
    marginTop: 32,
  },
  orderNumber: {
    fontSize: 14,
    color: colors.brandPurple,
    marginTop: 8,
  },
  productName: {
    fontSize: 15,
    color: colors.textSecondary,
    marginTop: 16,
    textAlign: 'center',
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.accentCoral,
    marginTop: 4,
  },
  deliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    gap: 6,
  },
  truckEmoji: {
    fontSize: 16,
  },
  deliveryText: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
  },
  trackBtn: {
    borderWidth: 1.5,
    borderColor: colors.brandPurple,
    borderRadius: 12,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  trackBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.brandPurple,
    letterSpacing: 0.5,
  },
  continueBtn: {
    backgroundColor: colors.accentCoral,
    borderRadius: 12,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
  },
  continueBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.5,
  },
});
