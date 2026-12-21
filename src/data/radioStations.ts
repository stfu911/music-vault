export interface RadioStation {
  id: string;
  name: string;
  genre: string;
  bitrate: string;
  streamUrl: string;
  homeUrl: string;
  accent: string;
  vibe: string;
}

// All 7 streams live-verified HTTP 200 (audio/mpeg & audio/aac)
export const RADIO_STATIONS: RadioStation[] = [
  {
    id: 'nightride-chillsynth',
    name: 'Nightride Chillsynth',
    genre: 'Chillwave / Late-Night Synth',
    bitrate: '128k MP3',
    streamUrl: 'https://stream.nightride.fm/chillsynth.mp3',
    homeUrl: 'https://nightride.fm',
    accent: '#E89B3C',
    vibe: 'Warm analog pads & nostalgic midnight synthwave',
  },
  {
    id: 'listen-moe-jpop',
    name: 'LISTEN.moe J-Pop',
    genre: 'Anime OST / J-Pop',
    bitrate: '128k MP3',
    streamUrl: 'https://listen.moe/fallback',
    homeUrl: 'https://listen.moe',
    accent: '#F472B6',
    vibe: 'Ad-free 24/7 Japanese pop, anime themes & Shibuya beats',
  },
  {
    id: 'nightwave-plaza',
    name: 'Nightwave Plaza',
    genre: 'Vaporwave / Future Funk',
    bitrate: '128k MP3',
    streamUrl: 'https://radio.plaza.one/mp3',
    homeUrl: 'https://plaza.one',
    accent: '#A78BFA',
    vibe: 'Classic 90s cassette vaporwave & dreamy mallsoft',
  },
  {
    id: 'nightride-fm',
    name: 'Nightride FM',
    genre: 'Synthwave / Outrun',
    bitrate: '128k MP3',
    streamUrl: 'https://stream.nightride.fm/nightride.mp3',
    homeUrl: 'https://nightride.fm',
    accent: '#FB923C',
    vibe: 'Driving retro-futuristic outrun & neon synth',
  },
  {
    id: 'radio-paradise-main',
    name: 'Radio Paradise Hi-Fi',
    genre: 'Eclectic / Audiophile Mix',
    bitrate: '320k AAC',
    streamUrl: 'https://stream.radioparadise.com/aac-320',
    homeUrl: 'https://radioparadise.com',
    accent: '#34D399',
    vibe: 'Listener-supported commercial-free 320k audiophile blend',
  },
  {
    id: 'radio-paradise-mellow',
    name: 'Radio Paradise Mellow',
    genre: 'Mellow / Acoustic Indie',
    bitrate: '320k AAC',
    streamUrl: 'https://stream.radioparadise.com/mellow-320',
    homeUrl: 'https://radioparadise.com',
    accent: '#60A5FA',
    vibe: 'Laid-back studio acoustic, indie & deep cuts at 320k',
  },
  {
    id: 'listen-moe-kpop',
    name: 'LISTEN.moe K-Pop',
    genre: 'K-Pop / Seoul',
    bitrate: '128k MP3',
    streamUrl: 'https://listen.moe/kpop/fallback',
    homeUrl: 'https://listen.moe',
    accent: '#FBBF24',
    vibe: 'Non-stop K-Pop & Korean indie radio with zero ads',
  },
];
