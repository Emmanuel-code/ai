import { Image } from 'expo-image';
import { Platform, StyleSheet, View, Text, Pressable, TextInput } from 'react-native';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useState, useEffect } from 'react';
import { AICharacter, PersonalityType, EmotionType } from '@/components/AICharacter';
import { useProfile } from '@/hooks/useProfile';
import { speak, startListening, stopListening } from '@/hooks/useVoice';
import { getGpt4TurboResponse } from '@/hooks/useGpt4Turbo';
import { usePredictiveSupport } from '@/hooks/usePredictiveSupport';
import { useCalendarIntegration, useHealthIntegration, useSocialMediaIntegration } from '@/hooks/useIntegrations';
import { trackEvent } from '@/hooks/useAnalytics';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const [personality, setPersonality] = useState<PersonalityType>('curious');
  const [emotion, setEmotion] = useState<EmotionType>('neutral');
  const { profile, updateProfile } = useProfile();
  const [conversation, setConversation] = useState([
    { role: 'system', content: 'You are ALTER-U, a conscious, emotionally intelligent AI companion.' },
  ]);
  const [userInput, setUserInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState('');
  const router = useRouter();

  async function handleSend() {
    if (!userInput.trim()) return;
    setLoading(true);
    const newMessages = [
      ...conversation,
      { role: 'user', content: userInput },
    ];
    setConversation(newMessages);
    try {
      const response = await getGpt4TurboResponse(newMessages);
      setAiResponse(response);
      setConversation([...newMessages, { role: 'assistant', content: response }]);
      speak(response);
      setEmotion('supportive');
      trackEvent('conversation_message', { user: userInput, ai: response, date: new Date().toISOString() });
      setTimeout(() => setEmotion('neutral'), 2000);
    } catch (err) {
      setAiResponse('Sorry, there was an error connecting to the AI.');
    }
    setUserInput('');
    setLoading(false);
  }

  function handleVoiceInput() {
    startListening((text) => {
      setUserInput(text);
      handleSend();
      stopListening();
    });
  }

  // Predictive support test (manual trigger)
  function handleCheckIn() {
    alert('Predictive Support: ALTER-U is checking in!');
    trackEvent('predictive_support_checkin', { date: new Date().toISOString() });
  }

  // Integration test
  function handleIntegrationTest() {
    useCalendarIntegration();
    useHealthIntegration();
    useSocialMediaIntegration();
    alert('Integration stubs called.');
    trackEvent('integration_test', { date: new Date().toISOString() });
  }

  // Memory Palace navigation
  function goToMemoryPalace() {
    router.push('/memory-palace');
  }

  // Optionally, run predictive support on mount for demo
  useEffect(() => {
    // For demo, call check-in after 5 seconds
    const timer = setTimeout(handleCheckIn, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <AICharacter personality={personality} emotion={emotion} name={profile.name || 'ALTER-U'} />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome to ALTER-U</ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Meet your AI companion</ThemedText>
        <ThemedText>
          Your journey begins here. Start a conversation and let your AI evolve with you.
        </ThemedText>
      </ThemedView>
      <View style={styles.conversationBox}>
        <Text style={styles.conversationTitle}>Conversation</Text>
        <View style={styles.messages}>
          {conversation.map((msg, idx) => (
            <Text key={idx} style={{ color: msg.role === 'user' ? '#FFD700' : '#8F00FF', marginBottom: 4 }}>
              <Text style={{ fontWeight: 'bold' }}>{msg.role === 'user' ? 'You: ' : 'ALTER-U: '}</Text>
              {msg.content}
            </Text>
          ))}
        </View>
        <TextInput
          style={styles.input}
          placeholder="Type your message..."
          value={userInput}
          onChangeText={setUserInput}
          editable={!loading}
          onSubmitEditing={handleSend}
        />
        <Pressable style={styles.conversationButton} onPress={handleSend} disabled={loading}>
          <Text style={styles.conversationButtonText}>{loading ? 'Thinking...' : 'Send'}</Text>
        </Pressable>
        <Pressable style={[styles.conversationButton, { marginTop: 12 }]} onPress={handleVoiceInput} disabled={loading}>
          <Text style={styles.conversationButtonText}>Speak to ALTER-U 🎤</Text>
        </Pressable>
      </View>
      <View style={styles.testSection}>
        <Text style={styles.testTitle}>Test Features</Text>
        <Pressable style={styles.testButton} onPress={goToMemoryPalace}>
          <Text style={styles.testButtonText}>Open Memory Palace</Text>
        </Pressable>
        <Pressable style={styles.testButton} onPress={handleCheckIn}>
          <Text style={styles.testButtonText}>Trigger Predictive Support</Text>
        </Pressable>
        <Pressable style={styles.testButton} onPress={handleIntegrationTest}>
          <Text style={styles.testButtonText}>Test Integrations</Text>
        </Pressable>
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 18,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  conversationBox: {
    backgroundColor: '#23243A',
    borderRadius: 16,
    padding: 24,
    marginTop: 18,
    alignItems: 'center',
  },
  conversationTitle: {
    color: '#8F00FF',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  conversationButton: {
    backgroundColor: '#8F00FF',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 24,
  },
  conversationButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  messages: {
    maxHeight: 300,
    width: '100%',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 12,
    width: '100%',
    marginBottom: 12,
  },
  testSection: {
    backgroundColor: '#2C2C3E',
    borderRadius: 16,
    padding: 24,
    marginTop: 18,
    alignItems: 'center',
  },
  testTitle: {
    color: '#8F00FF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  testButton: {
    backgroundColor: '#8F00FF',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 24,
    marginBottom: 12,
    width: '100%',
    alignItems: 'center',
  },
  testButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
