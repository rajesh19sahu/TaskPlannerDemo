import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const panelVariants = {
  hidden: { opacity: 0, scale: 0.92, y: 20 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', damping: 26, stiffness: 380 } },
  exit: { opacity: 0, scale: 0.94, y: 10, transition: { duration: 0.18, ease: 'easeIn' } },
};

export default function ModalWrapper({ isOpen, onClose, title, subtitle, children, maxWidth = 520 }) {
  React.useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  React.useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
          variants={overlayVariants}
          initial="hidden" animate="visible" exit="hidden"
          transition={{ duration: 0.2 }}
          style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '16px',
            background: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(6px)',
          }}
        >
          <motion.div
            variants={panelVariants}
            initial="hidden" animate="visible" exit="exit"
            style={{
              width: '100%', maxWidth,
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border-hover)',
              borderRadius: '20px',
              boxShadow: 'var(--shadow-elevated), inset 0 1px 0 rgba(255,255,255,0.04)',
              overflow: 'hidden',
            }}
          >
            {/* Header */}
            <div style={{
              display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
              padding: '24px 28px 20px',
              borderBottom: '1px solid var(--border-subtle)',
            }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>
                  {title}
                </h2>
                {subtitle && <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{subtitle}</p>}
              </div>
              <button
                onClick={onClose}
                aria-label="Close modal"
                style={{
                  background: 'var(--bg-subtle)', border: '1px solid var(--border-card)',
                  borderRadius: '8px', color: 'var(--text-secondary)',
                  width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', flexShrink: 0, marginLeft: 12,
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(239,68,68,0.12)'; e.currentTarget.style.color = '#f87171'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--bg-subtle)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
              >
                <X size={15} />
              </button>
            </div>

            {/* Body */}
            <div style={{ padding: '24px 28px 28px', overflowY: 'auto', maxHeight: '75vh' }}>
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
