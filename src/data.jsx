// Sample conversation data (English ↔ Japanese) + theme + bubble style configs.

const CONVO = [
  {
    id: 'm1', side: 'them',
    src: 'こんにちは、お元気ですか？',
    srcLang: 'ja',
    phon: 'Konnichiwa, ogenki desu ka?',
    tr: 'Hello, how are you?',
    time: '9:31',
  },
  {
    id: 'm2', side: 'me',
    src: "I'm great — thanks for asking!",
    srcLang: 'en',
    phon: null,
    tr: '元気です、聞いてくれてありがとう！',
    trPhon: 'Genki desu, kiite kurete arigatou!',
    time: '9:31',
  },
  {
    id: 'm3', side: 'them',
    src: '京都の旅行はどうでしたか？',
    srcLang: 'ja',
    phon: 'Kyōto no ryokō wa dō deshita ka?',
    tr: 'How was your trip to Kyoto?',
    time: '9:32',
  },
  {
    id: 'm4', side: 'me',
    src: 'It was incredible. The temples at dawn were unreal.',
    srcLang: 'en',
    phon: null,
    tr: '素晴らしかったです。夜明けのお寺は信じられないほどでした。',
    trPhon: 'Subarashikatta desu. Yoake no otera wa shinjirarenai hodo deshita.',
    time: '9:33',
  },
];

// Five curated color themes.
const THEMES = {
  sage: {
    name: 'Sage',
    bg: '#f4efe6',
    surface: '#ffffff',
    surfaceAlt: '#ebe4d6',
    onBg: '#1f2622',
    muted: '#6b7872',
    border: 'rgba(31,38,34,0.08)',
    primary: '#3f6f5f',           // deep sage
    onPrimary: '#f5f1ea',
    primarySoft: '#cfdcd3',       // me bubble
    them: '#ffffff',              // their bubble bg
    accent: '#c0633a',             // soft terracotta
    statusDark: false,
  },
  plum: {
    name: 'Plum',
    bg: '#1a1320',
    surface: '#251b2e',
    surfaceAlt: '#2f2339',
    onBg: '#f3eaf6',
    muted: '#a193ad',
    border: 'rgba(243,234,246,0.08)',
    primary: '#b4a4ff',
    onPrimary: '#1a1320',
    primarySoft: '#3b2c4a',
    them: '#251b2e',
    accent: '#ffb37a',
    statusDark: true,
  },
  mono: {
    name: 'Mono',
    bg: '#fafaf7',
    surface: '#ffffff',
    surfaceAlt: '#efece5',
    onBg: '#0a0a0a',
    muted: '#737373',
    border: 'rgba(10,10,10,0.10)',
    primary: '#0a0a0a',
    onPrimary: '#fff7ed',
    primarySoft: '#0a0a0a',
    them: '#ffffff',
    accent: '#ff6b3d',
    statusDark: false,
    meInvert: true,                 // me bubble uses primary/onPrimary (inverted)
  },
  // ── PLAYFUL ─────────────────────────────────────────────
  bubble: {
    name: 'Bubble',
    bg: '#fff2f7',                  // lavender blush
    surface: '#ffffff',
    surfaceAlt: '#ffe0ec',          // cotton candy
    onBg: '#4a1f2e',                // deep berry
    muted: '#b58aa0',
    border: 'rgba(74,31,46,0.08)',
    primary: '#ff5fa8',             // hot pink
    onPrimary: '#ffffff',
    primarySoft: '#ffd1e3',
    them: '#ffffff',
    accent: '#3ed8a8',              // mint candy
    statusDark: false,
  },
  // ── FASHIONABLE / EDITORIAL ─────────────────────────────
  neon: {
    name: 'Neon',
    bg: '#0e0e12',                  // near-black
    surface: '#18181f',
    surfaceAlt: '#22222b',
    onBg: '#f4f4f6',
    muted: '#8a8a99',
    border: 'rgba(244,244,246,0.08)',
    primary: '#d9ff3a',             // electric lime
    onPrimary: '#0e0e12',
    primarySoft: '#d9ff3a',         // me bubble = full lime (with meInvert)
    them: '#18181f',
    accent: '#ff3da8',              // hot magenta
    statusDark: true,
    meInvert: true,                 // me bubble uses primary/onPrimary
  },
};

const BUBBLE_STYLES = {
  round: {
    name: 'Round',
    radius: 22,
    tailRadius: 6,
    pad: '12px 16px',
    shadow: '0 1px 0 rgba(0,0,0,0.04)',
  },
  square: {
    name: 'Square',
    radius: 6,
    tailRadius: 6,
    pad: '12px 14px',
    shadow: 'none',
    border: true,
  },
  sticker: {
    name: 'Sticker',
    radius: 18,
    tailRadius: 18,
    pad: '14px 16px',
    shadow: '0 8px 18px -10px rgba(0,0,0,0.18), 0 2px 6px -2px rgba(0,0,0,0.08)',
  },
};

Object.assign(window, { CONVO, THEMES, BUBBLE_STYLES });
