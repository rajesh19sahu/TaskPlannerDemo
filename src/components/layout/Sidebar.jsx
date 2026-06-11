import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, Settings, Zap, ChevronRight,
  FolderKanban, BarChart3, Bell, Star, Archive,
} from 'lucide-react';
import { useTaskContext } from '../../context/TaskContext';
import Avatar from '../ui/Avatar';

const NAV_ITEMS = [
  { id: 'board', icon: LayoutDashboard, label: 'Board', active: true },
  { id: 'analytics', icon: BarChart3, label: 'Analytics', active: false },
  { id: 'members', icon: Users, label: 'Members', active: false },
  { id: 'starred', icon: Star, label: 'Starred', active: false },
  { id: 'archive', icon: Archive, label: 'Archive', active: false },
  { id: 'settings', icon: Settings, label: 'Settings', active: false },
];

const PROJECTS = [
  { id: 'p1', name: 'TaskFlow v2.0', color: '#7c3aed', tasks: 7 },
  { id: 'p2', name: 'Mobile App', color: '#0891b2', tasks: 3 },
  { id: 'p3', name: 'API Infra', color: '#059669', tasks: 5 },
];

export default function Sidebar() {
  const { users, tasks, openModal } = useTaskContext();
  const [activeNav, setActiveNav] = useState('board');

  const doneCount = tasks.filter((t) => t.status === 'Done').length;
  const totalCount = tasks.length;
  const completionPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  return (
    <motion.aside
      initial={{ x: -280, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: 'spring', damping: 28, stiffness: 300, delay: 0.05 }}
      style={{
        width: 240,
        flexShrink: 0,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: 'rgba(8,13,26,0.95)',
        borderRight: '1px solid rgba(99,120,180,0.1)',
        backdropFilter: 'blur(20px)',
        zIndex: 10,
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
    >
      {/* Logo */}
      <div style={{ padding: '24px 20px 20px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #7c3aed, #5b21b6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(124,58,237,0.4)',
            }}
          >
            <Zap size={18} color="#fff" fill="#fff" />
          </div>
          <div>
            <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.02em' }}>
              TaskFlow
            </div>
            <div style={{ fontSize: '0.65rem', color: '#64748b', fontWeight: 500, marginTop: '1px' }}>
              Pro Workspace
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: 'rgba(99,120,180,0.08)', margin: '0 16px', flexShrink: 0 }} />

      {/* Navigation */}
      <nav style={{ padding: '12px 10px', flexShrink: 0 }}>
        <p style={{ fontSize: '0.62rem', color: '#334155', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 6px 8px' }}>
          Navigation
        </p>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeNav === item.id;
          return (
            <motion.button
              key={item.id}
              whileHover={{ x: 3 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveNav(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                width: '100%',
                padding: '8px 10px',
                borderRadius: '9px',
                border: 'none',
                background: isActive ? 'rgba(124,58,237,0.15)' : 'transparent',
                color: isActive ? '#a78bfa' : '#64748b',
                fontSize: '0.82rem',
                fontWeight: isActive ? 600 : 400,
                cursor: 'pointer',
                textAlign: 'left',
                marginBottom: '2px',
                transition: 'background 0.2s, color 0.2s',
                position: 'relative',
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '3px',
                    height: '20px',
                    borderRadius: '2px',
                    background: '#7c3aed',
                    boxShadow: '0 0 8px rgba(124,58,237,0.6)',
                  }}
                />
              )}
              <Icon size={16} />
              {item.label}
            </motion.button>
          );
        })}
      </nav>

      {/* Divider */}
      <div style={{ height: '1px', background: 'rgba(99,120,180,0.08)', margin: '4px 16px 12px', flexShrink: 0 }} />

      {/* Projects */}
      <div style={{ padding: '0 10px', flexShrink: 0 }}>
        <p style={{ fontSize: '0.62rem', color: '#334155', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 6px 8px' }}>
          Projects
        </p>
        {PROJECTS.map((project) => (
          <motion.button
            key={project.id}
            whileHover={{ x: 3 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              width: '100%',
              padding: '7px 10px',
              borderRadius: '9px',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              marginBottom: '2px',
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(99,120,180,0.06)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: project.color,
                flexShrink: 0,
                boxShadow: `0 0 6px ${project.color}`,
              }}
            />
            <span style={{ fontSize: '0.8rem', color: '#94a3b8', fontWeight: 400, flex: 1, textAlign: 'left' }}>
              {project.name}
            </span>
            <span
              style={{
                fontSize: '0.65rem',
                color: '#475569',
                background: 'rgba(99,120,180,0.1)',
                padding: '1px 6px',
                borderRadius: '6px',
                fontWeight: 500,
              }}
            >
              {project.tasks}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: 'rgba(99,120,180,0.08)', margin: '12px 16px', flexShrink: 0 }} />

      {/* Team Members */}
      <div style={{ padding: '0 10px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '0 0 8px 8px' }}>
          <p style={{ fontSize: '0.62rem', color: '#334155', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', margin: 0 }}>
            Team ({users.length})
          </p>
          <button
            onClick={() => openModal('create_user')}
            style={{
              fontSize: '0.65rem',
              color: '#7c3aed',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600,
              padding: '2px 6px',
              borderRadius: '4px',
              transition: 'background 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(124,58,237,0.1)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
          >
            + Add
          </button>
        </div>
        <AnimatePresence>
          {users.slice(0, 6).map((user) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '5px 8px',
                borderRadius: '8px',
                marginBottom: '2px',
                cursor: 'default',
                transition: 'background 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(99,120,180,0.06)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              <Avatar user={user} size={26} showTooltip />
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <div style={{ fontSize: '0.77rem', color: '#cbd5e1', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {user.name}
                </div>
                <div style={{ fontSize: '0.65rem', color: '#475569', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {user.role}
                </div>
              </div>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 6px #22c55e', flexShrink: 0 }} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Completion Progress */}
      <div style={{ margin: 'auto 10px 16px', flexShrink: 0 }}>
        <div
          style={{
            padding: '14px',
            borderRadius: '12px',
            background: 'rgba(124,58,237,0.07)',
            border: '1px solid rgba(124,58,237,0.15)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.72rem', color: '#94a3b8', fontWeight: 500 }}>Sprint Progress</span>
            <span style={{ fontSize: '0.72rem', color: '#a78bfa', fontWeight: 700 }}>{completionPct}%</span>
          </div>
          <div style={{ height: '5px', background: 'rgba(99,120,180,0.12)', borderRadius: '3px', overflow: 'hidden' }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${completionPct}%` }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
              style={{
                height: '100%',
                borderRadius: '3px',
                background: 'linear-gradient(90deg, #7c3aed, #a78bfa)',
                boxShadow: '0 0 8px rgba(124,58,237,0.5)',
              }}
            />
          </div>
          <p style={{ margin: '8px 0 0', fontSize: '0.68rem', color: '#475569' }}>
            {doneCount} of {totalCount} tasks completed
          </p>
        </div>
      </div>
    </motion.aside>
  );
}
