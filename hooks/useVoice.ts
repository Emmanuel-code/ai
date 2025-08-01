import * as Speech from 'expo-speech';
import Voice from 'react-native-voice';

export function speak(text: string) {
  Speech.speak(text, { language: 'en', rate: 1.0 });
}

export function startListening(onResult: (text: string) => void) {
  Voice.onSpeechResults = (event) => {
    if (event.value && event.value.length > 0) {
      onResult(event.value[0]);
    }
  };
  Voice.start('en-US');
}

export function stopListening() {
  Voice.stop();
}
