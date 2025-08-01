import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Switch } from 'react-native';
import { useRouter } from 'expo-router';

export default function AuthScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [anonymous, setAnonymous] = useState(false);

  const handleLogin = () => {
    // Placeholder for authentication logic (biometric, encryption, etc.)
    router.replace('/splash'); // Go to splash after login
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In to ALTER-U</Text>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />
      </View>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
      </View>
      <View style={styles.switchGroup}>
        <Text style={styles.label}>Anonymous Mode</Text>
        <Switch value={anonymous} onValueChange={setAnonymous} />
      </View>
      <Pressable style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Sign In</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#181A20',
    padding: 32,
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#8F00FF',
    marginBottom: 24,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 18,
  },
  label: {
    color: '#E0E0FF',
    fontSize: 15,
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#23243A',
    color: '#fff',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
  },
  switchGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  button: {
    backgroundColor: '#8F00FF',
    paddingVertical: 16,
    borderRadius: 32,
    marginTop: 18,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 1,
  },
});
