// Three variants of the one-hand SMS-style translator screen.
// Each takes { theme, bubble, showPhonetic } and is rendered inside a PhoneFrame.

// ─────────────────────────────────────────────────────────────
// Shared header — sits at top of every variant
// (defined in components.jsx and attached to window)
// ─────────────────────────────────────────────────────────────

// ============================================================
// VARIANT A — DRIFT
// Apple-Reachability metaphor: the chat is anchored to the BOTTOM half.
// Top half is a soft, empty "drift zone" with a pull-tab to drop content down.
// Composer sits in a comfortable thumb arc.
// ============================================================
function VariantDrift({ theme, bubble, showPhonetic, state }) {
  const { input, setInput, cameraOpen, openCamera, closeCamera, send } = state;

  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      background: theme.bg, color: theme.onBg,
      fontFamily: '"Plus Jakarta Sans", system-ui',
    }}>
      <ScreenHeader theme={theme} title="Translator" sub="One-hand · Right" />

      {/* DRIFT ZONE — top space, empty, with a pull-down handle */}
      <div style={{
        flex: '0 0 40%',
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        justifyContent: 'flex-end',
        padding: '0 16px 12px',
        position: 'relative',
      }}>
        {/* abstract reachability cue */}
        <div style={{
          position: 'absolute', top: 16, left: 16, right: 16,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          opacity: 0.5,
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
            color: theme.muted, letterSpacing: 0.6, textTransform: 'uppercase',
          }}>
            <IconHand size={14} sw={2} />
            Reach mode on
          </div>
          <div style={{
            fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
            color: theme.muted, letterSpacing: 0.6,
          }}>SWIPE ↓ TO PULL</div>
        </div>

        <LanguagePill theme={theme} />
        <div style={{
          width: 48, height: 5, borderRadius: 4,
          background: theme.onBg, opacity: 0.18, marginTop: 14,
        }} />
      </div>

      {/* CONVERSATION — bottom 60%, scrolls within */}
      <div style={{
        flex: 1, minHeight: 0, overflow: 'hidden',
        background: theme.surfaceAlt,
        borderTopLeftRadius: 28, borderTopRightRadius: 28,
        display: 'flex', flexDirection: 'column',
        boxShadow: '0 -20px 40px -20px rgba(0,0,0,0.08)',
      }}>
        <div style={{
          flex: 1, overflow: 'auto', padding: '18px 14px 12px',
          display: 'flex', flexDirection: 'column', gap: 14,
        }}>
          <div style={{
            alignSelf: 'center', padding: '4px 10px', borderRadius: 100,
            background: theme.surface, border: `1px solid ${theme.border}`,
            fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
            color: theme.muted, letterSpacing: 0.6, textTransform: 'uppercase',
          }}>Today · 9:31</div>
          {CONVO.map((m) => (
            <Bubble key={m.id} msg={m} theme={theme} bubble={bubble} showPhonetic={showPhonetic} />
          ))}
        </div>

        {/* Composer */}
        <div style={{
          padding: '8px 12px 14px',
          background: theme.surfaceAlt,
        }}>
          <Composer theme={theme} value={input} onChange={setInput}
            onSend={send} onCamera={openCamera} focused={false} />
        </div>
      </div>

      <CameraSheet theme={theme} open={cameraOpen} onClose={closeCamera} />
    </div>
  );
}

// ============================================================
// VARIANT B — ARC
// Conversation fills the screen. A semicircular thumb-arc at bottom-right
// holds the camera, mic, send, and language toggle within easy reach.
// Composer is compact and right-anchored.
// ============================================================
function VariantArc({ theme, bubble, showPhonetic, state }) {
  const { input, setInput, cameraOpen, openCamera, closeCamera, send } = state;
  const [focused, setFocused] = React.useState(false);

  // arc spokes (positions around 240px radius arc, anchored bottom-right)
  const ArcButton = ({ icon, angle, label, primary, onClick }) => {
    const R = 96;
    const rad = (angle * Math.PI) / 180;
    const x = Math.cos(rad) * R;
    const y = Math.sin(rad) * R;
    return (
      <button onClick={onClick} aria-label={label} style={{
        position: 'absolute', right: -x + 16, bottom: -y + 16,
        width: primary ? 58 : 46, height: primary ? 58 : 46, borderRadius: 100,
        background: primary ? theme.primary : theme.surface,
        color: primary ? theme.onPrimary : theme.onBg,
        border: primary ? 'none' : `1px solid ${theme.border}`,
        boxShadow: primary
          ? '0 10px 24px -8px rgba(0,0,0,0.30)'
          : '0 4px 10px -4px rgba(0,0,0,0.12)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        cursor: 'pointer',
        transform: 'translate(50%, 50%)',
      }}>{icon}</button>
    );
  };

  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      background: theme.bg, color: theme.onBg,
      fontFamily: '"Plus Jakarta Sans", system-ui',
      position: 'relative',
    }}>
      <ScreenHeader
        theme={theme} title="Translator" sub="Arc · Right hand"
        right={
          <button style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '6px 10px', borderRadius: 100,
            background: theme.surfaceAlt, border: 'none',
            color: theme.onBg, cursor: 'pointer',
            fontFamily: '"Plus Jakarta Sans", system-ui',
            fontSize: 12, fontWeight: 600,
          }}>
            <IconHistory size={14} sw={2} />
            History
          </button>
        }
      />

      <div style={{ padding: '0 14px 6px' }}>
        <LanguagePill theme={theme} />
      </div>

      {/* Conversation — full height */}
      <div style={{
        flex: 1, minHeight: 0, overflow: 'auto', padding: '12px 14px 220px',
        display: 'flex', flexDirection: 'column', gap: 14,
      }}>
        {CONVO.map((m) => (
          <Bubble key={m.id} msg={m} theme={theme} bubble={bubble} showPhonetic={showPhonetic} />
        ))}
      </div>

      {/* Compact composer at bottom-left (away from thumb arc) */}
      <div style={{
        position: 'absolute', left: 12, right: 90, bottom: 14,
        background: theme.surface,
        border: `1px solid ${focused ? theme.primary : theme.border}`,
        borderRadius: 22, padding: '8px 6px 8px 14px',
        display: 'flex', alignItems: 'center', gap: 4,
      }}>
        <input
          value={input}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type to translate…"
          style={{
            flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent',
            color: theme.onBg, fontFamily: '"Plus Jakarta Sans", system-ui', fontSize: 14,
            padding: 0,
          }}
        />
        <button onClick={openCamera} aria-label="Camera"
          style={{
            width: 32, height: 32, borderRadius: 100, background: 'transparent',
            border: 'none', cursor: 'pointer', color: theme.muted,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
          <IconCamera size={18} />
        </button>
      </div>

      {/* THUMB ARC — anchored bottom-right */}
      <div style={{
        position: 'absolute', right: 0, bottom: 0,
        width: 200, height: 200, pointerEvents: 'none',
      }}>
        {/* arc guide ring */}
        <svg width="200" height="200" style={{ position: 'absolute', inset: 0 }}>
          <path d="M 200 60 A 140 140 0 0 1 60 200" fill="none"
            stroke={theme.onBg} strokeOpacity="0.06" strokeWidth="1" strokeDasharray="3 4" />
        </svg>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'auto' }}>
          <ArcButton icon={<IconSend size={22} sw={2} />} angle={50}  primary onClick={send} label="Send" />
          <ArcButton icon={<IconConv size={20} sw={1.8} />} angle={90} label="Conversation" />
          <ArcButton icon={<IconStar size={20} sw={2} />}   angle={130} label="Saved" />
        </div>
        {/* center dot label */}
        <div style={{
          position: 'absolute', right: 16, bottom: 16,
          width: 26, height: 26, borderRadius: 100,
          background: theme.surfaceAlt,
          fontFamily: '"JetBrains Mono", monospace', fontSize: 9,
          color: theme.muted, letterSpacing: 0.5,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transform: 'translate(50%, 50%)',
        }}>↻</div>
      </div>

      <CameraSheet theme={theme} open={cameraOpen} onClose={closeCamera} />
    </div>
  );
}

// ============================================================
// VARIANT C — STACK
// SMS-classic chat takes the top; a tall composer "card" occupies bottom ~45%
// with big tap targets, quick chips, mic/camera/send all thumb-reachable.
// Closest to a literal SMS+translator hybrid.
// ============================================================
function VariantStack({ theme, bubble, showPhonetic, state }) {
  const { input, setInput, cameraOpen, openCamera, closeCamera, send } = state;
  const [focused, setFocused] = React.useState(false);

  const quickChips = ['Hello', 'Thanks!', "Where's the…", 'Check, please'];

  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      background: theme.bg, color: theme.onBg,
      fontFamily: '"Plus Jakarta Sans", system-ui',
    }}>
      <ScreenHeader theme={theme} title="日本語 · Japanese" sub="Tap to swap languages" />

      {/* Conversation — top */}
      <div style={{
        flex: 1, minHeight: 0, overflow: 'auto', padding: '4px 14px 18px',
        display: 'flex', flexDirection: 'column', gap: 12,
      }}>
        <div style={{
          alignSelf: 'center', padding: '4px 10px', borderRadius: 100,
          background: theme.surface, border: `1px solid ${theme.border}`,
          fontFamily: '"JetBrains Mono", monospace', fontSize: 10,
          color: theme.muted, letterSpacing: 0.6, textTransform: 'uppercase',
        }}>Today</div>
        {CONVO.map((m) => (
          <Bubble key={m.id} msg={m} theme={theme} bubble={bubble} showPhonetic={showPhonetic} />
        ))}
      </div>

      {/* Composer card — bottom thumb zone */}
      <div style={{
        background: theme.surface,
        borderTopLeftRadius: 26, borderTopRightRadius: 26,
        border: `1px solid ${theme.border}`,
        borderBottom: 'none',
        padding: '10px 14px 14px',
        boxShadow: '0 -10px 30px -16px rgba(0,0,0,0.10)',
      }}>
        {/* drag handle */}
        <div style={{
          width: 36, height: 4, borderRadius: 4,
          background: theme.onBg, opacity: 0.18,
          margin: '0 auto 10px',
        }} />

        {/* Quick chips row */}
        <div style={{
          display: 'flex', gap: 6, overflowX: 'auto',
          marginBottom: 10, padding: '2px 2px',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            padding: '6px 10px', borderRadius: 100,
            background: theme.primary, color: theme.onPrimary,
            fontSize: 12, fontWeight: 600, letterSpacing: -0.1, flexShrink: 0,
          }}>
            <IconStar size={12} sw={2.2} /> Saved
          </div>
          {quickChips.map((c) => (
            <div key={c} style={{
              padding: '6px 10px', borderRadius: 100,
              background: theme.surfaceAlt, color: theme.onBg,
              fontSize: 12, fontWeight: 500, letterSpacing: -0.1, flexShrink: 0,
              whiteSpace: 'nowrap',
            }}>{c}</div>
          ))}
        </div>

        {/* Composer */}
        <Composer theme={theme} value={input} onChange={setInput}
          onSend={send} onCamera={openCamera}
          focused={focused} onFocus={() => setFocused(true)} big />

        {/* Mode row beneath */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          marginTop: 10,
        }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <ModeChip theme={theme} icon={<IconConv size={14} sw={2} />} label="Conversation" />
            <ModeChip theme={theme} icon={<IconScan size={14} sw={2} />} label="Scan" />
          </div>
          <LanguagePill theme={theme} compact />
        </div>
      </div>

      <CameraSheet theme={theme} open={cameraOpen} onClose={closeCamera} />
    </div>
  );
}

function ModeChip({ theme, icon, label }) {
  return (
    <button style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '6px 10px', borderRadius: 100,
      background: 'transparent', border: `1px solid ${theme.border}`,
      color: theme.onBg, cursor: 'pointer',
      fontFamily: '"Plus Jakarta Sans", system-ui',
      fontSize: 12, fontWeight: 600, letterSpacing: -0.1,
    }}>
      {icon}{label}
    </button>
  );
}

Object.assign(window, { VariantDrift, VariantArc, VariantStack });
