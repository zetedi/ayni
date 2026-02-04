export enum Language {
  EN = 'EN',
  ES = 'ES',
  QU = 'QU'
}

export interface ValueItem {
  icon: string;
  key: string; // Key for translation lookup
  color?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  date: string;
  image: string;
}

export interface Event {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  images: string[];
  published: boolean;
  order: number;
  createdBy: string;
  createdAt: any; // Firestore Timestamp
  updatedAt: any; // Firestore Timestamp
  date?: string;
  location?: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
  provider: 'google' | 'facebook' | 'apple';
  isAdmin: boolean;
  memberSince: string;
  favoritePlant?: string;
  volunteerHours?: number;
  createdAt: any; // Firestore Timestamp
  lastLogin: any; // Firestore Timestamp
}