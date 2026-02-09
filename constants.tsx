
import { Translation, Language, ChatPreview, UserProfile } from './types';

export const TRANSLATIONS: Record<Language, Translation> = {
  en: {
    discover: 'Discover',
    nearby: 'Map',
    rooms: 'Live',
    messages: 'Chats',
    profile: 'Me',
    findPartner: 'Find Soulmate',
    settings: 'Settings',
    language: 'Language',
    theme: 'Display',
    swipeRight: 'Like',
    swipeLeft: 'Pass',
    ageRange: 'Age Filter',
    distance: 'Distance'
  },
  es: {
    discover: 'Descubrir',
    nearby: 'Mapa',
    rooms: 'En Vivo',
    messages: 'Chats',
    profile: 'Yo',
    findPartner: 'Buscar Alma Gemela',
    settings: 'Ajustes',
    language: 'Idioma',
    theme: 'Pantalla',
    swipeRight: 'Like',
    swipeLeft: 'Pasar',
    ageRange: 'Filtro de Edad',
    distance: 'Distancia'
  },
  fr: {
    discover: 'Découvrir',
    nearby: 'Carte',
    rooms: 'Direct',
    messages: 'Chats',
    profile: 'Moi',
    findPartner: 'Âme Sœur',
    settings: 'Paramètres',
    language: 'Langue',
    theme: 'Affichage',
    swipeRight: 'J\'aime',
    swipeLeft: 'Passer',
    ageRange: 'Âge',
    distance: 'Distance'
  },
  de: {
    discover: 'Entdecken',
    nearby: 'Karte',
    rooms: 'Live',
    messages: 'Chats',
    profile: 'Ich',
    findPartner: 'Partner finden',
    settings: 'Einstellungen',
    language: 'Sprache',
    theme: 'Anzeige',
    swipeRight: 'Like',
    swipeLeft: 'Pass',
    ageRange: 'Alter',
    distance: 'Entfernung'
  },
  jp: {
    discover: '発見',
    nearby: 'マップ',
    rooms: 'ライブ',
    messages: 'チャット',
    profile: 'マイ',
    findPartner: 'ソウルメイトを探す',
    settings: '設定',
    language: '言語',
    theme: 'テーマ',
    swipeRight: 'いいね',
    swipeLeft: 'パス',
    ageRange: '年齢制限',
    distance: '距離'
  }
};

export const MOCK_USERS: UserProfile[] = [
  {
    id: '1',
    name: 'Sarah',
    age: 24,
    bio: 'Travel enthusiast and coffee lover. Looking for someone to share adventures with!',
    photos: ['https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=800&fit=crop', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&h=800&fit=crop'],
    distance: 1.2,
    interests: ['Travel', 'Coffee', 'Yoga'],
    isOnline: true,
    location: { lat: 0, lng: 0 },
    verified: true,
    highlights: ['https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&h=1200&fit=crop']
  },
  {
    id: '2',
    name: 'James',
    age: 28,
    bio: 'Software engineer by day, musician by night. Let\'s talk about tech or tunes.',
    photos: ['https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=800&fit=crop'],
    distance: 3.5,
    interests: ['Music', 'Coding', 'Hiking'],
    isOnline: false,
    location: { lat: 0, lng: 0 }
  },
  {
    id: '3',
    name: 'Elena',
    age: 26,
    bio: 'Art is my life. Searching for a muse or a partner in crime.',
    photos: ['https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=800&fit=crop', 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&h=800&fit=crop'],
    distance: 0.8,
    interests: ['Art', 'Museums', 'Wine'],
    isOnline: true,
    location: { lat: 0, lng: 0 },
    verified: true,
    highlights: ['https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=1200&fit=crop']
  }
];

export const MOCK_CHATS: ChatPreview[] = [
  { id: 'c1', user: MOCK_USERS[0], lastMessage: 'That coffee place sounds amazing! When are we going?', timestamp: '2m ago', unreadCount: 2 },
  { id: 'c2', user: MOCK_USERS[2], lastMessage: 'I just finished a new painting, would love your thoughts.', timestamp: '1h ago', unreadCount: 0 }
];

export const MOCK_MATCHES: UserProfile[] = MOCK_USERS.map(u => ({ ...u, id: 'match-' + u.id }));

export const MOCK_ROOMS = [
  { id: 'r1', name: 'Late Night Coffee', description: 'For those who never sleep', participants: 124, icon: '☕' },
  { id: 'r2', name: 'Digital Nomads', description: 'Work hard, travel harder', participants: 89, icon: '💻' }
];
