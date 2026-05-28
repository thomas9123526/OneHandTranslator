// Scan Document detail screens — two modes:
//   A) Extract  — OCR only, returns text spans with bounding boxes
//   B) Translate in place — text is painted over with English translation

// ──────────────────────────────────────────────────────────
// Menu data — shared between both modes so positions line up
// ──────────────────────────────────────────────────────────
const MENU_ITEMS = [
  // y is top offset within photo (px), each row ~46px tall
  { id: 't',  ja: '本日のおすすめ',      en: 'Today\'s specials',    price: '',       header: true,  y: 32  },
  { id: 'a',  ja: '海老天ぷら定食',      en: 'Shrimp tempura set',   price: '¥1,800', y: 92  },
  { id: 'b',  ja: 'とんかつ定食',         en: 'Pork cutlet set',      price: '¥1,500', y: 142 },
  { id: 'c',  ja: '親子丼',              en: 'Chicken & egg bowl',   price: '¥1,200', y: 192 },
  { id: 'd',  ja: 'ラーメン',            en: 'Ramen',                price: '¥980',  y: 242 },
  { id: 'e',  ja: '抹茶アイスクリーム',  en: 'Matcha ice cream',     price: '¥600',   y: 292 },
];

// ──────────────────────────────────────────────────────────
// MenuPhoto — the fake "captured photo" of a Japanese menu
// ──────────────────────────────────────────────────────────
function MenuPhoto({ mode, theme }) {
  // Photo "paper" is a cream rectangle with subtle texture.
  const paper = '#f5ecd6';
  const ink = '#2a201a';
  const accent = '#b5482a';

  return (
    <div style={{
      position: 'relative',
      width: '100%', aspectRatio: '5 / 6',
      borderRadius: 14, overflow: 'hidden',
      background: '#0a0a0a',
      boxShadow: '0 12px 28px -14px rgba(0,0,0,0.45)',
    }}>
      {/* photo "paper" with slight perspective to feel captured */}
      <div style={{
        position: 'absolute',
        top: 10, left: 12, right: 12, bottom: 10,
        background:
          `radial-gradient(ellipse at 50% 30%, ${paper} 0%, #ebdfba 100%),` +
          `repeating-linear-gradient(135deg, rgba(0,0,0,0.02) 0 2px, transparent 2px 6px)`,
        borderRadius: 8,
        transform: 'perspective(900px) rotateX(2deg) rotateZ(-0.6deg)',
        transformOrigin: '50% 50%',
        boxShadow: 'inset 0 0 40px rgba(60,40,20,0.18)',
      }}>
        {/* corner shadow vignette */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at 80% 90%, rgba(0,0,0,0.20), transparent 50%)',
          pointerEvents: 'none',
        }} />

        {/* Header brush stroke */}
        <div style={{
          position: 'absolute', top: 8, left: 0, right: 0,
          textAlign: 'center',
          fontFamily: '"Noto Sans JP", serif',
          fontSize: 13, color: accent, letterSpacing: 8, fontWeight: 700,
        }}>御 品 書 き</div>

        {/* Items */}
        {MENU_ITEMS.map((it) => (
          <MenuLine key={it.id} item={it} mode={mode} ink={ink} accent={accent} paper={paper} />
        ))}

        {/* footer line + tiny print */}
        <div style={{
          position: 'absolute', bottom: 16, left: 16, right: 16,
          borderTop: `1px dashed ${ink}66`,
          paddingTop: 8,
          fontFamily: '"Noto Sans JP", serif',
          fontSize: 9, color: `${ink}99`, textAlign: 'center', letterSpacing: 2,
        }}>※ 価格は税込です</div>
      </div>

      {/* scan-mode reticule corners */}
      {mode === 'scan' && (
        <>
          {[[10,10],[null,10],[10,null],[null,null]].map(([l,t], i) => (
            <div key={i} style={{
              position: 'absolute',
              left: l === 10 ? 4 : 'auto', right: l === 10 ? 'auto' : 4,
              top:  t === 10 ? 4 : 'auto', bottom: t === 10 ? 'auto' : 4,
              width: 18, height: 18,
              borderTop:    t === 10 ? `2px solid ${theme.accent}` : 'none',
              borderBottom: t === 10 ? 'none' : `2px solid ${theme.accent}`,
              borderLeft:   l === 10 ? `2px solid ${theme.accent}` : 'none',
              borderRight:  l === 10 ? 'none' : `2px solid ${theme.accent}`,
            }} />
          ))}
        </>
      )}

      {/* translate-mode "TRANSLATED" badge */}
      {mode === 'translate' && (
        <div style={{
          position: 'absolute', top: 10, right: 10,
          display: 'inline-flex', alignItems: 'center', gap: 5,
          padding: '4px 9px', borderRadius: 100,
          background: theme.primary, color: theme.onPrimary,
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: 9, fontWeight: 600, letterSpacing: 0.8,
          textTransform: 'uppercase',
          boxShadow: '0 4px 10px rgba(0,0,0,0.25)',
        }}>
          <span style={{ width: 5, height: 5, borderRadius: 100, background: theme.onPrimary }} />
          live overlay
        </div>
      )}
    </div>
  );
}

function MenuLine({ item, mode, ink, accent, paper }) {
  const { ja, en, price, header, y } = item;
  // In translate mode, the JA text is "painted over" with EN
  const showEn = mode === 'translate';
  const enFont = '"Plus Jakarta Sans", system-ui';
  const jaFont = '"Noto Sans JP", serif';

  return (
    <div style={{
      position: 'absolute',
      top: y, left: 18, right: 18,
      display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
      gap: 8,
    }}>
      <div style={{ position: 'relative', flex: 1, minWidth: 0 }}>
        {/* Original Japanese */}
        <div style={{
          fontFamily: jaFont,
          fontSize: header ? 16 : 17,
          fontWeight: header ? 700 : 600,
          color: header ? accent : ink,
          letterSpacing: header ? 6 : 0.5,
          lineHeight: 1.2,
          opacity: showEn ? 0 : 1,  // hidden in translate mode (overlay covers it)
        }}>{ja}</div>

        {/* Scan mode: dashed bounding box */}
        {mode === 'scan' && (
          <div style={{
            position: 'absolute',
            top: -3, left: -4,
            width: 'fit-content', maxWidth: 'calc(100% + 8px)',
            padding: '3px 6px',
            border: `1.5px dashed ${accent}`,
            borderRadius: 3,
            pointerEvents: 'none',
            // mimic the text region
            fontFamily: jaFont,
            fontSize: header ? 16 : 17,
            fontWeight: header ? 700 : 600,
            letterSpacing: header ? 6 : 0.5,
            color: 'transparent',
            top: -4, left: -6,
          }}>{ja}</div>
        )}

        {/* Translate mode: English painted over the position */}
        {showEn && (
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center',
          }}>
            <div style={{
              background: paper,
              boxShadow: `0 0 0 4px ${paper}, 0 1px 0 ${ink}22`,
              padding: '1px 4px',
              fontFamily: enFont,
              fontSize: header ? 13 : 14,
              fontWeight: header ? 700 : 600,
              color: header ? accent : ink,
              letterSpacing: header ? 1.5 : -0.2,
              textTransform: header ? 'uppercase' : 'none',
              borderRadius: 2,
              whiteSpace: 'nowrap',
            }}>{en}</div>
          </div>
        )}
      </div>

      {price && (
        <div style={{
          fontFamily: '"Noto Sans JP", serif',
          fontSize: 14, fontWeight: 600,
          color: ink, opacity: 0.85,
          flexShrink: 0,
        }}>{price}</div>
      )}
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// Mode pill row — top of screen, switches between modes
// ──────────────────────────────────────────────────────────
function ModePill({ theme, active, label, icon, hint }) {
  return (
    <div style={{
      flex: 1,
      padding: '10px 12px',
      borderRadius: 16,
      background: active ? theme.primary : theme.surface,
      color: active ? theme.onPrimary : theme.onBg,
      border: active ? 'none' : `1px solid ${theme.border}`,
      display: 'flex', alignItems: 'center', gap: 10,
      cursor: 'pointer',
      transition: 'all .15s',
    }}>
      <div style={{
        width: 32, height: 32, borderRadius: 10,
        background: active ? 'rgba(255,255,255,0.15)' : theme.surfaceAlt,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>{icon}</div>
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{
          fontFamily: '"Plus Jakarta Sans", system-ui',
          fontSize: 13, fontWeight: 700, letterSpacing: -0.2, lineHeight: 1.1,
        }}>{label}</div>
        <div style={{
          fontFamily: '"Plus Jakarta Sans", system-ui',
          fontSize: 10.5, opacity: 0.7, marginTop: 2, lineHeight: 1.2,
        }}>{hint}</div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// Scan screens (one shared shell, different modes + bottoms)
// ──────────────────────────────────────────────────────────
function ScanScreenShell({ theme, mode, children, headerSub }) {
  return (
    <div style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      background: theme.bg, color: theme.onBg,
      fontFamily: '"Plus Jakarta Sans", system-ui',
    }}>
      <ScreenHeader
        theme={theme}
        title="Document scan"
        sub={headerSub}
        right={
          <button style={{
            width: 36, height: 36, borderRadius: 100, background: 'transparent',
            border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: theme.onBg, cursor: 'pointer',
          }}>
            <IconClose size={22} />
          </button>
        }
      />

      {/* Mode pills */}
      <div style={{
        padding: '0 12px 10px',
        display: 'flex', gap: 8,
      }}>
        <ModePill theme={theme} active={mode === 'scan'} label="Extract text"
          hint="OCR · copy or save"
          icon={<IconScan size={16} sw={2} />} />
        <ModePill theme={theme} active={mode === 'translate'} label="Translate in place"
          hint="Paint translation over image"
          icon={<IconCamera size={16} sw={2} />} />
      </div>

      {children}
    </div>
  );
}

// Extract mode: photo + bounding boxes + extracted text list
function ScanExtractScreen({ theme }) {
  return (
    <ScanScreenShell theme={theme} mode="scan" headerSub="Extract · 6 detected">
      <div style={{ padding: '0 14px 12px' }}>
        <MenuPhoto mode="scan" theme={theme} />
      </div>

      {/* Detected text list */}
      <div style={{
        flex: 1, minHeight: 0, overflow: 'auto',
        padding: '4px 12px 0',
      }}>
        <div style={{
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: 10, color: theme.muted, letterSpacing: 0.8,
          textTransform: 'uppercase', padding: '4px 4px 8px',
          display: 'flex', justifyContent: 'space-between',
        }}>
          <span>Detected text</span>
          <span>6 spans</span>
        </div>
        <div style={{
          background: theme.surface,
          border: `1px solid ${theme.border}`,
          borderRadius: 16, overflow: 'hidden',
        }}>
          {MENU_ITEMS.slice(0, 3).map((it, i) => (
            <div key={it.id} style={{
              padding: '10px 14px',
              borderBottom: i < 2 ? `1px solid ${theme.border}` : 'none',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <div style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: 10, color: theme.muted, width: 18,
              }}>{i + 1}</div>
              <div style={{
                fontFamily: '"Noto Sans JP", system-ui',
                fontSize: 14, fontWeight: 500, color: theme.onBg, flex: 1, minWidth: 0,
              }}>{it.ja}{it.price && `  ${it.price}`}</div>
              <button style={{
                background: 'transparent', border: 'none', cursor: 'pointer',
                color: theme.muted, padding: 4,
              }}><IconCopy size={16} /></button>
            </div>
          ))}
        </div>
      </div>

      {/* Action bar */}
      <ScanActionBar theme={theme} primary="Copy all" secondary="Save to phrases" />
    </ScanScreenShell>
  );
}

// Translate mode: photo with painted-over English, before/after toggle
function ScanTranslateScreen({ theme }) {
  return (
    <ScanScreenShell theme={theme} mode="translate" headerSub="Live overlay · JA → EN">
      <div style={{ padding: '0 14px 12px' }}>
        <MenuPhoto mode="translate" theme={theme} />
      </div>

      {/* Before/after toggle + tip */}
      <div style={{
        flex: 1, minHeight: 0,
        padding: '4px 12px 0',
        display: 'flex', flexDirection: 'column', gap: 10,
      }}>
        <div style={{
          background: theme.surface,
          border: `1px solid ${theme.border}`,
          borderRadius: 16, padding: 4,
          display: 'flex', gap: 4,
        }}>
          {['Original', 'Translated', 'Side-by-side'].map((l, i) => (
            <div key={l} style={{
              flex: 1, textAlign: 'center',
              padding: '8px 6px', borderRadius: 12,
              background: i === 1 ? theme.surfaceAlt : 'transparent',
              fontFamily: '"Plus Jakarta Sans", system-ui',
              fontSize: 12, fontWeight: i === 1 ? 700 : 500,
              color: i === 1 ? theme.onBg : theme.muted,
              letterSpacing: -0.1, cursor: 'pointer',
            }}>{l}</div>
          ))}
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '8px 12px',
          background: theme.surfaceAlt, borderRadius: 12,
        }}>
          <div style={{
            width: 26, height: 26, borderRadius: 100, flexShrink: 0,
            background: theme.primary, color: theme.onPrimary,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: '"Noto Sans JP", system-ui', fontWeight: 700, fontSize: 13,
          }}>あ</div>
          <div style={{
            fontFamily: '"Plus Jakarta Sans", system-ui',
            fontSize: 12, color: theme.onBg, letterSpacing: -0.1, lineHeight: 1.4,
            flex: 1,
          }}>Tap any translated phrase on the image to hear pronunciation or save it.</div>
        </div>
      </div>

      <ScanActionBar theme={theme} primary="Share image" secondary="Save translated" />
    </ScanScreenShell>
  );
}

function ScanActionBar({ theme, primary, secondary }) {
  return (
    <div style={{
      padding: '10px 12px 12px',
      display: 'flex', gap: 8,
    }}>
      <button style={{
        flex: 1,
        height: 46, borderRadius: 100,
        background: theme.surface,
        border: `1px solid ${theme.border}`,
        color: theme.onBg, cursor: 'pointer',
        fontFamily: '"Plus Jakarta Sans", system-ui',
        fontSize: 13.5, fontWeight: 600, letterSpacing: -0.2,
      }}>{secondary}</button>
      <button style={{
        flex: 1.2,
        height: 46, borderRadius: 100,
        background: theme.primary, color: theme.onPrimary,
        border: 'none', cursor: 'pointer',
        fontFamily: '"Plus Jakarta Sans", system-ui',
        fontSize: 13.5, fontWeight: 700, letterSpacing: -0.2,
        boxShadow: '0 6px 14px -6px rgba(0,0,0,0.25)',
      }}>{primary}</button>
    </div>
  );
}

Object.assign(window, { ScanExtractScreen, ScanTranslateScreen, MenuPhoto });
