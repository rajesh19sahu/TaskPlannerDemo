import React from 'react';
import { PRIORITIES } from '../../data/mockData';

const CONFIG = {
  [PRIORITIES.HIGH]: {
    label: 'High',
    bg: 'rgba(239,68,68,0.12)',
    border: 'rgba(239,68,68,0.35)',
    text: '#f87171',
    dot: '#ef4444',
  },
  [PRIORITIES.MEDIUM]: {
    label: 'Medium',
    bg: 'rgba(245,158,11,0.12)',
    border: 'rgba(245,158,11,0.35)',
    text: '#fbbf24',
    dot: '#f59e0b',
  },
  [PRIORITIES.LOW]: {
    label: 'Low',
    bg: 'rgba(96,165,250,0.12)',
    border: 'rgba(96,165,250,0.35)',
    text: '#60a5fa',
    dot: '#3b82f6',
  },
};

export default function PriorityBadge({ priority, size = 'sm' }) {
  const cfg = CONFIG[priority] || CONFIG[PRIORITIES.LOW];
  const padding = size === 'xs' ? '2px 8px' : '3px 10px';
  const fontSize = size === 'xs' ? '0.65rem' : '0.7rem';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '5px',
        padding,
        borderRadius: '20px',
        background: cfg.bg,
        border: `1px solid ${cfg.border}`,
        color: cfg.text,
        fontSize,
        fontWeight: 600,
        letterSpacing: '0.03em',
        whiteSpace: 'nowrap',
      }}
    >
      <span
        style={{
          width: '5px',
          height: '5px',
          borderRadius: '50%',
          background: cfg.dot,
          flexShrink: 0,
          boxShadow: `0 0 4px ${cfg.dot}`,
        }}
      />
      {cfg.label}
    </span>
  );
}
