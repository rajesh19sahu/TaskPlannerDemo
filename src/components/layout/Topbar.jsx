import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search, Bell, Plus, UserPlus, Filter, ChevronDown,
  LayoutGrid, List, Sliders, RefreshCw,
} from 'lucide-react';
import { useTaskContext } from '../../context/TaskContext';
import Avatar from '../ui/Avatar';

export default function Topbar() {
  const { openModal, tasks, users } = useTaskContext();
  const [searchFocused, setSearchFocused] = useState(false);
  const [search, setSearch] = useState('');

  const inProgressCount = tasks.filter((t) => t.status === 'In Progress').length;

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', damping: 26, stiffness: 300 }}
      style={{
        height: 64,
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '0 24px',
        background: 'rgba(8,13,26,0.92)',
        borderBottom: '1px solid rgba(99,120,180,0.1)',
        backdropFilter: 'blur(20px)',
        zIndex: 20,
      }}
    >
      {/* Page Title */}
      <div style={{ marginRight: '4px' }}>
        <h1 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.02em' }}>
          Sprint Board
        </h1>
        <p style={{ margin: 0, fontSize: '0.68rem', color: '#475569' }}>
          <span style={{ color: '#fbbf24', fontWeight: 600 }}>{inProgressCount}</span> in progress
        </p>
      </div>

      {/* Search */}
      <div
        style={{
          flex: 1,
          maxWidth: 380,
          position: 'relative',
          marginLeft: 8,
        }}
      >
        <Search
          size={14}
          style={{
            position: 'absolute',
            left: 12,
            top: '50%',
            transform: 'translateY(-50%)',
            color: searchFocused ? '#7c3aed' : '#475569',
            transition: 'color 0.2s',
            pointerEvents: 'none',
          }}
        />
        <input
          id="topbar-search"
          type="text"
          placeholder="Search tasks, members..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          style={{
            width: '100%',
            padding: '8px 12px 8px 36px',
            borderRadius: '10px',
            border: searchFocused ? '1px solid rgba(124,58,237,0.5)' : '1px solid rgba(99,120,180,0.15)',
            background: searchFocused ? 'rgba(124,58,237,0.05)' : 'rgba(99,120,180,0.06)',
            color: '#f1f5f9',
            fontSize: '0.82rem',
            outline: 'none',
            boxShadow: searchFocused ? '0 0 0 3px rgba(124,58,237,0.12)' : 'none',
            transition: 'all 0.2s',
            fontFamily: 'Inter, sans-serif',
          }}
          placeholder="Search tasks, members..."
        />
        {search && (
          <kbd style={{
            position: 'absolute',
            right: 10,
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'rgba(99,120,180,0.12)',
            border: '1px solid rgba(99,120,180,0.2)',
            borderRadius: '4px',
            padding: '1px 6px',
            fontSize: '0.6rem',
            color: '#64748b',
          }}>ESC</kbd>
        )}
      </div>

      {/* Right side controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: 'auto' }}>

        {/* Filter button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 14px',
            borderRadius: '9px',
            border: '1px solid rgba(99,120,180,0.18)',
            background: 'rgba(99,120,180,0.07)',
            color: '#94a3b8',
            fontSize: '0.78rem',
            fontWeight: 500,
            cursor: 'pointer',
          }}
        >
          <Sliders size={13} />
          Filter
        </motion.button>

        {/* Notifications */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          style={{
            position: 'relative',
            width: 36,
            height: 36,
            borderRadius: '9px',
            border: '1px solid rgba(99,120,180,0.15)',
            background: 'rgba(99,120,180,0.07)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#94a3b8',
            cursor: 'pointer',
          }}
        >
          <Bell size={16} />
          <div
            style={{
              position: 'absolute',
              top: 7,
              right: 7,
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: '#ef4444',
              border: '1.5px solid #080d1a',
              boxShadow: '0 0 6px #ef4444',
            }}
          />
        </motion.button>

        {/* Add User button */}
        <motion.button
          id="open-create-user-modal"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => openModal('create_user')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
            padding: '8px 16px',
            borderRadius: '10px',
            border: '1px solid rgba(99,120,180,0.2)',
            background: 'rgba(99,120,180,0.08)',
            color: '#94a3b8',
            fontSize: '0.82rem',
            fontWeight: 500,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          <UserPlus size={14} />
          Add Member
        </motion.button>

        {/* Create Task CTA */}
        <motion.button
          id="open-create-task-modal"
          whileHover={{ scale: 1.03, boxShadow: '0 6px 24px rgba(124,58,237,0.4)' }}
          whileTap={{ scale: 0.97 }}
          onClick={() => openModal('create_task')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
            padding: '8px 18px',
            borderRadius: '10px',
            border: 'none',
            background: 'linear-gradient(135deg, #7c3aed, #5b21b6)',
            color: '#fff',
            fontSize: '0.82rem',
            fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 4px 16px rgba(124,58,237,0.3)',
            whiteSpace: 'nowrap',
          }}
        >
          <Plus size={15} />
          New Task
        </motion.button>
      </div>
    </motion.header>
  );
}
