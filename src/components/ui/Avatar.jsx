import React, { useState } from 'react';

export default function Avatar({ user, size = 32, showTooltip = false, ring = false }) {
  const [imgError, setImgError] = useState(false);

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  const colors = ['#7c3aed', '#2563eb', '#059669', '#d97706', '#dc2626', '#0891b2'];
  const colorIndex = user?.id ? user.id.charCodeAt(user.id.length - 1) % colors.length : 0;
  const bgColor = colors[colorIndex];

  const style = {
    width: size,
    height: size,
    borderRadius: '50%',
    flexShrink: 0,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: size * 0.35,
    fontWeight: 700,
    background: bgColor,
    color: '#fff',
    border: ring ? '2px solid rgba(124,58,237,0.6)' : '2px solid rgba(99,120,180,0.2)',
    position: 'relative',
    cursor: showTooltip ? 'default' : 'auto',
  };

  return (
    <div style={style} title={showTooltip ? user?.name : undefined}>
      {user?.avatar && !imgError ? (
        <img
          src={user.avatar}
          alt={user.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={() => setImgError(true)}
        />
      ) : (
        <span style={{ lineHeight: 1 }}>{initials}</span>
      )}
    </div>
  );
}

export function AvatarGroup({ users = [], max = 3, size = 28 }) {
  const visible = users.slice(0, max);
  const overflow = users.length - max;

  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      {visible.map((user, i) => (
        <div key={user.id} style={{ marginLeft: i === 0 ? 0 : -8, zIndex: visible.length - i }}>
          <Avatar user={user} size={size} showTooltip ring />
        </div>
      ))}
      {overflow > 0 && (
        <div
          style={{
            width: size,
            height: size,
            borderRadius: '50%',
            background: 'rgba(124,58,237,0.2)',
            border: '2px solid rgba(124,58,237,0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: size * 0.32,
            fontWeight: 700,
            color: '#a78bfa',
            marginLeft: -8,
            flexShrink: 0,
          }}
        >
          +{overflow}
        </div>
      )}
    </div>
  );
}
