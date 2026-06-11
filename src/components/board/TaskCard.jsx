import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare, Paperclip, ChevronDown, Calendar,
  CheckSquare, Trash2, MoreHorizontal
} from 'lucide-react';
import PriorityBadge from '../ui/PriorityBadge';
import Avatar from '../ui/Avatar';
import { useTaskContext } from '../../context/TaskContext';
import { STATUSES } from '../../data/mockData';

const STATUS_OPTIONS = Object.values(STATUSES);

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { type: 'spring', damping: 24, stiffness: 300 },
  },
  exit: {
    opacity: 0, x: -20, scale: 0.95,
    transition: { duration: 0.22, ease: 'easeIn' },
  },
};

export default function TaskCard({ task }) {
  const { users, changeStatus, reassignTask, deleteTask, getUserById } = useTaskContext();
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [showAssignMenu, setShowAssignMenu] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const assignee = getUserById(task.assigneeId);

  const subtaskPct = task.subtasks?.total > 0
    ? Math.round((task.subtasks.completed / task.subtasks.total) * 100) : 0;

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== STATUSES.DONE;

  const handleStatusChange = (status) => {
    changeStatus(task.id, status);
    setShowStatusMenu(false);
  };

  const handleReassign = (userId) => {
    reassignTask(task.id, userId);
    setShowAssignMenu(false);
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      layout
      layoutId={task.id}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ y: -3 }}
      style={{
        position: 'relative',
        background: isHovered
          ? 'linear-gradient(145deg, rgba(20,30,60,0.95) 0%, rgba(15,22,48,0.98) 100%)'
          : 'linear-gradient(145deg, rgba(13,20,40,0.85) 0%, rgba(10,15,32,0.90) 100%)',
        border: isHovered
          ? '1px solid rgba(124,58,237,0.45)'
          : '1px solid rgba(99,120,180,0.15)',
        borderRadius: '14px',
        padding: '16px',
        cursor: 'default',
        boxShadow: isHovered
          ? '0 0 0 1px rgba(124,58,237,0.2), 0 12px 36px rgba(0,0,0,0.5), 0 0 20px rgba(124,58,237,0.1)'
          : '0 2px 12px rgba(0,0,0,0.3)',
        transition: 'background 0.25s, border-color 0.25s, box-shadow 0.25s',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Top Row: Priority + Actions */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
        <PriorityBadge priority={task.priority} />
        <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
          {/* Delete */}
          <AnimatePresence>
            {isHovered && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => deleteTask(task.id)}
                title="Delete task"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#475569',
                  cursor: 'pointer',
                  padding: '4px',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#f87171')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#475569')}
              >
                <Trash2 size={13} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Title */}
      <h3
        style={{
          margin: '0 0 6px',
          fontSize: '0.88rem',
          fontWeight: 600,
          color: '#e2e8f0',
          lineHeight: 1.4,
          letterSpacing: '-0.01em',
        }}
      >
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p
          style={{
            margin: '0 0 12px',
            fontSize: '0.77rem',
            color: '#64748b',
            lineHeight: 1.5,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {task.description}
        </p>
      )}

      {/* Tags */}
      {task.tags?.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '12px' }}>
          {task.tags.map((tag) => (
            <span
              key={tag}
              style={{
                padding: '2px 8px',
                borderRadius: '4px',
                background: 'rgba(99,120,180,0.1)',
                border: '1px solid rgba(99,120,180,0.18)',
                color: '#94a3b8',
                fontSize: '0.65rem',
                fontWeight: 500,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Subtask Progress */}
      {task.subtasks?.total > 0 && (
        <div style={{ marginBottom: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#64748b', fontSize: '0.7rem' }}>
              <CheckSquare size={11} />
              <span>{task.subtasks.completed}/{task.subtasks.total} subtasks</span>
            </div>
            <span style={{ fontSize: '0.68rem', color: subtaskPct === 100 ? '#34d399' : '#94a3b8', fontWeight: 600 }}>
              {subtaskPct}%
            </span>
          </div>
          <div style={{ height: '3px', background: 'rgba(99,120,180,0.15)', borderRadius: '2px', overflow: 'hidden' }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${subtaskPct}%` }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
              style={{
                height: '100%',
                borderRadius: '2px',
                background: subtaskPct === 100
                  ? 'linear-gradient(90deg, #059669, #34d399)'
                  : 'linear-gradient(90deg, #7c3aed, #a78bfa)',
              }}
            />
          </div>
        </div>
      )}

      {/* Bottom Row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>

        {/* Due date */}
        {task.dueDate && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.68rem',
              color: isOverdue ? '#f87171' : '#64748b',
              fontWeight: isOverdue ? 600 : 400,
            }}
          >
            <Calendar size={10} />
            <span>{new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginLeft: 'auto' }}>
          {/* Comments */}
          {task.comments > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '3px', color: '#475569', fontSize: '0.68rem' }}>
              <MessageSquare size={11} />
              <span>{task.comments}</span>
            </div>
          )}

          {/* Status Selector */}
          <div style={{ position: 'relative' }}>
            <button
              id={`status-btn-${task.id}`}
              onClick={() => { setShowStatusMenu((v) => !v); setShowAssignMenu(false); }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '3px 8px',
                borderRadius: '6px',
                border: '1px solid rgba(99,120,180,0.18)',
                background: 'rgba(99,120,180,0.08)',
                color: '#94a3b8',
                fontSize: '0.65rem',
                fontWeight: 500,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'background 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(124,58,237,0.12)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(99,120,180,0.08)')}
            >
              <span>{task.status}</span>
              <ChevronDown size={10} />
            </button>
            <AnimatePresence>
              {showStatusMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    position: 'absolute',
                    bottom: '100%',
                    right: 0,
                    marginBottom: '6px',
                    background: 'rgba(10,15,35,0.98)',
                    border: '1px solid rgba(99,120,180,0.2)',
                    borderRadius: '10px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
                    overflow: 'hidden',
                    zIndex: 100,
                    minWidth: '130px',
                  }}
                >
                  {STATUS_OPTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => handleStatusChange(s)}
                      style={{
                        display: 'block',
                        width: '100%',
                        padding: '8px 14px',
                        background: s === task.status ? 'rgba(124,58,237,0.15)' : 'transparent',
                        border: 'none',
                        color: s === task.status ? '#a78bfa' : '#94a3b8',
                        fontSize: '0.75rem',
                        fontWeight: s === task.status ? 600 : 400,
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'background 0.15s',
                      }}
                      onMouseEnter={(e) => { if (s !== task.status) e.currentTarget.style.background = 'rgba(99,120,180,0.1)'; }}
                      onMouseLeave={(e) => { if (s !== task.status) e.currentTarget.style.background = 'transparent'; }}
                    >
                      {s}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Assignee Avatar + Dropdown */}
          <div style={{ position: 'relative' }}>
            <button
              id={`assign-btn-${task.id}`}
              onClick={() => { setShowAssignMenu((v) => !v); setShowStatusMenu(false); }}
              style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' }}
              title={assignee ? `Assigned to ${assignee.name}` : 'Unassigned – click to assign'}
            >
              <Avatar user={assignee || { id: 'none', name: '?' }} size={26} ring={!!assignee} />
            </button>
            <AnimatePresence>
              {showAssignMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    position: 'absolute',
                    bottom: '100%',
                    right: 0,
                    marginBottom: '6px',
                    background: 'rgba(10,15,35,0.98)',
                    border: '1px solid rgba(99,120,180,0.2)',
                    borderRadius: '10px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
                    overflow: 'hidden',
                    zIndex: 100,
                    minWidth: '170px',
                  }}
                >
                  <div style={{ padding: '8px 12px 6px', fontSize: '0.65rem', color: '#475569', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Reassign to
                  </div>
                  {users.map((u) => (
                    <button
                      key={u.id}
                      onClick={() => handleReassign(u.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        width: '100%',
                        padding: '7px 12px',
                        background: u.id === task.assigneeId ? 'rgba(124,58,237,0.15)' : 'transparent',
                        border: 'none',
                        color: u.id === task.assigneeId ? '#a78bfa' : '#94a3b8',
                        fontSize: '0.75rem',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'background 0.15s',
                      }}
                      onMouseEnter={(e) => { if (u.id !== task.assigneeId) e.currentTarget.style.background = 'rgba(99,120,180,0.1)'; }}
                      onMouseLeave={(e) => { if (u.id !== task.assigneeId) e.currentTarget.style.background = 'transparent'; }}
                    >
                      <Avatar user={u} size={20} />
                      <span style={{ fontWeight: u.id === task.assigneeId ? 600 : 400 }}>{u.name}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Click-away overlay for menus */}
      {(showStatusMenu || showAssignMenu) && (
        <div
          onClick={() => { setShowStatusMenu(false); setShowAssignMenu(false); }}
          style={{ position: 'fixed', inset: 0, zIndex: 99 }}
        />
      )}
    </motion.div>
  );
}
