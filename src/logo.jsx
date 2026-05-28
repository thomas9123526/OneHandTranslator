// Logo system for "Aida" — 間 / あいだ (the space between languages).
// Mark = chat bubble (SMS metaphor) with overlapping "A" and "あ" glyphs.

// ──────────────────────────────────────────────────────────
// LogoMark — the icon-only mark. Size + color customizable.
// ──────────────────────────────────────────────────────────
function LogoMark({ size = 64, bg = '#3f6f5f', fg = '#f5f1ea', accent = '#c0633a' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" style={{ display: 'block' }}>
      {/* Bubble shape — squircle w/ tail at bottom-left */}
      <path
        d="M16 4 H48 C56.84 4 60 7.16 60 16 V40 C60 48.84 56.84 52 48 52 H22 L10 60 L14 50.5 C7.6 49.2 4 45.6 4 40 V16 C4 7.16 7.16 4 16 4 Z"
        fill={bg}
      />
      {/* "A" — source language, set back */}
      <text x="20" y="40" fontFamily='"Plus Jakarta Sans", system-ui'
        fontSize="30" fontWeight="700" fill={fg} opacity="0.92"
        letterSpacing="-1" textAnchor="middle"
        transform="rotate(-6 20 40)">A</text>
      {/* "あ" — translated language, foreground */}
      <text x="42" y="42" fontFamily='"Noto Sans JP", system-ui'
        fontSize="26" fontWeight="700" fill={accent}
        textAnchor="middle"
        transform="rotate(4 42 42)">あ</text>
      {/* tiny translation dot at tail tip */}
      <circle cx="13" cy="56" r="1.6" fill={accent} />
    </svg>
  );
}

// ──────────────────────────────────────────────────────────
// LogoLockup — mark + wordmark "Aida"
// ──────────────────────────────────────────────────────────
function LogoLockup({ size = 56, color = '#1f2622', bg = '#3f6f5f', fg = '#f5f1ea', accent = '#c0633a' }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
      <LogoMark size={size} bg={bg} fg={fg} accent={accent} />
      <div>
        <div style={{
          fontFamily: '"Plus Jakarta Sans", system-ui',
          fontSize: size * 0.55, fontWeight: 700, color,
          letterSpacing: -1.2, lineHeight: 1, marginBottom: 4,
        }}>Aida</div>
        <div style={{
          fontFamily: '"Noto Sans JP", system-ui',
          fontSize: size * 0.17, fontWeight: 500, color, opacity: 0.5,
          letterSpacing: 1.5, lineHeight: 1,
        }}>あいだ · translator</div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// AppIconAdaptive — Android adaptive icon (rounded squircle tile)
// ──────────────────────────────────────────────────────────
function AppIconAdaptive({ size = 96, bg = '#3f6f5f', fg = '#f5f1ea', accent = '#c0633a' }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.24,
      background: bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: '0 8px 20px -8px rgba(0,0,0,0.25)',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Soft radial glow */}
      <div style={{
        position: 'absolute', top: '-30%', left: '-30%',
        width: '120%', height: '120%',
        background: `radial-gradient(circle at 30% 30%, ${accent}22, transparent 55%)`,
      }} />
      <svg width={size * 0.7} height={size * 0.7} viewBox="0 0 64 64"
        style={{ position: 'relative' }}>
        <text x="20" y="46" fontFamily='"Plus Jakarta Sans", system-ui'
          fontSize="44" fontWeight="700" fill={fg} opacity="0.95"
          letterSpacing="-2" textAnchor="middle"
          transform="rotate(-6 20 46)">A</text>
        <text x="44" y="48" fontFamily='"Noto Sans JP", system-ui'
          fontSize="38" fontWeight="700" fill={accent}
          textAnchor="middle"
          transform="rotate(4 44 48)">あ</text>
      </svg>
    </div>
  );
}

Object.assign(window, { LogoMark, LogoLockup, AppIconAdaptive });
