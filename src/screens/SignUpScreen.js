import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import AshokaChakra from '../components/AshokaChakra';

const { width } = Dimensions.get('window');

export default function SignUpScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [focusedField, setFocusedField] = useState(null);

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    // Add your signup logic here
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <LinearGradient
        colors={['#FF9933', '#FFB366', '#FFFFFF', '#A3D899', '#138808']}
        style={styles.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
        {/* Decorative Background */}
        <View style={styles.decorativeBackground} />

        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* App Logo and Title */}
          <View style={styles.header}>
            <AshokaChakra />
            
            <Text style={styles.appTitle}>BharatBhasha</Text>
            <Text style={styles.appTitleHindi}>भारतभाषा</Text>
            <Text style={styles.appSubtitle}>Learn Indian Languages</Text>
          </View>

          {/* Form Card */}
          <BlurView intensity={20} tint="light" style={styles.card}>
            <View style={styles.cardInner}>
              {/* Title */}
              <View style={styles.titleContainer}>
                <LinearGradient
                  colors={['#FF9933', '#FF9933']}
                  style={styles.titleGradient}
                >
                  <Text style={styles.cardTitle}>Create your profile</Text>
                </LinearGradient>
              </View>

              {/* Name Input */}
              <View style={styles.inputContainer}>
                <BlurView
                  intensity={30}
                  tint="light"
                  style={[
                    styles.inputWrapper,
                    focusedField === 'name' && styles.inputFocused
                  ]}
                >
                  <TextInput
                    style={styles.input}
                    placeholder="Name (optional)"
                    placeholderTextColor="#666"
                    value={formData.name}
                    onChangeText={(text) => setFormData({ ...formData, name: text })}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                  />
                </BlurView>
              </View>

              {/* Email Input */}
              <View style={styles.inputContainer}>
                <BlurView
                  intensity={30}
                  tint="light"
                  style={[
                    styles.inputWrapper,
                    focusedField === 'email' && styles.inputFocused
                  ]}
                >
                  <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor="#666"
                    value={formData.email}
                    onChangeText={(text) => setFormData({ ...formData, email: text })}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                  />
                </BlurView>
              </View>

              {/* Password Input */}
              <View style={styles.inputContainer}>
                <BlurView
                  intensity={30}
                  tint="light"
                  style={[
                    styles.inputWrapper,
                    focusedField === 'password' && styles.inputFocused
                  ]}
                >
                  <TextInput
                    style={[styles.input, { paddingRight: 50 }]}
                    placeholder="Password"
                    placeholderTextColor="#666"
                    value={formData.password}
                    onChangeText={(text) => setFormData({ ...formData, password: text })}
                    secureTextEntry={!showPassword}
                    onFocus={() => setFocusedField('password')}
                    onBlur={() => setFocusedField(null)}
                  />
                  <TouchableOpacity
                    style={styles.eyeButton}
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Text style={styles.eyeIcon}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
                  </TouchableOpacity>
                </BlurView>
              </View>

              {/* Create Account Button */}
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleSubmit}
              >
                <LinearGradient
                  colors={['#FF9933', '#FF7722']}
                  style={styles.submitButton}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Text style={styles.submitButtonText}>CREATE ACCOUNT</Text>
                </LinearGradient>
              </TouchableOpacity>

              {/* Divider */}
              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OR</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* Social Login Buttons */}
              <TouchableOpacity activeOpacity={0.8}>
                <BlurView intensity={50} tint="light" style={styles.socialButton}>
                  <Text style={styles.socialIcon}>G</Text>
                  <Text style={styles.socialButtonText}>GOOGLE</Text>
                </BlurView>
              </TouchableOpacity>

              <TouchableOpacity activeOpacity={0.8}>
                <BlurView intensity={50} tint="light" style={styles.socialButton}>
                  <Text style={styles.socialIcon}>f</Text>
                  <Text style={styles.socialButtonText}>FACEBOOK</Text>
                </BlurView>
              </TouchableOpacity>

              {/* Terms and Privacy */}
              <View style={styles.termsContainer}>
                <Text style={styles.termsText}>
                  By signing in to BharatBhasha, you agree to our{' '}
                  <Text style={styles.termsLink}>Terms</Text> and{' '}
                  <Text style={styles.termsLink}>Privacy Policy</Text>.
                </Text>
                <Text style={[styles.termsText, { marginTop: 10 }]}>
                  This site is protected by reCAPTCHA Enterprise and the Google{' '}
                  <Text style={styles.termsLinkGreen}>Privacy Policy</Text> and{' '}
                  <Text style={styles.termsLinkGreen}>Terms of Service</Text> apply.
                </Text>
              </View>
            </View>
          </BlurView>

          {/* Tricolor Bottom Accent */}
          <View style={styles.tricolorBar}>
            <View style={[styles.tricolorSection, { backgroundColor: '#FF9933' }]} />
            <View style={[styles.tricolorSection, { backgroundColor: '#FFFFFF' }]} />
            <View style={[styles.tricolorSection, { backgroundColor: '#138808' }]} />
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  decorativeBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.1,
  },
  scrollContent: {
    padding: 20,
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  appTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FF9933',
    textShadowColor: 'rgba(0, 0, 0, 0.1)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  appTitleHindi: {
    fontSize: 24,
    fontWeight: '600',
    color: '#000080',
    marginTop: 5,
  },
  appSubtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#138808',
    marginTop: 5,
  },
  card: {
    width: width - 40,
    borderRadius: 30,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  cardInner: {
    padding: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  titleGradient: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: '#FF9933',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 15,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputWrapper: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255, 153, 51, 0.3)',
  },
  inputFocused: {
    borderColor: '#FF9933',
    shadowColor: '#FF9933',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  input: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    fontSize: 16,
    color: '#333',
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
  },
  eyeButton: {
    position: 'absolute',
    right: 16,
    top: 16,
  },
  eyeIcon: {
    fontSize: 20,
  },
  submitButton: {
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#FF9933',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 8,
  },
  submitButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  socialIcon: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4285F4',
    marginRight: 8,
  },
  socialButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 12,
  },
  termsContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  termsText: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
    lineHeight: 16,
  },
  termsLink: {
    color: '#FF9933',
    textDecorationLine: 'underline',
    fontWeight: '500',
  },
  termsLinkGreen: {
    color: '#138808',
    textDecorationLine: 'underline',
    fontWeight: '500',
  },
  tricolorBar: {
    flexDirection: 'row',
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 24,
    width: width - 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },
  tricolorSection: {
    flex: 1,
  },
});







