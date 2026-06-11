import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Check } from 'lucide-react';
import { useTheme, THEMES } from '../../context/ThemeContext';

export default function ThemePicker() {
  const { themeId, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      {/* Trigger button */}
      <motion.button
        id="theme-picker-btn"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen((v) => !v)}
        title="Change theme"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '7px 13px',
          borderRadius: '9px',
          border: open
            ? '1px solid var(--border-hover)'
            : '1px solid var(--border-subtle)',
          background: open ? 'var(--accent-light)' : 'var(--bg-subtle)',
          color: open ? 'var(--accent-text)' : 'var(--text-secondary)',
          fontSize: '0.78rem',
          fontWeight: 500,
          cursor: 'pointer',
          transition: 'all 0.2s',
          whiteSpace: 'nowrap',
        }}
      >
        <Palette size={14} />
        <span style={{ display: 'flex', gap: '3px', alignItems: 'center' }}>
          {THEMES[themeId]?.emoji} {THEMES[themeId]?.name}
        </span>
      </motion.button>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.95 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              top: 'calc(100% + 8px)',
              right: 0,
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-card)',
              borderRadius: '16px',
              boxShadow: 'var(--shadow-elevated)',
              padding: '14px',
              zIndex: 200,
              minWidth: '230px',
            }}
          >
            {/* Header */}
            <div style={{ marginBottom: '12px' }}>
              <p style={{ margin: 0, fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
                Choose Theme
              </p>
              <p style={{ margin: '2px 0 0', fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                Saved automatically
              </p>
            </div>

            {/* Theme Options */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {Object.values(THEMES).map((t) => {
                const isActive = t.id === themeId;
                return (
                  <motion.button
                    key={t.id}
                    whileHover={{ x: 3 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => { setTheme(t.id); setOpen(false); }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '9px 12px',
                      borderRadius: '10px',
                      border: isActive
                        ? '1px solid var(--accent-glow)'
                        : '1px solid transparent',
                      background: isActive ? 'var(--accent-light)' : 'transparent',
                      cursor: 'pointer',
                      width: '100%',
                      textAlign: 'left',
                      transition: 'background 0.15s, border 0.15s',
                    }}
                    onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = 'var(--bg-subtle)'; }}
                    onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
                  >
                    {/* Color Preview Swatches */}
                    <div style={{ display: 'flex', gap: '3px', flexShrink: 0 }}>
                      {t.preview.map((color, i) => (
                        <div
                          key={i}
                          style={{
                            width: i === 0 ? 22 : 10,
                            height: 22,
                            borderRadius: i === 0 ? '6px' : '4px',
                            background: color,
                            border: '1px solid rgba(255,255,255,0.1)',
                            flexShrink: 0,
                          }}
                        />
                      ))}
                    </div>

                    {/* Name */}
                    <div style={{ flex: 1 }}>
                      <div style={{
                        fontSize: '0.82rem',
                        fontWeight: isActive ? 600 : 400,
                        color: isActive ? 'var(--accent-text)' : 'var(--text-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}>
                        <span>{t.emoji}</span>
                        <span>{t.name}</span>
                      </div>
                    </div>

                    {/* Active check */}
                    {isActive && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: '50%',
                          background: 'var(--accent)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Check size={11} color="#fff" strokeWidth={3} />
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
