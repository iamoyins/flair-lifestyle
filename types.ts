export interface Song {
  id: number;
  title: string;
  artist: string;
  cover: string;
  duration: string;
}

export interface FashionItem {
  id: number;
  name: string;
  price: string;
  image: string;
  category: string;
}

export interface Article {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  category: 'Music' | 'Fashion' | 'Lifestyle';
}

export interface VibeResponse {
  playlistName: string;
  songs: string[];
  outfitDescription: string;
  vibeQuote: string;
}
