// Shared building blocks: Bubble, LanguagePill, Composer, CameraSheet, etc.

// ─────────────────────────────────────────────────────────────
// Bubble — original text on top, optional phonetic, translation below.
// ─────────────────────────────────────────────────────────────
function Bubble({ msg, theme, bubble, showPhonetic }) {
  const me = msg.side === 'me';
  const bg = me ? theme.primarySoft : theme.them;
  const fg = theme.onBg;
  // Some themes invert ME bubbles (primary bg, onPrimary text) — Mono, Neon
  const invert = theme.meInvert;
  const meBg = invert ? theme.primary : theme.primarySoft;
  const meFg = invert ? theme.onPrimary : theme.onBg;

  const finalBg = me ? meBg : bg;
  const finalFg = me ? meFg : fg;

  const borderRad = bubble.radius;
  const tailRad = bubble.tailRadius;
  const radius = me
    ? `${borderRad}px ${borderRad}px ${tailRad}px ${borderRad}px`
    : `${borderRad}px ${borderRad}px ${borderRad}px ${tailRad}px`;

  const isJa = msg.srcLang === 'ja';
  const srcFont = isJa ? '"Noto Sans JP", system-ui' : '"Plus Jakarta Sans", system-ui';
  const trFont = isJa ? '"Plus Jakarta Sans", system-ui' : '"Noto Sans JP", system-ui';

  const phon = msg.phon || msg.trPhon;
  const phonForTr = !!msg.trPhon; // phonetic accompanies translation (when we typed EN, the JA translation gets romaji)

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      alignItems: me ? 'flex-end' : 'flex-start',
      maxWidth: '82%', alignSelf: me ? 'flex-end' : 'flex-start',
    }}>
      <div style={{
        background: finalBg,
        color: finalFg,
        borderRadius: radius,
        padding: bubble.pad,
        boxShadow: bubble.shadow,
        border: bubble.border ? `1px solid ${theme.border}` : 'none',
        fontFamily: srcFont,
        fontSize: 16.5,
        lineHeight: 1.4,
        letterSpacing: isJa ? 0.2 : -0.1,
        textWrap: 'pretty',
      }}>
        <div>{msg.src}</div>
        {showPhonetic && phon && !phonForTr && (
          <div style={{
            marginTop: 4,
            fontFamily: '"JetBrains Mono", ui-monospace, monospace',
            fontSize: 11.5,
            opacity: 0.55,
            letterSpacing: 0.2,
            lineHeight: 1.4,
          }}>{phon}</div>
        )}
        <div style={{
          marginTop: 8,
          paddingTop: 8,
          borderTop: `1px solid ${me ? (invert ? 'rgba(0,0,0,0.16)' : 'rgba(31,38,34,0.10)') : theme.border}`,
          fontFamily: trFont,
          fontSize: 13.5,
          lineHeight: 1.45,
          opacity: 0.78,
        }}>
          {msg.tr}
          {showPhonetic && msg.trPhon && (
            <div style={{
              marginTop: 3,
              fontFamily: '"JetBrains Mono", ui-monospace, monospace',
              fontSize: 11,
              opacity: 0.72,
              letterSpacing: 0.2,
            }}>{msg.trPhon}</div>
          )}
        </div>
      </div>
      <div style={{
        fontFamily: '"JetBrains Mono", ui-monospace, monospace',
        fontSize: 10, color: theme.muted, marginTop: 4,
        padding: '0 6px',
        letterSpacing: 0.5, textTransform: 'uppercase',
      }}>
        {msg.time}{me && ' · sent'}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// LanguagePill — pair selector e.g. "EN ⇄ JA"
// ─────────────────────────────────────────────────────────────
function LanguagePill({ theme, from = 'English', to = '日本語', compact = false }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      padding: compact ? '6px 10px' : '8px 14px',
      borderRadius: 100,
      background: theme.surface,
      border: `1px solid ${theme.border}`,
      color: theme.onBg,
      fontFamily: '"Plus Jakarta Sans", system-ui',
      fontSize: compact ? 12 : 13.5,
      fontWeight: 600,
      letterSpacing: -0.1,
    }}>
      <span>{from}</span>
      <div style={{
        width: 22, height: 22, borderRadius: 100,
        background: theme.surfaceAlt,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: theme.muted,
      }}>
        <IconSwap size={13} sw={2.2} />
      </div>
      <span style={{ fontFamily: '"Noto Sans JP", system-ui' }}>{to}</span>
      <IconChevronDown size={14} sw={2.2} stroke={theme.muted} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Composer — textbox with camera icon ON THE RIGHT INSIDE, plus mic/send
// ─────────────────────────────────────────────────────────────
function Composer({ theme, value, onChange, onSend, onCamera, focused, onFocus, big = false }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-end', gap: 8,
    }}>
      {/* Textbox group */}
      <div style={{
        flex: 1,
        background: theme.surface,
        border: `1px solid ${focused ? theme.primary : theme.border}`,
        borderRadius: 26,
        padding: big ? '14px 14px 14px 18px' : '10px 8px 10px 16px',
        display: 'flex', alignItems: 'center', gap: 6,
        transition: 'border-color .15s',
      }}>
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={onFocus}
          placeholder="Type to translate…"
          style={{
            flex: 1, border: 'none', outline: 'none', background: 'transparent',
            color: theme.onBg,
            fontFamily: '"Plus Jakarta Sans", system-ui',
            fontSize: big ? 16 : 15,
            letterSpacing: -0.2,
            padding: 0,
          }}
        />
        {/* Camera icon inside textbox, on the RIGHT — per spec */}
        <button onClick={onCamera} aria-label="Camera input"
          style={{
            width: big ? 38 : 34, height: big ? 38 : 34, borderRadius: 100,
            background: 'transparent', border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: theme.muted,
          }}>
          <IconCamera size={big ? 22 : 20} />
        </button>
      </div>
      {/* Translate / send FAB — disabled when empty */}
      <button onClick={value.trim() ? onSend : null} aria-label="Translate"
        disabled={!value.trim()}
        style={{
          width: big ? 56 : 48, height: big ? 56 : 48, borderRadius: 100,
          background: value.trim() ? theme.primary : theme.surfaceAlt,
          color: value.trim() ? theme.onPrimary : theme.muted,
          border: 'none', cursor: value.trim() ? 'pointer' : 'default', flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: value.trim() ? '0 6px 14px -6px rgba(0,0,0,0.25)' : 'none',
          transition: 'background .15s, color .15s',
        }}>
        <IconSend size={big ? 22 : 20} sw={2} />
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// CameraSheet — bottom sheet shown when camera icon tapped
// ─────────────────────────────────────────────────────────────
function CameraSheet({ theme, open, onClose }) {
  if (!open) return null;
  const opts = [
    { icon: <IconCamera size={22} />, label: 'Live camera', sub: 'Translate as you point', hint: 'AR' },
    { icon: <IconScan size={22} />, label: 'Scan document', sub: 'Menu, sign, letter', hint: 'OCR' },
    { icon: <IconGallery size={22} />, label: 'From photos', sub: 'Pick an existing image', hint: '' },
  ];
  return (
    <>
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0, background: 'rgba(10,10,10,0.35)',
        zIndex: 20, animation: 'fadeIn .15s ease',
      }} />
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        background: theme.bg,
        borderTopLeftRadius: 28, borderTopRightRadius: 28,
        padding: '12px 16px 24px',
        zIndex: 21,
        animation: 'slideUp .22s cubic-bezier(.2,.8,.2,1)',
      }}>
        <div style={{
          width: 36, height: 4, borderRadius: 4, background: theme.muted, opacity: 0.4,
          margin: '4px auto 14px',
        }} />
        <div style={{
          fontFamily: '"Plus Jakarta Sans", system-ui',
          fontSize: 18, fontWeight: 600, color: theme.onBg, letterSpacing: -0.3,
          padding: '4px 4px 14px',
        }}>Camera input</div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {opts.map((o, i) => (
            <button key={i} onClick={onClose} style={{
              background: theme.surface, border: `1px solid ${theme.border}`,
              borderRadius: 18, padding: '14px 16px',
              display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer',
              textAlign: 'left', color: theme.onBg,
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 14,
                background: theme.surfaceAlt, color: theme.primary,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>{o.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontFamily: '"Plus Jakarta Sans", system-ui',
                  fontSize: 15.5, fontWeight: 600, color: theme.onBg, letterSpacing: -0.2,
                }}>{o.label}</div>
                <div style={{
                  fontFamily: '"Plus Jakarta Sans", system-ui',
                  fontSize: 12.5, color: theme.muted, marginTop: 2,
                }}>{o.sub}</div>
              </div>
              {o.hint && (
                <div style={{
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: 10, color: theme.accent,
                  background: theme.surfaceAlt,
                  padding: '3px 7px', borderRadius: 6,
                  letterSpacing: 0.4,
                }}>{o.hint}</div>
              )}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// StatusBar (custom, sized for our 360-wide frame — replaces android-frame one)
// ─────────────────────────────────────────────────────────────
function StatusBar({ theme, dark }) {
  const c = dark ? '#fff' : theme.onBg;
  return (
    <div style={{
      height: 28, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 18px', position: 'relative',
      fontFamily: '"Plus Jakarta Sans", system-ui',
    }}>
      <span style={{ fontSize: 13, fontWeight: 600, color: c, letterSpacing: -0.1 }}>9:30</span>
      <div style={{
        position: 'absolute', left: '50%', top: 6, transform: 'translateX(-50%)',
        width: 18, height: 18, borderRadius: 100, background: '#1a1a1a',
      }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: c }}>
        {/* signal */}
        <svg width="14" height="10" viewBox="0 0 14 10"><path d="M1 9h2V7H1zM5 9h2V5H5zM9 9h2V3H9zM13 9V1h-2v8" fill="currentColor"/></svg>
        {/* wifi */}
        <svg width="14" height="10" viewBox="0 0 14 10"><path d="M7 9.5l-2-2a2.8 2.8 0 014 0l-2 2zM7 5.5l-4-4a8 8 0 0111.3 0l-4 4a3.5 3.5 0 00-3.3 0z" fill="currentColor"/></svg>
        {/* battery */}
        <svg width="20" height="10" viewBox="0 0 20 10"><rect x="0.5" y="0.5" width="17" height="9" rx="2" stroke="currentColor" fill="none"/><rect x="18.5" y="3" width="1.5" height="4" rx="0.6" fill="currentColor"/><rect x="2" y="2" width="14" height="6" rx="1" fill="currentColor"/></svg>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// NavBar (gesture pill)
// ─────────────────────────────────────────────────────────────
function NavBar({ theme, dark }) {
  return (
    <div style={{ height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{
        width: 110, height: 4, borderRadius: 4,
        background: dark ? '#fff' : theme.onBg, opacity: 0.55,
      }} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// PhoneFrame — custom Android bezel sized for our 360x780 art
// ─────────────────────────────────────────────────────────────
function PhoneFrame({ theme, children, width = 360, height = 780 }) {
  return (
    <div style={{
      width, height, borderRadius: 36, overflow: 'hidden', position: 'relative',
      background: theme.bg,
      border: `7px solid ${theme.statusDark ? '#0a0a0a' : 'rgba(20,20,20,0.85)'}`,
      boxShadow: '0 30px 60px -20px rgba(20,20,20,0.35), 0 0 0 1px rgba(255,255,255,0.04) inset',
      display: 'flex', flexDirection: 'column',
    }}>
      <StatusBar theme={theme} dark={theme.statusDark} />
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        {children}
      </div>
      <NavBar theme={theme} dark={theme.statusDark} />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// ScreenHeader — shared back/title/sub/right header for all screens
// ─────────────────────────────────────────────────────────────
function ScreenHeader({ theme, title, sub, right }) {
  return (
    <div style={{
      padding: '6px 14px 8px',
      display: 'flex', alignItems: 'center', gap: 10,
    }}>
      <button style={{
        width: 36, height: 36, borderRadius: 100, background: 'transparent',
        border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: theme.onBg, cursor: 'pointer',
      }}>
        <IconBack size={22} />
      </button>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: '"Plus Jakarta Sans", system-ui',
          fontSize: 15.5, fontWeight: 700, color: theme.onBg, letterSpacing: -0.3,
          lineHeight: 1.2,
        }}>{title}</div>
        {sub && (
          <div style={{
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: 10.5, color: theme.muted, letterSpacing: 0.4,
            textTransform: 'uppercase', marginTop: 2,
          }}>{sub}</div>
        )}
      </div>
      {right || (
        <button style={{
          width: 36, height: 36, borderRadius: 100, background: 'transparent',
          border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: theme.onBg, cursor: 'pointer',
        }}>
          <IconMore size={22} />
        </button>
      )}
    </div>
  );
}

Object.assign(window, {
  Bubble, LanguagePill, Composer, CameraSheet, PhoneFrame, ScreenHeader,
});
