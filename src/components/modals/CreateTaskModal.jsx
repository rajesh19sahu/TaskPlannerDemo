import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Plus, Tag } from 'lucide-react';
import ModalWrapper from './ModalWrapper';
import { useTaskContext } from '../../context/TaskContext';
import { STATUSES, PRIORITIES } from '../../data/mockData';

const fieldStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
};

const labelStyle = {
  fontSize: '0.75rem',
  fontWeight: 600,
  color: '#94a3b8',
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
};

const TAGS_PRESETS = ['Frontend', 'Backend', 'Design', 'UX', 'API', 'Security', 'Mobile', 'Analytics', 'DevOps'];

export default function CreateTaskModal() {
  const { modal, closeModal, addTask, users } = useTaskContext();
  const isOpen = modal === 'create_task';

  const [form, setForm] = useState({
    title: '',
    description: '',
    status: STATUSES.TODO,
    priority: PRIORITIES.MEDIUM,
    assigneeId: '',
    dueDate: '',
    tags: [],
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: null }));
  };

  const toggleTag = (tag) => {
    setForm((f) => ({
      ...f,
      tags: f.tags.includes(tag) ? f.tags.filter((t) => t !== tag) : [...f.tags, tag],
    }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Task title is required';
    if (form.title.trim().length < 3) errs.title = 'Title must be at least 3 characters';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setLoading(true);
    setTimeout(() => {
      addTask({
        id: `task-${Date.now()}`,
        ...form,
        createdAt: new Date().toISOString(),
        subtasks: { total: 0, completed: 0 },
        comments: 0,
      });
      setForm({ title: '', description: '', status: STATUSES.TODO, priority: PRIORITIES.MEDIUM, assigneeId: '', dueDate: '', tags: [] });
      setLoading(false);
      closeModal();
    }, 500);
  };

  const handleClose = () => {
    setForm({ title: '', description: '', status: STATUSES.TODO, priority: PRIORITIES.MEDIUM, assigneeId: '', dueDate: '', tags: [] });
    setErrors({});
    closeModal();
  };

  return (
    <ModalWrapper isOpen={isOpen} onClose={handleClose} title="Create New Task" subtitle="Add a task to your board">
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* Title */}
        <div style={fieldStyle}>
          <label style={labelStyle}>Task Title <span style={{ color: '#f87171' }}>*</span></label>
          <input
            id="task-title"
            className="premium-input"
            type="text"
            placeholder="e.g. Redesign landing page hero section"
            value={form.title}
            onChange={(e) => handleChange('title', e.target.value)}
            autoFocus
          />
          {errors.title && <span style={{ fontSize: '0.72rem', color: '#f87171' }}>{errors.title}</span>}
        </div>

        {/* Description */}
        <div style={fieldStyle}>
          <label style={labelStyle}>Description</label>
          <textarea
            id="task-description"
            className="premium-input"
            placeholder="Add a detailed description of the task..."
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
            rows={3}
            style={{ resize: 'vertical', minHeight: '80px' }}
          />
        </div>

        {/* Status + Priority row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div style={fieldStyle}>
            <label style={labelStyle}>Status</label>
            <select
              id="task-status"
              className="premium-input"
              value={form.status}
              onChange={(e) => handleChange('status', e.target.value)}
            >
              {Object.values(STATUSES).map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Priority</label>
            <select
              id="task-priority"
              className="premium-input"
              value={form.priority}
              onChange={(e) => handleChange('priority', e.target.value)}
            >
              {Object.values(PRIORITIES).map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Assignee + Due Date row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div style={fieldStyle}>
            <label style={labelStyle}>Assignee</label>
            <select
              id="task-assignee"
              className="premium-input"
              value={form.assigneeId}
              onChange={(e) => handleChange('assigneeId', e.target.value)}
            >
              <option value="">Unassigned</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>
          </div>
          <div style={fieldStyle}>
            <label style={labelStyle}>Due Date</label>
            <input
              id="task-due-date"
              className="premium-input"
              type="date"
              value={form.dueDate}
              onChange={(e) => handleChange('dueDate', e.target.value)}
              style={{ colorScheme: 'dark' }}
            />
          </div>
        </div>

        {/* Tags */}
        <div style={fieldStyle}>
          <label style={{ ...labelStyle, display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Tag size={11} /> Tags
          </label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {TAGS_PRESETS.map((tag) => {
              const active = form.tags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  style={{
                    padding: '4px 12px',
                    borderRadius: '20px',
                    border: active ? '1px solid rgba(124,58,237,0.6)' : '1px solid rgba(99,120,180,0.2)',
                    background: active ? 'rgba(124,58,237,0.18)' : 'rgba(99,120,180,0.08)',
                    color: active ? '#a78bfa' : '#64748b',
                    fontSize: '0.72rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                  }}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '4px' }}>
          <button
            type="button"
            onClick={handleClose}
            style={{
              padding: '10px 20px',
              borderRadius: '10px',
              border: '1px solid rgba(99,120,180,0.2)',
              background: 'transparent',
              color: '#94a3b8',
              fontSize: '0.85rem',
              fontWeight: 500,
              cursor: 'pointer',
              transition: 'background 0.2s',
            }}
          >
            Cancel
          </button>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            disabled={loading}
            style={{
              padding: '10px 24px',
              borderRadius: '10px',
              border: 'none',
              background: loading ? 'rgba(124,58,237,0.5)' : 'linear-gradient(135deg, #7c3aed, #5b21b6)',
              color: '#fff',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 4px 16px rgba(124,58,237,0.3)',
            }}
          >
            {loading ? <Loader2 size={15} className="animate-spin" /> : <Plus size={15} />}
            {loading ? 'Creating...' : 'Create Task'}
          </motion.button>
        </div>
      </form>
    </ModalWrapper>
  );
}
