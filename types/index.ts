export interface Brand {
  id?: string;
  name: string;
  tagline: string;
  subTagline: string;
  founded: string;
  origin: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  instagram: string;
  facebook: string;
}

export interface FlavorProfile {
  nose: string;
  palate: string;
  finish: string;
}

export interface Spirit {
  id: string;
  name: string;
  shortName: string;
  slug: string;
  tagline: string;
  story: string;
  origin: string;
  abv: number;
  color: string;
  accentColor: string;
  bottleGradient: string;
  glowColor: string;
  tastingNotes: string[];
  flavorProfile: FlavorProfile;
  whatMakesItDifferent: string;
  awards: string[];
  servingSuggestion: string;
  pairsWith: string[];
  visualEmoji: string;
  badge: string;
  visible: boolean;
}

export interface Director {
  id: number;
  name: string;
  title: string;
  since: string;
  image: string | null;
  initials: string;
  bio: string;
  quote: string;
  expertise: string[];
  linkedin: string;
  visible: boolean;
}

export interface Contact {
  id: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  read: boolean;
  starred: boolean;
}

export interface AdminProfile {
  name: string;
  title: string;
  email: string;
  phone: string;
  avatar: string | null;
  initials: string;
  role: string;
  lastLogin: string;
  timezone: string;
}

// ===========================================================================================
// For API

// Auth API
export interface LoginDto {
  email: string;
  password: string;
}

export interface LoginResponseDto {
  accessToken: string;
  user: AdminProfile;
}

// Auth API
