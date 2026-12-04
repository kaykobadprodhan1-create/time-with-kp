export type PlatformId =
  | 'spotify'
  | 'youtube'
  | 'youtube-music'
  | 'apple-music'
  | 'amazon-music'
  | 'facebook'
  | 'tiktok'
  | 'soundcloud';

export interface MusicPlatform {
  id: PlatformId;
  name: string;
  description: string;
  ctaLabel: string;
  url: string;
  accentColor: string;
  featured?: boolean;
  category: 'streaming' | 'video' | 'social';
}

export const BRAND_INFO = {
  name: 'TIME WITH KP',
  shortName: 'KP',
  fullName: 'Kaykobad Prodhan',
  creativeCreditsName: 'Kaykobad Prodhan Nipu',
  tagline: 'Feel the Music. Live the Emotion.',
  supportingStatement:
    'Where emotions find their melody and untold stories turn into songs.',
  domain: 'www.timewithkp.com',
  canonicalUrl: 'https://www.timewithkp.com',
  email: 'timewithkp@gmail.com',
  whatsappNumber: '+8801830703553',
  whatsappUrl: 'https://wa.me/8801830703553',
  artworkPath: '/assets/aistudio/IMG-20261012-WA0008_03a44179.jpg',
  bannerPath: '/assets/aistudio/Time_with_KP__Purple_Spotlight_c8fa8ae0.png',
  artistPhotoPath: '/assets/aistudio/915793327_29143753011933691_1555286151144658504_n_0173e278.jpg',
  youtubeChannelUrl: 'https://youtube.com/@timewithkp',
} as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'music-platforms', label: 'Music Platforms' },
  { id: 'vision', label: 'Our Vision' },
  { id: 'contact', label: 'Contact' },
] as const;

export const FOOTER_NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'music-platforms', label: 'Music Platforms' },
  { id: 'vision', label: 'Creative Vision' },
  { id: 'contact', label: 'Contact' },
] as const;

/**
 * Official Music & Social Platforms Configuration.
 * Update URLs here without modifying layout components.
 */
export const FEATURED_PLATFORMS: MusicPlatform[] = [
  {
    id: 'spotify',
    name: 'Spotify',
    description: 'Stream our music on Spotify.',
    ctaLabel: 'LISTEN ON SPOTIFY',
    url: 'https://tinyurl.com/timewithkpspotify',
    accentColor: '#1DB954',
    featured: true,
    category: 'streaming',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    description: 'Watch official music videos and discover new releases.',
    ctaLabel: 'WATCH ON YOUTUBE',
    url: 'https://youtube.com/@timewithkp',
    accentColor: '#FF0033',
    featured: true,
    category: 'video',
  },
];

export const ADDITIONAL_PLATFORMS: MusicPlatform[] = [
  {
    id: 'youtube-music',
    name: 'YouTube Music',
    description: 'Discover and listen to Time with KP on YouTube Music.',
    ctaLabel: 'Listen Now',
    url: 'https://music.youtube.com/@timewithkp',
    accentColor: '#FF0033',
    category: 'streaming',
  },
  {
    id: 'apple-music',
    name: 'Apple Music',
    description: 'Explore our music on Apple Music.',
    ctaLabel: 'Explore Catalog',
    url: 'https://music.apple.com/us/artist/time-with-kp/6821338965',
    accentColor: '#FA243C',
    category: 'streaming',
  },
  {
    id: 'amazon-music',
    name: 'Amazon Music',
    description: 'Stream our music on Amazon Music.',
    ctaLabel: 'Stream Now',
    url: 'https://music.amazon.com/artists/B0HMJNYRCV/time-with-kp',
    accentColor: '#00A8E1',
    category: 'streaming',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    description: 'Follow our latest updates, announcements and music releases.',
    ctaLabel: 'Follow Page',
    url: 'https://www.facebook.com/withkp',
    accentColor: '#1877F2',
    category: 'social',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    description: 'Follow us and discover music moments on TikTok.',
    ctaLabel: 'Follow on TikTok',
    url: 'https://www.tiktok.com/@time.with.kp',
    accentColor: '#25F4EE',
    category: 'social',
  },
  {
    id: 'soundcloud',
    name: 'SoundCloud',
    description: 'Discover our musical creations on SoundCloud.',
    ctaLabel: 'Listen on SoundCloud',
    url: 'https://m.soundcloud.com/time-with-kp',
    accentColor: '#FF5500',
    category: 'streaming',
  },
];

export const FOOTER_SOCIAL_LINKS = [
  { name: 'Facebook', url: 'https://www.facebook.com/withkp' },
  { name: 'YouTube', url: 'https://youtube.com/@timewithkp' },
  { name: 'Spotify', url: 'https://tinyurl.com/timewithkpspotify' },
  { name: 'TikTok', url: 'https://www.tiktok.com/@time.with.kp' },
] as const;
