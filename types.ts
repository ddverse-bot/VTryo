
export interface User {
  id: string;
  email: string;
  name: string;
}

export interface UserProfile {
  height: string;
  weight: string;
  chest?: string;
  waist?: string;
  hips?: string;
  photoUrl?: string;
}

export interface Garment {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  imageUrl: string;
  sizes: string[];
}

export interface TryOnResult {
  recommendedSize: string;
  confidence: number;
  visualizedImageUrl: string;
  reasoning: string;
}

export interface TryOnHistoryItem {
  id: string;
  date: string;
  result: TryOnResult;
  outfit: Garment[];
}

export enum Step {
  HOME = 'home',
  LOGIN = 'login',
  SIGNUP = 'signup',
  ABOUT = 'about',
  PROFILE = 'profile',
  CATALOG = 'catalog',
  TRY_ON = 'try-on',
  RESULT = 'result'
}
