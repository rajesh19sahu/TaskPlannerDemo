import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare, ChevronDown, Calendar,
  CheckSquare, Trash2, GripVertical,
} from 'lucide-react';
import { useDraggable } from '@dnd-kit/core';
import PriorityBadge from '../ui/PriorityBadge';
import Avatar from '../ui/Avatar';
import { useTaskContext } from '../../context/TaskContext';
import { STATUSES } from '../../data/mockData';

const STATUS_OPTIONS = Object.values(STATUSES);

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', damping: 24, stiffness: 300 } },
  exit: { opacity: 0, x: -20, scale: 0.95, transition: { duration: 0.22, ease: 'easeIn' } },
};

export default function TaskCard({ task, isOverlay }) {
  const { users, changeStatus, reassignTask, deleteTask, getUserById } = useTaskContext();
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [showAssignMenu, setShowAssignMenu] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Drag setup
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: task.id });

  const dragStyle = transform
    ? { transform: `translate3d(${transform.x}px,${transform.y}px,0)` }
    : {};

  const assignee = getUserById(task.assigneeId);
  const subtaskPct = task.subtasks?.total > 0
    ? Math.round((task.subtasks.completed / task.subtasks.total) * 100) : 0;
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== STATUSES.DONE;

  return (
    <motion.div
      ref={isOverlay ? undefined : setNodeRef}
      variants={isOverlay ? undefined : cardVariants}
      initial={isOverlay ? undefined : 'hidden'}
      animate={isOverlay ? undefined : 'visible'}
      exit={isOverlay ? undefined : 'exit'}
      layout={!isDragging}
      layoutId={isOverlay ? undefined : task.id}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={isDragging ? undefined : { y: -3 }}
      style={{
        ...dragStyle,
        position: 'relative',
        background: isHovered ? 'var(--bg-card-hover)' : 'var(--bg-card)',
        border: isHovered ? '1px solid var(--border-hover)' : '1px solid var(--border-card)',
        borderRadius: '14px',
        padding: '16px',
        cursor: isDragging ? 'grabbing' : 'default',
        boxShadow: isDragging
          ? '0 20px 60px rgba(0,0,0,0.45), 0 0 30px var(--accent-light)'
          : isHovered
            ? 'var(--shadow-hover), 0 0 20px var(--accent-light)'
            : 'var(--shadow-card)',
        backdropFilter: 'blur(12px)',
        opacity: isDragging && !isOverlay ? 0.35 : 1,
        zIndex: isDragging ? 999 : 'auto',
      }}
    >
      {/* Top Row: Priority + Drag Handle + Delete */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
        <PriorityBadge priority={task.priority} />
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {/* Drag Handle — visible on hover */}
          <AnimatePresence>
            {(isHovered || isDragging) && !isOverlay && (
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                {...listeners} {...attributes}
                style={{
                  cursor: isDragging ? 'grabbing' : 'grab',
                  color: 'var(--text-muted)', padding: '2px 4px', borderRadius: '5px',
                  display: 'flex', alignItems: 'center',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-text)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                title="Drag to move"
              >
                <GripVertical size={14} />
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {isHovered && !isDragging && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => deleteTask(task.id)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px', borderRadius: '6px', display: 'flex', alignItems: 'center' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#f87171')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
              >
                <Trash2 size={13} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Title */}
      <h3 style={{ margin: '0 0 6px', fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.4, letterSpacing: '-0.01em' }}>
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p style={{
          margin: '0 0 12px', fontSize: '0.77rem', color: 'var(--text-muted)', lineHeight: 1.5,
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>
          {task.description}
        </p>
      )}

      {/* Tags */}
      {task.tags?.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '12px' }}>
          {task.tags.map((tag) => (
            <span key={tag} style={{
              padding: '2px 8px', borderRadius: '4px',
              background: 'var(--bg-subtle)', border: '1px solid var(--border-card)',
              color: 'var(--text-secondary)', fontSize: '0.65rem', fontWeight: 500,
            }}>
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Progress Bar */}
      {task.subtasks?.total > 0 && (
        <div style={{ marginBottom: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--text-muted)', fontSize: '0.7rem' }}>
              <CheckSquare size={11} />
              <span>{task.subtasks.completed}/{task.subtasks.total} subtasks</span>
            </div>
            <span style={{ fontSize: '0.68rem', color: subtaskPct === 100 ? '#34d399' : 'var(--text-secondary)', fontWeight: 600 }}>
              {subtaskPct}%
            </span>
          </div>
          <div style={{ height: '3px', background: 'var(--progress-track)', borderRadius: '2px', overflow: 'hidden' }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${subtaskPct}%` }}
              transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
              style={{
                height: '100%', borderRadius: '2px',
                background: subtaskPct === 100
                  ? 'linear-gradient(90deg,#059669,#34d399)'
                  : 'var(--gradient-btn)',
              }}
            />
          </div>
        </div>
      )}

      {/* Bottom Row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        {task.dueDate && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.68rem', color: isOverdue ? '#f87171' : 'var(--text-muted)', fontWeight: isOverdue ? 600 : 400 }}>
            <Calendar size={10} />
            <span>{new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginLeft: 'auto' }}>
          {task.comments > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '3px', color: 'var(--text-muted)', fontSize: '0.68rem' }}>
              <MessageSquare size={11} /><span>{task.comments}</span>
            </div>
          )}

          {/* Status Selector */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => { setShowStatusMenu((v) => !v); setShowAssignMenu(false); }}
              style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                padding: '3px 8px', borderRadius: '6px',
                border: '1px solid var(--border-card)',
                background: 'var(--bg-subtle)',
                color: 'var(--text-secondary)',
                fontSize: '0.65rem', fontWeight: 500, cursor: 'pointer', whiteSpace: 'nowrap',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--accent-light)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--bg-subtle)')}
            >
              <span>{task.status}</span><ChevronDown size={10} />
            </button>
            <AnimatePresence>
              {showStatusMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    position: 'absolute', bottom: '100%', right: 0, marginBottom: '6px',
                    background: 'var(--bg-elevated)', border: '1px solid var(--border-card)',
                    borderRadius: '10px', boxShadow: 'var(--shadow-elevated)',
                    overflow: 'hidden', zIndex: 100, minWidth: '130px',
                  }}
                >
                  {STATUS_OPTIONS.map((s) => (
                    <button key={s}
                      onClick={() => { changeStatus(task.id, s); setShowStatusMenu(false); }}
                      style={{
                        display: 'block', width: '100%', padding: '8px 14px',
                        background: s === task.status ? 'var(--accent-light)' : 'transparent',
                        border: 'none',
                        color: s === task.status ? 'var(--accent-text)' : 'var(--text-secondary)',
                        fontSize: '0.75rem', fontWeight: s === task.status ? 600 : 400,
                        cursor: 'pointer', textAlign: 'left',
                      }}
                      onMouseEnter={(e) => { if (s !== task.status) e.currentTarget.style.background = 'var(--bg-subtle)'; }}
                      onMouseLeave={(e) => { if (s !== task.status) e.currentTarget.style.background = 'transparent'; }}
                    >
                      {s}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Assignee */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => { setShowAssignMenu((v) => !v); setShowStatusMenu(false); }}
              style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex' }}
              title={assignee ? `Assigned to ${assignee.name}` : 'Unassigned'}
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
                    position: 'absolute', bottom: '100%', right: 0, marginBottom: '6px',
                    background: 'var(--bg-elevated)', border: '1px solid var(--border-card)',
                    borderRadius: '10px', boxShadow: 'var(--shadow-elevated)',
                    overflow: 'hidden', zIndex: 100, minWidth: '170px',
                  }}
                >
                  <div style={{ padding: '8px 12px 6px', fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Reassign to
                  </div>
                  {users.map((u) => (
                    <button key={u.id}
                      onClick={() => { reassignTask(task.id, u.id); setShowAssignMenu(false); }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '8px',
                        width: '100%', padding: '7px 12px',
                        background: u.id === task.assigneeId ? 'var(--accent-light)' : 'transparent',
                        border: 'none',
                        color: u.id === task.assigneeId ? 'var(--accent-text)' : 'var(--text-secondary)',
                        fontSize: '0.75rem', cursor: 'pointer', textAlign: 'left',
                      }}
                      onMouseEnter={(e) => { if (u.id !== task.assigneeId) e.currentTarget.style.background = 'var(--bg-subtle)'; }}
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

      {(showStatusMenu || showAssignMenu) && (
        <div onClick={() => { setShowStatusMenu(false); setShowAssignMenu(false); }}
          style={{ position: 'fixed', inset: 0, zIndex: 99 }} />
      )}
    </motion.div>
  );
}
