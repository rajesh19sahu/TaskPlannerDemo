import React from 'react';
import { STATUSES } from '../../data/mockData';

const CONFIG = {
  [STATUSES.TODO]: {
    label: 'To Do',
    bg: 'rgba(99,102,241,0.12)',
    border: 'rgba(99,102,241,0.3)',
    text: '#818cf8',
  },
  [STATUSES.IN_PROGRESS]: {
    label: 'In Progress',
    bg: 'rgba(245,158,11,0.12)',
    border: 'rgba(245,158,11,0.3)',
    text: '#fbbf24',
  },
  [STATUSES.REVIEW]: {
    label: 'Review',
    bg: 'rgba(16,185,129,0.12)',
    border: 'rgba(16,185,129,0.3)',
    text: '#34d399',
  },
  [STATUSES.DONE]: {
    label: 'Done',
    bg: 'rgba(100,116,139,0.12)',
    border: 'rgba(100,116,139,0.3)',
    text: '#94a3b8',
  },
};

export default function StatusBadge({ status }) {
  const cfg = CONFIG[status] || CONFIG[STATUSES.TODO];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '3px 10px',
        borderRadius: '20px',
        background: cfg.bg,
        border: `1px solid ${cfg.border}`,
        color: cfg.text,
        fontSize: '0.7rem',
        fontWeight: 600,
        letterSpacing: '0.03em',
        whiteSpace: 'nowrap',
      }}
    >
      {cfg.label}
    </span>
  );
}
