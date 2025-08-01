import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

export default function CharacterCreationScreen() {
  const router = useRouter();

  const handleStart = () => {
    router.replace('/(tabs)'); // Go to main app after character creation
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meet Your AI Companion</Text>
      <Image source={require('@/assets/images/splash-icon.png')} style={styles.avatar} />
      <Text style={styles.subtitle}>ALTER-U starts as a curious, learning AI. Your relationship will evolve naturally through conversation.</Text>
      <Pressable style={styles.button} onPress={handleStart}>
        <Text style={styles.buttonText}>Begin Journey</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#181A20',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#8F00FF',
    marginBottom: 18,
    textAlign: 'center',
  },
  avatar: {
    width: 110,
    height: 110,
    marginBottom: 24,
    borderRadius: 55,
    backgroundColor: '#23243A',
  },
  subtitle: {
    fontSize: 16,
    color: '#E0E0FF',
    marginBottom: 32,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#8F00FF',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 32,
    shadowColor: '#8F00FF',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 1,
  },
});
