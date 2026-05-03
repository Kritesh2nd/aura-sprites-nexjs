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
  flavorProfile: {
    nose: string;
    palate: string;
    finish: string;
  };
  whatMakesItDifferent: string;
  awards: string[];
  servingSuggestion: string;
  pairsWith: string[];
  visualEmoji: string;
  badge: string;
}

export interface Director {
  id: number;
  name: string;
  title: string;
  since: string;
  image: null | string;
  initials: string;
  bio: string;
  quote: string;
  expertise: string[];
  linkedin: string;
}
