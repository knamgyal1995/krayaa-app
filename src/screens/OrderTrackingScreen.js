import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  Animated,
} from 'react-native';
import {colors} from '../theme/colors';

const STEPS = [
  {
    status: 'Order Confirmed',
    time: '25 Mar, 5:41 PM',
    desc: 'Your order has been confirmed and payment received',
    done: true,
  },
  {
    status: 'Packed & Ready',
    time: '25 Mar, 8:00 PM',
    desc: 'Seller has packed your order and handed to courier',
    done: true,
  },
  {
    status: 'In Transit',
    time: 'Expected 26 Mar',
    desc: 'Your package is on the way to you',
    done: false,
    active: true,
  },
  {
    status: 'Delivered',
    time: 'Expected 28–30 Mar',
    desc: 'Package will be delivered to your address',
    done: false,
  },
];

function PulsingCircle() {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 0.3,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulseAnim]);

  return (
    <Animated.View
      style={[
        styles.stepCircle,
        styles.stepCircleActive,
        {borderWidth: 3, borderColor: colors.brandPurple, opacity: pulseAnim},
      ]}>
      <View
        style={{
          width: 10,
          height: 10,
          borderRadius: 5,
          backgroundColor: colors.brandPurple,
        }}
      />
    </Animated.View>
  );
}

export default function OrderTrackingScreen({route, navigation}) {
  const orderId = route?.params?.orderId ?? 'KR-2025-4821';
  const product = route?.params?.product ?? {
    name: 'Boho Floral Kurta Set',
    livePrice: '₹1,299',
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Track Order</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        {/* Order ID Card */}
        <View style={styles.orderCard}>
          <View style={styles.orderRow}>
            <Text style={styles.orderLabel}>Order ID</Text>
            <Text style={styles.orderValuePurple}>{orderId}</Text>
          </View>
          <View style={styles.orderRow}>
            <Text style={styles.orderLabel}>Placed on</Text>
            <Text style={styles.orderValueSecondary}>25 Mar 2026, 5:41 PM</Text>
          </View>
          <View style={styles.orderRow}>
            <Text style={styles.orderLabel}>Item</Text>
            <Text style={styles.orderValuePrimary}>{product.name}</Text>
          </View>
          <View style={styles.orderRow}>
            <Text style={styles.orderLabel}>Price</Text>
            <Text style={styles.orderValueCoral}>{product.livePrice}</Text>
          </View>
        </View>

        {/* Delivery Estimate Banner */}
        <View style={styles.deliveryBanner}>
          <Text style={styles.deliveryTruck}>🚚</Text>
          <View>
            <Text style={styles.deliveryLabel}>Estimated Delivery</Text>
            <Text style={styles.deliveryDate}>28–30 March 2026</Text>
          </View>
        </View>

        {/* Timeline */}
        <Text style={styles.sectionLabel}>TRACKING TIMELINE</Text>
        <View style={styles.timeline}>
          {STEPS.map((step, index) => (
            <View key={index}>
              <View style={styles.stepRow}>
                {/* Left: circle + line */}
                <View style={styles.stepLeft}>
                  {step.done ? (
                    <View style={[styles.stepCircle, styles.stepCircleDone]}>
                      <Text style={styles.stepCheck}>✓</Text>
                    </View>
                  ) : step.active ? (
                    <PulsingCircle />
                  ) : (
                    <View style={[styles.stepCircle, styles.stepCircleInactive]} />
                  )}
                  {index < STEPS.length - 1 && (
                    <View
                      style={[
                        styles.stepLine,
                        {backgroundColor: step.done ? colors.successGreen : colors.divider},
                      ]}
                    />
                  )}
                </View>
                {/* Right: text */}
                <View style={styles.stepRight}>
                  <Text
                    style={[
                      styles.stepStatus,
                      {
                        color:
                          step.done || step.active
                            ? colors.textPrimary
                            : colors.textSecondary,
                      },
                    ]}>
                    {step.status}
                  </Text>
                  <Text
                    style={[
                      styles.stepTime,
                      {
                        color: step.done
                          ? colors.successGreen
                          : step.active
                          ? colors.brandPurple
                          : colors.textSecondary,
                      },
                    ]}>
                    {step.time}
                  </Text>
                  <Text style={styles.stepDesc}>{step.desc}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {/* Bottom padding for absolute button */}
        <View style={{height: 100}} />
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.supportBtn}>
          <Text style={styles.supportBtnText}>Contact Support</Text>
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
    paddingTop: 52,
    paddingHorizontal: 20,
    paddingBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    width: 36,
    height: 36,
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 22,
    color: colors.textPrimary,
    fontWeight: '700',
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 36,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  orderCard: {
    marginHorizontal: 20,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    gap: 10,
  },
  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  orderLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  orderValuePurple: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.brandPurple,
  },
  orderValueSecondary: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  orderValuePrimary: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textPrimary,
    maxWidth: '60%',
    textAlign: 'right',
  },
  orderValueCoral: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.accentCoral,
  },
  deliveryBanner: {
    marginHorizontal: 20,
    backgroundColor: '#1A2E1A',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
  },
  deliveryTruck: {
    fontSize: 24,
    marginRight: 12,
  },
  deliveryLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  deliveryDate: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.successGreen,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: colors.textSecondary,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  timeline: {
    paddingHorizontal: 20,
  },
  stepRow: {
    flexDirection: 'row',
  },
  stepLeft: {
    alignItems: 'center',
    width: 20,
  },
  stepCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepCircleDone: {
    backgroundColor: colors.successGreen,
  },
  stepCircleActive: {
    backgroundColor: colors.brandPurple,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepCircleInactive: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.divider,
  },
  stepCheck: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
  },
  stepLine: {
    width: 2,
    height: 40,
    marginLeft: 9,
  },
  stepRight: {
    marginLeft: 16,
    flex: 1,
    paddingBottom: 24,
  },
  stepStatus: {
    fontSize: 14,
    fontWeight: '700',
  },
  stepTime: {
    fontSize: 12,
    marginTop: 2,
  },
  stepDesc: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 3,
    lineHeight: 18,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    paddingBottom: 36,
    backgroundColor: colors.bottomNav,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  supportBtn: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
  },
  supportBtnText: {
    color: colors.textPrimary,
    fontSize: 14,
    fontWeight: '700',
  },
});
