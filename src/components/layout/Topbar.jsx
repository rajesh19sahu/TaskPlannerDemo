import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Bell, Plus, UserPlus, X } from 'lucide-react';
import { useTaskContext } from '../../context/TaskContext';
import ThemePicker from '../ui/ThemePicker';
import FilterDropdown from '../ui/FilterDropdown';

export default function Topbar() {
  const { openModal, tasks, hasActiveFilters, clearFilters } = useTaskContext();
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
        background: 'var(--bg-surface)',
        borderBottom: '1px solid var(--border-subtle)',
        backdropFilter: 'blur(20px)',
        zIndex: 20,
      }}
    >
      {/* Page Title */}
      <div style={{ marginRight: '4px' }}>
        <h1 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
          Sprint Board
        </h1>
        <p style={{ margin: 0, fontSize: '0.68rem', color: 'var(--text-muted)' }}>
          <span style={{ color: '#fbbf24', fontWeight: 600 }}>{inProgressCount}</span> in progress
        </p>
      </div>

      {/* Search */}
      <div style={{ flex: 1, maxWidth: 340, position: 'relative', marginLeft: 8 }}>
        <Search
          size={14}
          style={{
            position: 'absolute', left: 12, top: '50%',
            transform: 'translateY(-50%)',
            color: searchFocused ? 'var(--accent)' : 'var(--text-muted)',
            transition: 'color 0.2s', pointerEvents: 'none',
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
            border: searchFocused ? '1px solid var(--border-focus)' : '1px solid var(--border-subtle)',
            background: searchFocused ? 'var(--accent-light)' : 'var(--bg-subtle)',
            color: 'var(--text-primary)',
            fontSize: '0.82rem',
            outline: 'none',
            boxShadow: searchFocused ? '0 0 0 3px var(--accent-light)' : 'none',
            fontFamily: 'Inter, sans-serif',
          }}
        />
      </div>

      {/* Right Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: 'auto' }}>

        {/* Active filter clear chip */}
        {hasActiveFilters && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            onClick={clearFilters}
            style={{
              display: 'flex', alignItems: 'center', gap: '5px',
              padding: '6px 12px', borderRadius: '8px',
              border: '1px solid var(--border-hover)',
              background: 'var(--accent-light)',
              color: 'var(--accent-text)',
              fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer',
            }}
          >
            <X size={12} /> Clear Filters
          </motion.button>
        )}

        {/* Multiselect Filter Dropdown */}
        <FilterDropdown />

        {/* Theme Picker */}
        <ThemePicker />

        {/* Notification Bell */}
        <motion.button
          whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
          style={{
            position: 'relative', width: 36, height: 36, borderRadius: '9px',
            border: '1px solid var(--border-subtle)',
            background: 'var(--bg-subtle)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--text-secondary)', cursor: 'pointer',
          }}
        >
          <Bell size={16} />
          <div style={{
            position: 'absolute', top: 7, right: 7,
            width: 7, height: 7, borderRadius: '50%',
            background: '#ef4444',
            border: '1.5px solid var(--bg-base)',
            boxShadow: '0 0 6px #ef4444',
          }} />
        </motion.button>

        {/* Add Member */}
        <motion.button
          id="open-create-user-modal"
          whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          onClick={() => openModal('create_user')}
          style={{
            display: 'flex', alignItems: 'center', gap: '7px',
            padding: '8px 16px', borderRadius: '10px',
            border: '1px solid var(--border-subtle)',
            background: 'var(--bg-subtle)',
            color: 'var(--text-secondary)',
            fontSize: '0.82rem', fontWeight: 500, cursor: 'pointer', whiteSpace: 'nowrap',
          }}
        >
          <UserPlus size={14} /> Add Member
        </motion.button>

        {/* New Task CTA */}
        <motion.button
          id="open-create-task-modal"
          whileHover={{ scale: 1.03, boxShadow: '0 6px 24px var(--accent-glow)' }}
          whileTap={{ scale: 0.97 }}
          onClick={() => openModal('create_task')}
          style={{
            display: 'flex', alignItems: 'center', gap: '7px',
            padding: '8px 18px', borderRadius: '10px',
            border: 'none',
            background: 'var(--gradient-btn)',
            color: '#fff',
            fontSize: '0.82rem', fontWeight: 600,
            cursor: 'pointer',
            boxShadow: '0 4px 16px var(--accent-glow)',
            whiteSpace: 'nowrap',
          }}
        >
          <Plus size={15} /> New Task
        </motion.button>
      </div>
    </motion.header>
  );
}
