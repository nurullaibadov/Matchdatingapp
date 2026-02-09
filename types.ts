
export type Theme = 'light' | 'dark';
export type Language = 'en' | 'es' | 'fr' | 'de' | 'jp';
export type GenderPreference = 'men' | 'women' | 'everyone';

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  bio: string;
  photos: string[];
  distance: number;
  interests: string[];
  location: { lat: number; lng: number };
  isOnline: boolean;
  verified?: boolean;
  voiceUrl?: string;
  highlights?: string[];
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: number;
  isRead: boolean;
}

export interface ChatPreview {
  id: string;
  user: UserProfile;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
}

export enum AppRoute {
  DISCOVER = 'discover',
  STORIES = 'stories',
  NEARBY = 'nearby',
  ROOMS = 'rooms',
  MESSAGES = 'messages',
  PROFILE = 'profile',
  CHAT_DETAIL = 'chat_detail',
  SETTINGS = 'settings',
  AI_COACH = 'ai_coach'
}

export interface Translation {
  discover: string;
  nearby: string;
  rooms: string;
  messages: string;
  profile: string;
  findPartner: string;
  settings: string;
  language: string;
  theme: string;
  swipeRight: string;
  swipeLeft: string;
  ageRange: string;
  distance: string;
}
