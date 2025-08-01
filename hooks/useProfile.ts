import { useState } from 'react';

export type UserProfile = {
  name: string;
  pronouns: string;
  preferences: Record<string, any>;
  emotionalPatterns: string[];
};

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    pronouns: '',
    preferences: {},
    emotionalPatterns: [],
  });

  // Update profile from conversation
  function updateProfile(data: Partial<UserProfile>) {
    setProfile((prev) => ({ ...prev, ...data }));
  }

  return { profile, updateProfile };
}
