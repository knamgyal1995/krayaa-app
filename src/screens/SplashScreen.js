import React, {useEffect, useRef} from 'react';
import {View, Text, StyleSheet, Animated, StatusBar} from 'react-native';
import {colors} from '../theme/colors';

export default function SplashScreen({navigation}) {
  const glowAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 0.5,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]),
    ).start();

    const timer = setTimeout(() => {
      navigation.replace('MainTabs');
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigation, glowAnim]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <Animated.Text style={[styles.logo, {opacity: glowAnim}]}>
        KRAYAA
      </Animated.Text>
      <Text style={styles.tagline}>India's Live Shopping Destination</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    fontSize: 40,
    fontWeight: '800',
    color: colors.brandPurple,
    letterSpacing: 6,
  },
  tagline: {
    fontSize: 14,
    color: colors.accentCoral,
    letterSpacing: 1,
    marginTop: 12,
  },
});
