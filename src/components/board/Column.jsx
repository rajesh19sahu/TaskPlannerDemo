import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useDroppable } from '@dnd-kit/core';
import TaskCard from './TaskCard';
import { useTaskContext } from '../../context/TaskContext';

const COLUMN_CONFIG = {
  'To Do':       { dot: '#818cf8', topLine: '#6366f1', countColor: '#818cf8', baseBorderColor: 'rgba(99,102,241,0.18)' },
  'In Progress': { dot: '#fbbf24', topLine: '#f59e0b', countColor: '#fbbf24', baseBorderColor: 'rgba(245,158,11,0.18)' },
  'Review':      { dot: '#34d399', topLine: '#10b981', countColor: '#34d399', baseBorderColor: 'rgba(16,185,129,0.18)' },
  'Done':        { dot: '#94a3b8', topLine: '#64748b', countColor: '#94a3b8', baseBorderColor: 'rgba(100,116,139,0.14)' },
};

const columnVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 22, stiffness: 260 } },
};

export default function Column({ status }) {
  const { getTasksByStatus, openModal } = useTaskContext();
  const tasks = getTasksByStatus(status);
  const cfg = COLUMN_CONFIG[status];

  // Make this column a drop target — id must match status string used in Board
  const { setNodeRef, isOver } = useDroppable({ id: status });

  return (
    <motion.div
      variants={columnVariants}
      style={{
        display: 'flex', flexDirection: 'column',
        minWidth: '300px', maxWidth: '300px',
        background: isOver ? 'var(--bg-card-hover)' : 'var(--bg-card)',
        border: isOver
          ? `2px solid ${cfg.dot}`
          : `1px solid ${cfg.baseBorderColor}`,
        borderRadius: '18px', overflow: 'hidden',
        flexShrink: 0, maxHeight: '100%',
        backdropFilter: 'blur(12px)',
        boxShadow: isOver ? `0 0 24px ${cfg.dot}33` : 'none',
        transition: 'border 0.18s, box-shadow 0.18s, background 0.18s',
      }}
    >
      {/* Top accent line */}
      <div style={{ height: '3px', background: `linear-gradient(90deg, ${cfg.topLine}, transparent)`, flexShrink: 0 }} />

      {/* Column Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 16px 12px',
        background: 'var(--bg-subtle)',
        borderBottom: `1px solid ${cfg.baseBorderColor}`,
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: cfg.dot, boxShadow: `0 0 8px ${cfg.dot}` }} />
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
            {status}
          </span>
          <span style={{
            padding: '1px 8px', borderRadius: '10px',
            background: `${cfg.dot}22`, color: cfg.countColor,
            fontSize: '0.7rem', fontWeight: 700, minWidth: '22px', textAlign: 'center',
          }}>
            {tasks.length}
          </span>
        </div>

        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }} whileTap={{ scale: 0.9 }}
          onClick={() => openModal('create_task')}
          style={{
            width: 26, height: 26, borderRadius: '7px',
            border: `1px solid ${cfg.baseBorderColor}`,
            background: 'transparent', color: cfg.dot,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = `${cfg.dot}18`)}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
        >
          <Plus size={14} />
        </motion.button>
      </div>

      {/* Droppable Task List */}
      <div
        ref={setNodeRef}
        style={{
          flex: 1, overflowY: 'auto', padding: '12px',
          display: 'flex', flexDirection: 'column', gap: '10px',
          minHeight: '80px', // ensures drop target is always clickable even when empty
        }}
      >
        <AnimatePresence mode="popLayout">
          {tasks.map((task) => <TaskCard key={task.id} task={task} />)}
        </AnimatePresence>

        {tasks.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            style={{
              flex: 1, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center',
              padding: '32px 16px', color: 'var(--text-faint)',
              fontSize: '0.78rem', textAlign: 'center', gap: '8px',
              border: `2px dashed ${isOver ? cfg.dot : cfg.baseBorderColor}`,
              borderRadius: '12px',
              background: isOver ? `${cfg.dot}08` : 'transparent',
              transition: 'all 0.18s',
            }}
          >
            {isOver ? (
              <span style={{ color: cfg.dot, fontWeight: 600 }}>Drop here</span>
            ) : (
              <>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: `${cfg.dot}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 4 }}>
                  <Plus size={16} color={cfg.dot} />
                </div>
                <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>No tasks here</span>
                <span>Drop a card or click + to add</span>
              </>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
