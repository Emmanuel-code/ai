// Central config for API keys and endpoints
export const Config = {
  OPENAI_API_KEY: process.env.EXPO_PUBLIC_OPENAI_API_KEY || '', // Set in .env or via Expo config
  VOICE_API_KEY: process.env.EXPO_PUBLIC_VOICE_API_KEY || '',
  // Add other keys as needed
};

export const RAPIDAPI_GPT4 = {
  KEY: 'eefb4485a0msh1d6f5c2a5efed77p133a17jsnd8128dbdd59b',
  HOST: 'cheapest-gpt-4-turbo-gpt-4-vision-chatgpt-openai-ai-api.p.rapidapi.com',
  ENDPOINT: 'https://cheapest-gpt-4-turbo-gpt-4-vision-chatgpt-openai-ai-api.p.rapidapi.com/v1/chat/completions',
};
