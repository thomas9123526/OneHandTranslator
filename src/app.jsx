// Main app: design canvas with 3 variant artboards + tweaks panel.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "sage",
  "bubble": "round",
  "showPhonetic": true
}/*EDITMODE-END*/;

function useVariantState() {
  const [input, setInput] = React.useState('');
  const [cameraOpen, setCameraOpen] = React.useState(false);
  return {
    input, setInput,
    cameraOpen,
    openCamera: () => setCameraOpen(true),
    closeCamera: () => setCameraOpen(false),
    send: () => { if (input.trim()) setInput(''); },
  };
}

// Inner content lives inside its own component so each artboard gets its own state.
function VariantInner({ Comp, theme, bubble, showPhonetic }) {
  const state = useVariantState();
  return (
    <div style={{
      position: 'relative', width: '100%', height: '100%',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: '#fafaf7',
    }}>
      <PhoneFrame theme={theme}>
        <Comp theme={theme} bubble={bubble} showPhonetic={showPhonetic} state={state} />
      </PhoneFrame>
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const theme = THEMES[t.theme] || THEMES.sage;
  const bubble = BUBBLE_STYLES[t.bubble] || BUBBLE_STYLES.round;
  const common = { theme, bubble, showPhonetic: t.showPhonetic };

  // App-icon background colors track the theme primary
  return (
    <>
      <DesignCanvas>
        <DCSection
          id="one-hand-translator"
          title="One-hand Translator · Android"
          subtitle="SMS-style chat metaphor explored across three thumb-reach mechanics. Camera input lives inside the textbox (right side). Tap the camera icon to open the input sheet."
        >
          <DCArtboard id="drift" label="A · Drift" width={376} height={796}>
            <VariantInner Comp={VariantDrift} {...common} />
          </DCArtboard>
          <DCArtboard id="arc" label="B · Arc" width={376} height={796}>
            <VariantInner Comp={VariantArc} {...common} />
          </DCArtboard>
          <DCArtboard id="stack" label="C · Stack" width={376} height={796}>
            <VariantInner Comp={VariantStack} {...common} />
          </DCArtboard>
        </DCSection>

        <DCSection
          id="brand"
          title="Brand · Aida"
          subtitle="間 (あいだ) — “the space between” languages. The mark is a chat bubble holding two overlapping glyphs: A (source) and あ (translation). The orange dot in the tail signals “translated.”"
        >
          <DCArtboard id="logo-primary" label="Primary lockup" width={520} height={300}>
            <div style={{
              width: '100%', height: '100%',
              background: theme.bg, color: theme.onBg,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: 24,
            }}>
              <LogoLockup size={88} color={theme.onBg}
                bg={theme.primary} fg={theme.onPrimary} accent={theme.accent} />
            </div>
          </DCArtboard>

          <DCArtboard id="logo-dark" label="On dark" width={300} height={300}>
            <div style={{
              width: '100%', height: '100%',
              background: '#1a1320', color: '#f3eaf6',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <LogoMark size={140} bg="#b4a4ff" fg="#1a1320" accent="#ffb37a" />
            </div>
          </DCArtboard>

          <DCArtboard id="logo-mono" label="Monochrome" width={300} height={300}>
            <div style={{
              width: '100%', height: '100%',
              background: '#fafaf7',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <LogoMark size={140} bg="#0a0a0a" fg="#fff7ed" accent="#fff7ed" />
            </div>
          </DCArtboard>

          <DCArtboard id="app-icon" label="App icon · adaptive" width={300} height={300}>
            <div style={{
              width: '100%', height: '100%',
              background: '#e9e3d3',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: 14,
            }}>
              <AppIconAdaptive size={120}
                bg={theme.primary} fg={theme.onPrimary} accent={theme.accent} />
              <div style={{
                fontFamily: '"Plus Jakarta Sans", system-ui',
                fontSize: 14, fontWeight: 700, color: '#1f2622', letterSpacing: -0.3,
              }}>Aida</div>
            </div>
          </DCArtboard>

          <DCArtboard id="logo-sizes" label="Scale & wordmark" width={520} height={300}>
            <div style={{
              width: '100%', height: '100%', background: '#fafaf7',
              padding: 24, display: 'flex', flexDirection: 'column',
              justifyContent: 'space-around',
            }}>
              <LogoLockup size={64} color="#1f2622"
                bg={theme.primary} fg={theme.onPrimary} accent={theme.accent} />
              <LogoLockup size={40} color="#1f2622"
                bg={theme.primary} fg={theme.onPrimary} accent={theme.accent} />
              <LogoLockup size={24} color="#1f2622"
                bg={theme.primary} fg={theme.onPrimary} accent={theme.accent} />
            </div>
          </DCArtboard>
        </DCSection>

        <DCSection
          id="settings-and-scan"
          title="Settings & Document Scan"
          subtitle="Settings consolidates language, one-hand, appearance, and offline preferences. Document Scan has two modes: Extract Text (OCR) and Translate-in-Place (paint translation over the original image)."
        >
          <DCArtboard id="settings" label="Settings" width={376} height={796}>
            <VariantInner Comp={SettingsScreen} {...common} />
          </DCArtboard>
          <DCArtboard id="scan-extract" label="Scan · Extract text" width={376} height={796}>
            <VariantInner Comp={ScanExtractScreen} {...common} />
          </DCArtboard>
          <DCArtboard id="scan-translate" label="Scan · Translate in place" width={376} height={796}>
            <VariantInner Comp={ScanTranslateScreen} {...common} />
          </DCArtboard>
        </DCSection>

        <DCSection
          id="rationale"
          title="Design notes"
          subtitle="What each variant solves for, and where they differ."
        >
          <DCPostIt x={20} y={20} w={260}>
            <strong>A · Drift</strong> — top 40% is intentionally empty (a Reachability-style "drift zone"); the conversation sits in a card pulled to the bottom so even the oldest message is thumb-reachable. Best for messaging-first users.
          </DCPostIt>
          <DCPostIt x={300} y={20} w={260}>
            <strong>B · Arc</strong> — conversation fills the screen; all actions live in a thumb-arc fanned around the bottom-right corner. Best for camera/voice-heavy use. Flip arc to the left in Tweaks (todo) for left-handed.
          </DCPostIt>
          <DCPostIt x={580} y={20} w={260}>
            <strong>C · Stack</strong> — the most literal SMS analogue. Tall composer card with quick chips + mode toggles all in the thumb zone. Best for tourists who tap saved phrases repeatedly.
          </DCPostIt>
          <DCPostIt x={20} y={180} w={540}>
            <strong>Bubble anatomy</strong> — original text on top (large), optional phonetic transliteration under foreign-language text in monospace, divider, then translation in a smaller, lighter weight. This lets a user verify pronunciation before speaking and double-check the translation at a glance.
          </DCPostIt>
        </DCSection>
      </DesignCanvas>

      <TweaksPanel>
        <TweakSection label="Theme" />
        <TweakRadio  label="Palette" value={t.theme}
                     options={['sage', 'plum', 'mono', 'bubble', 'neon']}
                     onChange={(v) => setTweak('theme', v)} />
        <TweakSection label="Bubble" />
        <TweakRadio  label="Style" value={t.bubble}
                     options={['round', 'square', 'sticker']}
                     onChange={(v) => setTweak('bubble', v)} />
        <TweakSection label="Content" />
        <TweakToggle label="Phonetic transcription" value={t.showPhonetic}
                     onChange={(v) => setTweak('showPhonetic', v)} />
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
