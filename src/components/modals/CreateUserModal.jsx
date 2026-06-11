import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, UserPlus } from 'lucide-react';
import ModalWrapper from './ModalWrapper';
import { useTaskContext } from '../../context/TaskContext';
import Avatar from '../ui/Avatar';

const fieldStyle = { display: 'flex', flexDirection: 'column', gap: '6px' };
const labelStyle = { fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.04em', textTransform: 'uppercase' };

const AVATAR_SEEDS = ['Felix', 'Lily', 'Max', 'Zoe', 'Leo', 'Nina', 'Sam', 'Mia', 'Kai', 'Aria'];
const BG_COLORS = ['b6e3f4', 'c0aede', 'd1f4d0', 'ffd5dc', 'ffd700', 'b0e0e6'];

const ROLES = ['Product Designer', 'Frontend Dev', 'Backend Engineer', 'Senior Engineer', 'Tech Lead', 'Product Manager', 'QA Engineer', 'DevOps Engineer', 'Data Scientist'];

export default function CreateUserModal() {
  const { modal, closeModal, addUser } = useTaskContext();
  const isOpen = modal === 'create_user';

  const randomSeed = AVATAR_SEEDS[Math.floor(Math.random() * AVATAR_SEEDS.length)];
  const randomBg = BG_COLORS[Math.floor(Math.random() * BG_COLORS.length)];

  const [form, setForm] = useState({ name: '', email: '', role: 'Frontend Dev', avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${randomSeed}&backgroundColor=${randomBg}` });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: null }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      addUser({ id: `u-${Date.now()}`, ...form, avatar: form.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${form.name}&backgroundColor=b6e3f4` });
      setForm({ name: '', email: '', role: 'Frontend Dev', avatar: '' });
      setLoading(false);
      closeModal();
    }, 500);
  };

  const handleClose = () => { setForm({ name: '', email: '', role: 'Frontend Dev', avatar: '' }); setErrors({}); closeModal(); };

  return (
    <ModalWrapper isOpen={isOpen} onClose={handleClose} title="Add Team Member" subtitle="Create a new user profile" maxWidth={480}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* Avatar Preview */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', borderRadius: '12px', background: 'var(--accent-light)', border: '1px solid var(--accent-glow)' }}>
          <Avatar user={{ id: 'preview', name: form.name || '?', avatar: form.avatar }} size={56} ring />
          <div>
            <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>{form.name || 'New Member'}</p>
            <p style={{ margin: '2px 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>{form.role}</p>
          </div>
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Full Name <span style={{ color: '#f87171' }}>*</span></label>
          <input id="user-name" className="premium-input" type="text" placeholder="e.g. Sarah Johnson" value={form.name} onChange={(e) => handleChange('name', e.target.value)} autoFocus />
          {errors.name && <span style={{ fontSize: '0.72rem', color: '#f87171' }}>{errors.name}</span>}
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Email <span style={{ color: '#f87171' }}>*</span></label>
          <input id="user-email" className="premium-input" type="email" placeholder="sarah@company.io" value={form.email} onChange={(e) => handleChange('email', e.target.value)} />
          {errors.email && <span style={{ fontSize: '0.72rem', color: '#f87171' }}>{errors.email}</span>}
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Role</label>
          <select id="user-role" className="premium-input" value={form.role} onChange={(e) => handleChange('role', e.target.value)}>
            {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Avatar URL (optional)</label>
          <input id="user-avatar" className="premium-input" type="url" placeholder="https://..." value={form.avatar} onChange={(e) => handleChange('avatar', e.target.value)} />
          <span style={{ fontSize: '0.7rem', color: 'var(--text-faint)' }}>Leave blank to use the auto-generated avatar above</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '4px' }}>
          <button type="button" onClick={handleClose} style={{ padding: '10px 20px', borderRadius: '10px', border: '1px solid var(--border-card)', background: 'transparent', color: 'var(--text-secondary)', fontSize: '0.85rem', fontWeight: 500, cursor: 'pointer' }}>
            Cancel
          </button>
          <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} disabled={loading}
            style={{ padding: '10px 24px', borderRadius: '10px', border: 'none', background: loading ? 'var(--accent-light)' : 'var(--gradient-btn)', color: loading ? 'var(--accent-text)' : '#fff', fontSize: '0.85rem', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 16px var(--accent-glow)' }}>
            {loading ? <Loader2 size={15} /> : <UserPlus size={15} />}
            {loading ? 'Adding...' : 'Add Member'}
          </motion.button>
        </div>
      </form>
    </ModalWrapper>
  );
}
