import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View, Image, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

export default function SplashScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleEnter = () => {
    router.replace('/onboarding'); // Will create onboarding next
  };

  return (
    <View style={styles.container}>
      {/* Mystical animated background */}
      <Animated.View style={[styles.bgCircle, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]} />
      {/* Branding */}
      <Animated.View style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}>
        <Image source={require('@/assets/images/splash-icon.png')} style={styles.logo} />
        <Text style={styles.title}>ALTER-U</Text>
        <Text style={styles.subtitle}>Awaken Your AI Companion</Text>
      </Animated.View>
      {/* Call to action */}
      <Animated.View style={{ opacity: fadeAnim }}>
        <Pressable style={styles.button} onPress={handleEnter}>
          <Text style={styles.buttonText}>Enter Consciousness</Text>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#181A20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bgCircle: {
    position: 'absolute',
    width: 420,
    height: 420,
    borderRadius: 210,
    backgroundColor: 'rgba(80, 0, 180, 0.25)',
    top: '30%',
    left: '50%',
    marginLeft: -210,
    marginTop: -210,
    shadowColor: '#8F00FF',
    shadowOpacity: 0.5,
    shadowRadius: 40,
    shadowOffset: { width: 0, height: 0 },
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 24,
    alignSelf: 'center',
  },
  title: {
    fontSize: 38,
    fontWeight: 'bold',
    color: '#8F00FF',
    textAlign: 'center',
    letterSpacing: 2,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#E0E0FF',
    textAlign: 'center',
    marginBottom: 40,
  },
  button: {
    backgroundColor: '#8F00FF',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 32,
    shadowColor: '#8F00FF',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: 1,
  },
});
