import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {colors} from '../theme/colors';

export default function OnboardingScreen({navigation}) {
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState('');
  const [verifying, setVerifying] = useState(false);

  const handleSendOtp = () => {
    if (phone.length === 10) {
      setStep(2);
    }
  };

  const handleVerify = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      navigation.replace('MainApp');
    }, 1500);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />

      {step === 1 ? (
        <View style={styles.inner}>
          <Text style={styles.logo}>KRAYAA</Text>
          <Text style={styles.tagline}>India's Live Shopping Destination</Text>

          <Text style={styles.heading}>Enter your mobile number</Text>
          <Text style={styles.subtext}>We'll send you a verification code</Text>

          <View style={styles.phoneRow}>
            <View style={styles.countryCode}>
              <Text style={styles.countryCodeText}>+91</Text>
            </View>
            <TextInput
              style={styles.phoneInput}
              value={phone}
              onChangeText={setPhone}
              keyboardType="numeric"
              maxLength={10}
              placeholder="98765 43210"
              placeholderTextColor={colors.textSecondary}
            />
          </View>

          <TouchableOpacity style={styles.primaryBtn} onPress={handleSendOtp} activeOpacity={0.85}>
            <Text style={styles.primaryBtnText}>SEND OTP</Text>
          </TouchableOpacity>

          <Text style={styles.termsText}>
            By continuing you agree to our Terms &amp; Privacy Policy
          </Text>
        </View>
      ) : (
        <View style={styles.inner}>
          <TouchableOpacity onPress={() => setStep(1)} style={styles.backBtn}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>

          <Text style={styles.heading}>Verify your number</Text>
          <Text style={styles.subtext}>Code sent to +91 {phone}</Text>

          <TextInput
            style={styles.otpInput}
            value={otp}
            onChangeText={setOtp}
            keyboardType="numeric"
            maxLength={6}
            placeholder="······"
            placeholderTextColor={colors.textSecondary}
            autoFocus
          />

          <TouchableOpacity
            style={[styles.primaryBtn, verifying && styles.primaryBtnDisabled]}
            onPress={handleVerify}
            activeOpacity={0.85}
            disabled={verifying}>
            <Text style={styles.primaryBtnText}>
              {verifying ? 'Verifying...' : 'VERIFY'}
            </Text>
          </TouchableOpacity>

          <Text style={styles.resendText}>Resend OTP</Text>
        </View>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  inner: {
    flex: 1,
    paddingHorizontal: 24,
  },
  logo: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.brandPurple,
    letterSpacing: 4,
    marginTop: 60,
  },
  tagline: {
    fontSize: 13,
    color: colors.accentCoral,
    marginTop: 6,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 60,
  },
  subtext: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
  },
  phoneRow: {
    flexDirection: 'row',
    marginTop: 40,
    gap: 10,
  },
  countryCode: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  countryCodeText: {
    color: colors.textPrimary,
    fontWeight: '700',
    fontSize: 16,
  },
  phoneInput: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: colors.textPrimary,
  },
  otpInput: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    fontSize: 28,
    textAlign: 'center',
    letterSpacing: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: 40,
  },
  primaryBtn: {
    marginTop: 24,
    backgroundColor: colors.brandPurple,
    height: 52,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryBtnDisabled: {
    opacity: 0.7,
  },
  primaryBtnText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 15,
    letterSpacing: 1,
  },
  termsText: {
    fontSize: 11,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 20,
  },
  backBtn: {
    marginTop: 52,
    alignSelf: 'flex-start',
  },
  backArrow: {
    fontSize: 24,
    color: colors.textPrimary,
  },
  resendText: {
    fontSize: 13,
    color: colors.brandPurple,
    textAlign: 'center',
    marginTop: 16,
  },
});
