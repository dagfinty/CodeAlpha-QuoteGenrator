
export interface Quote {
  text: string;
  author: string;
  year: string;
  context: string;
  niche: string;
}

export type Niche = 'Inspirational' | 'Stoic' | 'Philosophical' | 'Funny' | 'Modern';

export const NICHES: Niche[] = ['Inspirational', 'Stoic', 'Philosophical', 'Funny', 'Modern'];
