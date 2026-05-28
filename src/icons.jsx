// Minimal stroke-based icon set. 24px viewBox; pass size + color.
const Icon = ({ d, size = 24, stroke = 'currentColor', fill = 'none', sw = 1.8 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke}
    strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    {d}
  </svg>
);

const IconCamera = (p) => <Icon {...p} d={<>
  <path d="M3 8.5A2.5 2.5 0 015.5 6h2L9 4h6l1.5 2h2A2.5 2.5 0 0121 8.5v9A2.5 2.5 0 0118.5 20h-13A2.5 2.5 0 013 17.5v-9z" />
  <circle cx="12" cy="13" r="3.5" />
</>} />;

const IconMic = (p) => <Icon {...p} d={<>
  <rect x="9" y="3" width="6" height="11" rx="3" />
  <path d="M6 12a6 6 0 0012 0M12 18v3M9 21h6" />
</>} />;

const IconSend = (p) => <Icon {...p} d={<>
  <path d="M4 12l16-8-6 18-3-7-7-3z" />
</>} />;

const IconSwap = (p) => <Icon {...p} d={<>
  <path d="M7 7h12l-3-3M17 17H5l3 3" />
</>} />;

const IconClose = (p) => <Icon {...p} d={<><path d="M6 6l12 12M6 18L18 6" /></>} />;

const IconBack = (p) => <Icon {...p} d={<><path d="M15 6l-6 6 6 6" /></>} />;

const IconMore = (p) => <Icon {...p} sw={2.4} d={<>
  <circle cx="5" cy="12" r="0.6" fill="currentColor" />
  <circle cx="12" cy="12" r="0.6" fill="currentColor" />
  <circle cx="19" cy="12" r="0.6" fill="currentColor" />
</>} />;

const IconChevronDown = (p) => <Icon {...p} d={<><path d="M6 9l6 6 6-6" /></>} />;

const IconCopy = (p) => <Icon {...p} d={<>
  <rect x="9" y="9" width="11" height="11" rx="2" />
  <path d="M5 15V6a2 2 0 012-2h9" />
</>} />;

const IconSpeaker = (p) => <Icon {...p} d={<>
  <path d="M11 5L6 9H3v6h3l5 4V5z" />
  <path d="M15 9a4 4 0 010 6M18 6a8 8 0 010 12" />
</>} />;

const IconStar = (p) => <Icon {...p} d={<>
  <path d="M12 4l2.6 5.3 5.9.9-4.3 4.1 1 5.7L12 17.3 6.8 20l1-5.7-4.3-4.1 5.9-.9L12 4z" />
</>} />;

const IconGallery = (p) => <Icon {...p} d={<>
  <rect x="3" y="5" width="18" height="14" rx="2" />
  <circle cx="8.5" cy="10" r="1.4" fill="currentColor" stroke="none" />
  <path d="M21 16l-5-5-7 7" />
</>} />;

const IconDoc = (p) => <Icon {...p} d={<>
  <path d="M7 3h7l4 4v13a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1z" />
  <path d="M14 3v4h4M9 12h6M9 16h6" />
</>} />;

const IconConv = (p) => <Icon {...p} d={<>
  <path d="M4 6h11a2 2 0 012 2v4a2 2 0 01-2 2H8l-4 3V8a2 2 0 012-2z" />
  <path d="M9 14v2a2 2 0 002 2h6l3 2v-7a2 2 0 00-2-2h-1" />
</>} />;

const IconScan = (p) => <Icon {...p} d={<>
  <path d="M4 8V6a2 2 0 012-2h2M16 4h2a2 2 0 012 2v2M20 16v2a2 2 0 01-2 2h-2M8 20H6a2 2 0 01-2-2v-2" />
  <path d="M4 12h16" />
</>} />;

const IconHand = (p) => <Icon {...p} d={<>
  <path d="M9 11V5.5a1.5 1.5 0 013 0V11M12 11V4.5a1.5 1.5 0 013 0V11M15 11V6.5a1.5 1.5 0 013 0V14a6 6 0 01-6 6h-1a5 5 0 01-5-5v-3l-2-2.5a1.5 1.5 0 012.3-2L9 11" />
</>} />;

const IconHistory = (p) => <Icon {...p} d={<>
  <path d="M3 12a9 9 0 109-9 9 9 0 00-6.4 2.7L3 8" />
  <path d="M3 3v5h5M12 7v5l3 2" />
</>} />;

Object.assign(window, {
  IconCamera, IconMic, IconSend, IconSwap, IconClose, IconBack, IconMore,
  IconChevronDown, IconCopy, IconSpeaker, IconStar, IconGallery, IconDoc,
  IconConv, IconScan, IconHand, IconHistory,
});
