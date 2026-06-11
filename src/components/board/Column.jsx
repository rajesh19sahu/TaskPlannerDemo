import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import TaskCard from './TaskCard';
import { useTaskContext } from '../../context/TaskContext';

const COLUMN_CONFIG = {
  'To Do': {
    accent: '#6366f1',
    bg: 'rgba(99,102,241,0.05)',
    border: 'rgba(99,102,241,0.15)',
    headerBg: 'rgba(99,102,241,0.08)',
    dot: '#818cf8',
    countBg: 'rgba(99,102,241,0.15)',
    countColor: '#818cf8',
    topLine: '#6366f1',
  },
  'In Progress': {
    accent: '#f59e0b',
    bg: 'rgba(245,158,11,0.04)',
    border: 'rgba(245,158,11,0.15)',
    headerBg: 'rgba(245,158,11,0.07)',
    dot: '#fbbf24',
    countBg: 'rgba(245,158,11,0.15)',
    countColor: '#fbbf24',
    topLine: '#f59e0b',
  },
  'Review': {
    accent: '#10b981',
    bg: 'rgba(16,185,129,0.04)',
    border: 'rgba(16,185,129,0.15)',
    headerBg: 'rgba(16,185,129,0.07)',
    dot: '#34d399',
    countBg: 'rgba(16,185,129,0.15)',
    countColor: '#34d399',
    topLine: '#10b981',
  },
  'Done': {
    accent: '#64748b',
    bg: 'rgba(100,116,139,0.03)',
    border: 'rgba(100,116,139,0.12)',
    headerBg: 'rgba(100,116,139,0.06)',
    dot: '#94a3b8',
    countBg: 'rgba(100,116,139,0.15)',
    countColor: '#94a3b8',
    topLine: '#64748b',
  },
};

const columnVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1, y: 0,
    transition: { type: 'spring', damping: 22, stiffness: 260 },
  },
};

export default function Column({ status, index }) {
  const { getTasksByStatus, openModal } = useTaskContext();
  const tasks = getTasksByStatus(status);
  const cfg = COLUMN_CONFIG[status];

  return (
    <motion.div
      variants={columnVariants}
      style={{
        display: 'flex',
        flexDirection: 'column',
        minWidth: '300px',
        maxWidth: '300px',
        background: cfg.bg,
        border: `1px solid ${cfg.border}`,
        borderRadius: '18px',
        overflow: 'hidden',
        flexShrink: 0,
        maxHeight: '100%',
      }}
    >
      {/* Top accent line */}
      <div style={{ height: '3px', background: `linear-gradient(90deg, ${cfg.topLine}, transparent)`, flexShrink: 0 }} />

      {/* Column Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 16px 12px',
          background: cfg.headerBg,
          borderBottom: `1px solid ${cfg.border}`,
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: cfg.dot,
              boxShadow: `0 0 8px ${cfg.dot}`,
            }}
          />
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#e2e8f0', letterSpacing: '-0.01em' }}>
            {status}
          </span>
          <span
            style={{
              padding: '1px 8px',
              borderRadius: '10px',
              background: cfg.countBg,
              color: cfg.countColor,
              fontSize: '0.7rem',
              fontWeight: 700,
              minWidth: '22px',
              textAlign: 'center',
            }}
          >
            {tasks.length}
          </span>
        </div>

        {/* Add task shortcut */}
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => openModal('create_task')}
          title="Add task to this column"
          style={{
            width: 26,
            height: 26,
            borderRadius: '7px',
            border: `1px solid ${cfg.border}`,
            background: 'transparent',
            color: cfg.dot,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'background 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = cfg.countBg)}
          onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
        >
          <Plus size={14} />
        </motion.button>
      </div>

      {/* Task List */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '12px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <AnimatePresence mode="popLayout">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </AnimatePresence>

        {tasks.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '32px 16px',
              color: '#334155',
              fontSize: '0.78rem',
              textAlign: 'center',
              gap: '8px',
            }}
          >
            <div style={{
              width: 40, height: 40, borderRadius: '50%',
              background: cfg.countBg,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: 4,
            }}>
              <Plus size={16} color={cfg.dot} />
            </div>
            <span style={{ color: '#475569', fontWeight: 500 }}>No tasks here</span>
            <span style={{ color: '#334155' }}>Click + to add your first task</span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
