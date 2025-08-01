import { RAPIDAPI_GPT4 } from '@/constants/Config';

export async function getGpt4TurboResponse(messages: any[]) {
  const response = await fetch(RAPIDAPI_GPT4.ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-rapidapi-key': RAPIDAPI_GPT4.KEY,
      'x-rapidapi-host': RAPIDAPI_GPT4.HOST,
    },
    body: JSON.stringify({
      model: 'gpt-4-turbo',
      messages,
      max_tokens: 200,
    }),
  });
  if (!response.ok) throw new Error('API error: ' + response.status);
  const data = await response.json();
  return data.choices?.[0]?.message?.content || '';
}
