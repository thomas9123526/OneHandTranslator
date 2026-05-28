// Settings screen — full phone screen, fits inside PhoneFrame.

function SettingsRow({ theme, label, value, toggle, last, sub, danger }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '14px 16px',
      borderBottom: last ? 'none' : `1px solid ${theme.border}`,
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontFamily: '"Plus Jakarta Sans", system-ui',
          fontSize: 14.5, fontWeight: 500, color: danger ? theme.accent : theme.onBg,
          letterSpacing: -0.2,
        }}>{label}</div>
        {sub && (
          <div style={{
            fontFamily: '"Plus Jakarta Sans", system-ui',
            fontSize: 11.5, color: theme.muted, marginTop: 2, letterSpacing: -0.1,
          }}>{sub}</div>
        )}
      </div>
      {toggle !== undefined ? (
        <div style={{
          width: 36, height: 22, borderRadius: 100,
          background: toggle ? theme.primary : theme.surfaceAlt,
          position: 'relative', transition: 'background .15s',
          flexShrink: 0,
        }}>
          <div style={{
            position: 'absolute', top: 2, left: toggle ? 16 : 2,
            width: 18, height: 18, borderRadius: 100,
            background: '#fff', transition: 'left .18s cubic-bezier(.4,1.4,.6,1)',
            boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
          }} />
        </div>
      ) : value !== undefined ? (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0,
        }}>
          <span style={{
            fontFamily: '"Plus Jakarta Sans", system-ui',
            fontSize: 13, color: theme.muted, letterSpacing: -0.1,
          }}>{value}</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke={theme.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </div>
      ) : null}
    </div>
  );
}

function SettingsGroup({ theme, label, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: 10, color: theme.muted, letterSpacing: 0.8,
        textTransform: 'uppercase', padding: '0 16px 6px',
      }}>{label}</div>
      <div style={{
        background: theme.surface,
        border: `1px solid ${theme.border}`,
        borderRadius: 18,
        margin: '0 12px',
        overflow: 'hidden',
      }}>{children}</div>
    </div>
  );
}

function SettingsScreen({ theme, bubble, showPhonetic, state }) {
  // local toggle states so it feels alive
  const [hand, setHand] = React.useState('right');
  const [phonOn, setPhonOn] = React.useState(showPhonetic);
  const [auto, setAuto] = React.useState(true);
  const [offline, setOffline] = React.useState(false);
  const [haptics, setHaptics] = React.useState(true);

  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      background: theme.bg, color: theme.onBg,
      fontFamily: '"Plus Jakarta Sans", system-ui',
    }}>
      <ScreenHeader theme={theme} title="Settings" sub="Personalize Aida" />

      {/* Profile card */}
      <div style={{ padding: '4px 12px 16px' }}>
        <div style={{
          background: theme.primary, color: theme.onPrimary,
          borderRadius: 22, padding: '16px 16px',
          display: 'flex', alignItems: 'center', gap: 14,
          boxShadow: '0 10px 24px -14px rgba(0,0,0,0.30)',
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: 100,
            background: 'rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: '"Noto Sans JP", system-ui',
            fontWeight: 700, fontSize: 20,
          }}>K</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 15.5, fontWeight: 700, letterSpacing: -0.3 }}>Kenji M.</div>
            <div style={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 10.5, opacity: 0.75, letterSpacing: 0.5,
              textTransform: 'uppercase', marginTop: 2,
            }}>Free plan · 142 saved phrases</div>
          </div>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </div>
      </div>

      <div style={{
        flex: 1, minHeight: 0, overflow: 'auto',
        paddingBottom: 16,
      }}>
        <SettingsGroup theme={theme} label="Languages">
          <SettingsRow theme={theme} label="Default pair" sub="Used when app opens" value="EN ⇄ JA" />
          <SettingsRow theme={theme} label="Auto-detect source" toggle={auto}
            sub="Detect language from text or speech" last />
        </SettingsGroup>

        <SettingsGroup theme={theme} label="One-hand mode">
          <SettingsRow theme={theme} label="Hand preference" value={hand === 'right' ? 'Right' : 'Left'} />
          <SettingsRow theme={theme} label="Layout style" value="Drift" />
          <SettingsRow theme={theme} label="Haptic feedback" toggle={haptics} last />
        </SettingsGroup>

        <SettingsGroup theme={theme} label="Appearance">
          <SettingsRow theme={theme} label="Theme" value={theme.name} />
          <SettingsRow theme={theme} label="Bubble style" value={bubble.name.charAt(0).toUpperCase() + bubble.name.slice(1)} />
          <SettingsRow theme={theme} label="Phonetic transcription" toggle={phonOn}
            sub="Show romaji under Japanese text" last />
        </SettingsGroup>

        <SettingsGroup theme={theme} label="Translation">
          <SettingsRow theme={theme} label="Offline packs" value="2 installed"
            sub="Use device when network is unavailable" />
          <SettingsRow theme={theme} label="Use offline by default" toggle={offline} last />
        </SettingsGroup>

        <SettingsGroup theme={theme} label="About">
          <SettingsRow theme={theme} label="Privacy" />
          <SettingsRow theme={theme} label="Open source licenses" />
          <SettingsRow theme={theme} label="Version" value="1.4.2" last />
        </SettingsGroup>

        <SettingsGroup theme={theme} label="Account">
          <SettingsRow theme={theme} label="Sign out" danger last />
        </SettingsGroup>
      </div>
    </div>
  );
}

Object.assign(window, { SettingsScreen });
