import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, Check, X } from 'lucide-react';
import { useTaskContext } from '../../context/TaskContext';
import { STATUSES } from '../../data/mockData';
import Avatar from './Avatar';

const STATUS_DOTS = {
  'To Do':       '#818cf8',
  'In Progress': '#fbbf24',
  'Review':      '#34d399',
  'Done':        '#94a3b8',
};

export default function FilterDropdown() {
  const { users, tasks, filters, toggleFilterMember, toggleFilterStatus, clearFilters, activeFilterCount } = useTaskContext();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const isActive = open || activeFilterCount > 0;

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      {/* Trigger Button */}
      <motion.button
        id="filter-dropdown-btn"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(v => !v)}
        style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          padding: '7px 14px', borderRadius: '9px',
          border: isActive ? '1px solid var(--border-hover)' : '1px solid var(--border-subtle)',
          background: isActive ? 'var(--accent-light)' : 'var(--bg-subtle)',
          color: isActive ? 'var(--accent-text)' : 'var(--text-secondary)',
          fontSize: '0.78rem', fontWeight: 500, cursor: 'pointer',
          transition: 'all 0.18s',
        }}
      >
        <SlidersHorizontal size={13} />
        <span>Filter</span>
        {activeFilterCount > 0 && (
          <motion.span
            initial={{ scale: 0 }} animate={{ scale: 1 }}
            style={{
              background: 'var(--accent)', color: '#fff',
              borderRadius: '10px', padding: '1px 7px',
              fontSize: '0.65rem', fontWeight: 700, lineHeight: '16px',
            }}
          >
            {activeFilterCount}
          </motion.span>
        )}
      </motion.button>

      {/* Dropdown Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            style={{
              position: 'absolute', top: 'calc(100% + 10px)', right: 0,
              background: 'var(--bg-elevated)', border: '1px solid var(--border-card)',
              borderRadius: '16px', boxShadow: 'var(--shadow-elevated)',
              padding: '18px', zIndex: 300, minWidth: '250px',
            }}
          >
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Filter Tasks
              </span>
              {activeFilterCount > 0 && (
                <button
                  onClick={clearFilters}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '4px',
                    background: 'none', border: 'none',
                    color: 'var(--accent-text)', fontSize: '0.72rem',
                    fontWeight: 600, cursor: 'pointer', padding: '2px 6px',
                    borderRadius: '5px',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-light)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'none'}
                >
                  <X size={11} /> Clear all
                </button>
              )}
            </div>

            {/* ── Status Filter ─────────────────────────────────── */}
            <div style={{ marginBottom: '18px' }}>
              <p style={{
                margin: '0 0 8px', fontSize: '0.65rem', fontWeight: 700,
                color: 'var(--text-muted)', letterSpacing: '0.07em', textTransform: 'uppercase',
              }}>
                Status
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                {Object.values(STATUSES).map((status) => {
                  const isChecked = filters.statuses.includes(status);
                  const count = tasks.filter(t => t.status === status).length;
                  return (
                    <motion.button
                      key={status}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleFilterStatus(status)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '10px',
                        width: '100%', padding: '7px 10px', borderRadius: '9px',
                        border: 'none', textAlign: 'left', cursor: 'pointer',
                        background: isChecked ? 'var(--accent-light)' : 'transparent',
                      }}
                      onMouseEnter={e => { if (!isChecked) e.currentTarget.style.background = 'var(--bg-subtle)'; }}
                      onMouseLeave={e => { if (!isChecked) e.currentTarget.style.background = 'transparent'; }}
                    >
                      {/* Custom checkbox */}
                      <div style={{
                        width: 16, height: 16, borderRadius: '4px', flexShrink: 0,
                        border: isChecked ? 'none' : '1.5px solid var(--border-input)',
                        background: isChecked ? 'var(--accent)' : 'transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'all 0.15s',
                      }}>
                        {isChecked && <Check size={10} color="#fff" strokeWidth={3} />}
                      </div>
                      {/* Status dot */}
                      <div style={{
                        width: 8, height: 8, borderRadius: '50%', flexShrink: 0,
                        background: STATUS_DOTS[status],
                        boxShadow: `0 0 6px ${STATUS_DOTS[status]}`,
                      }} />
                      <span style={{ flex: 1, fontSize: '0.8rem', fontWeight: isChecked ? 600 : 400, color: isChecked ? 'var(--accent-text)' : 'var(--text-primary)' }}>
                        {status}
                      </span>
                      <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', background: 'var(--bg-subtle)', padding: '1px 6px', borderRadius: '6px' }}>
                        {count}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div style={{ height: '1px', background: 'var(--border-subtle)', margin: '0 -4px 18px' }} />

            {/* ── Member Filter ─────────────────────────────────── */}
            <div>
              <p style={{
                margin: '0 0 8px', fontSize: '0.65rem', fontWeight: 700,
                color: 'var(--text-muted)', letterSpacing: '0.07em', textTransform: 'uppercase',
              }}>
                Assignee
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                {users.map((user) => {
                  const isChecked = filters.memberIds.includes(user.id);
                  const count = tasks.filter(t => t.assigneeId === user.id).length;
                  return (
                    <motion.button
                      key={user.id}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleFilterMember(user.id)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '10px',
                        width: '100%', padding: '6px 10px', borderRadius: '9px',
                        border: 'none', textAlign: 'left', cursor: 'pointer',
                        background: isChecked ? 'var(--accent-light)' : 'transparent',
                      }}
                      onMouseEnter={e => { if (!isChecked) e.currentTarget.style.background = 'var(--bg-subtle)'; }}
                      onMouseLeave={e => { if (!isChecked) e.currentTarget.style.background = 'transparent'; }}
                    >
                      {/* Custom checkbox */}
                      <div style={{
                        width: 16, height: 16, borderRadius: '4px', flexShrink: 0,
                        border: isChecked ? 'none' : '1.5px solid var(--border-input)',
                        background: isChecked ? 'var(--accent)' : 'transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'all 0.15s',
                      }}>
                        {isChecked && <Check size={10} color="#fff" strokeWidth={3} />}
                      </div>
                      <Avatar user={user} size={24} ring={isChecked} />
                      <span style={{ flex: 1, fontSize: '0.8rem', fontWeight: isChecked ? 600 : 400, color: isChecked ? 'var(--accent-text)' : 'var(--text-primary)' }}>
                        {user.name}
                      </span>
                      <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', background: 'var(--bg-subtle)', padding: '1px 6px', borderRadius: '6px' }}>
                        {count}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
