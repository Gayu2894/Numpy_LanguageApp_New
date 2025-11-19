import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function AshokaChakra() {
  return (
    <View style={styles.chakraContainer}>
      <LinearGradient
        colors={['#FF9933', '#FFFFFF', '#138808']}
        style={styles.chakraOuter}
      >
        <View style={styles.chakraWhite}>
          <View style={styles.chakraBlue}>
            {[...Array(24)].map((_, i) => (
              <View
                key={i}
                style={[
                  styles.chakraSpoke,
                  { transform: [{ rotate: `${i * 15}deg` }] }
                ]}
              />
            ))}
            <View style={styles.chakraCenter} />
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  chakraContainer: {
    marginBottom: 20,
  },
  chakraOuter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  chakraWhite: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chakraBlue: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 4,
    borderColor: '#000080',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chakraSpoke: {
    position: 'absolute',
    width: 2,
    height: 16,
    backgroundColor: '#000080',
  },
  chakraCenter: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#000080',
  },
});










