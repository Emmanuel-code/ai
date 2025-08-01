import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Switch } from 'react-native';
import { useRouter } from 'expo-router';

export default function OnboardingScreen() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [pronouns, setPronouns] = useState('');
  const [privacy, setPrivacy] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [starter, setStarter] = useState('');

  const handleContinue = () => {
    // Save onboarding data (to be connected to backend/profile)
    router.replace('/character'); // Go to character creation after onboarding
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to ALTER-U</Text>
      <Text style={styles.subtitle}>Let's get started. Your AI will learn about you naturally.</Text>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Your Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
        />
      </View>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Preferred Pronouns</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. she/her, he/him, they/them"
          value={pronouns}
          onChangeText={setPronouns}
        />
      </View>
      <View style={styles.switchGroup}>
        <Text style={styles.label}>Privacy Mode</Text>
        <Switch value={privacy} onValueChange={setPrivacy} />
      </View>
      <View style={styles.switchGroup}>
        <Text style={styles.label}>Enable Notifications</Text>
        <Switch value={notifications} onValueChange={setNotifications} />
      </View>
      <View style={styles.inputGroup}>
        <Text style={styles.label}>What brings you here today?</Text>
        <TextInput
          style={[styles.input, { height: 60 }]}
          placeholder="Share anything on your mind..."
          value={starter}
          onChangeText={setStarter}
          multiline
        />
      </View>
      <Pressable style={styles.button} onPress={handleContinue}>
        <Text style={styles.buttonText}>Continue</Text>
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
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#E0E0FF',
    marginBottom: 28,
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
