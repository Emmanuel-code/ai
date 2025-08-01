import { useEffect, useRef } from 'react';
import { Animated, View, Text, StyleSheet, Image } from 'react-native';

export type PersonalityType = 'curious' | 'empathetic' | 'playful' | 'wise' | 'analytical';
export type EmotionType = 'neutral' | 'happy' | 'concerned' | 'celebrating' | 'supportive';
export type AIAbilities = {
  memory: string[];
  predictiveSupport: boolean;
  integrations: {
    calendar: boolean;
    health: boolean;
    social: boolean;
  };
};

interface AICharacterProps {
  personality: PersonalityType;
  emotion: EmotionType;
  name?: string;
  abilities?: AIAbilities;
}

export function AICharacter({ personality, emotion, name = 'ALTER-U', abilities }: AICharacterProps) {
  // Animation for gestures
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, [emotion]);

  // Select facial expression and gesture based on emotion
  const getExpression = () => {
    switch (emotion) {
      case 'happy':
        return '😊';
      case 'concerned':
        return '😟';
      case 'celebrating':
        return '🎉';
      case 'supportive':
        return '🤗';
      default:
        return '🤖';
    }
  };

  // Personality-driven color
  const getColor = () => {
    switch (personality) {
      case 'empathetic':
        return '#8F00FF';
      case 'playful':
        return '#FFD700';
      case 'wise':
        return '#00BFFF';
      case 'analytical':
        return '#00FF99';
      default:
        return '#E0E0FF';
    }
  };

  // Show abilities visually (for debugging/demo)
  return (
    <Animated.View
      style={{
        ...styles.container,
        transform: [{ scale: anim }],
        borderColor: getColor(),
      }}
    >
      <Text style={styles.expression}>{getExpression()}</Text>
      <Text style={[styles.name, { color: getColor() }]}>{name}</Text>
      <Text style={styles.personality}>{personality.charAt(0).toUpperCase() + personality.slice(1)}</Text>
      {abilities && (
        <View style={{ marginTop: 8 }}>
          <Text style={{ color: '#FFD700', fontSize: 12 }}>Abilities:</Text>
          <Text style={{ color: '#E0E0FF', fontSize: 12 }}>Memory: {abilities.memory.length} items</Text>
          <Text style={{ color: '#E0E0FF', fontSize: 12 }}>Predictive Support: {abilities.predictiveSupport ? 'On' : 'Off'}</Text>
          <Text style={{ color: '#E0E0FF', fontSize: 12 }}>Calendar: {abilities.integrations.calendar ? 'Yes' : 'No'}</Text>
          <Text style={{ color: '#E0E0FF', fontSize: 12 }}>Health: {abilities.integrations.health ? 'Yes' : 'No'}</Text>
          <Text style={{ color: '#E0E0FF', fontSize: 12 }}>Social: {abilities.integrations.social ? 'Yes' : 'No'}</Text>
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderRadius: 80,
    padding: 24,
    backgroundColor: '#23243A',
    width: 160,
    height: 160,
    marginBottom: 18,
  },
  expression: {
    fontSize: 54,
    marginBottom: 8,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  personality: {
    fontSize: 14,
    color: '#E0E0FF',
  },
});
