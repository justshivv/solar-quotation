import React from 'react';

export function Skeleton({ width = '100%', height = 16, borderRadius = 8, style = {} }) {
  return (
    <span
      className="skeleton"
      style={{ display: 'block', width, height, borderRadius, flexShrink: 0, ...style }}
    />
  );
}

export function SkeletonCard({ children, style = {} }) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: 16,
      border: '1px solid #EDF2F7',
      padding: '22px 24px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
      ...style,
    }}>
      {children}
    </div>
  );
}

export function SkeletonRow({ cols = 4, style = {} }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center',
      padding: '14px 20px', gap: 16,
      borderBottom: '1px solid #f8fafc',
      ...style,
    }}>
      <Skeleton width={32} height={32} borderRadius={8} />
      {Array.from({ length: cols - 1 }).map((_, i) => (
        <Skeleton key={i} height={13} borderRadius={6}
          style={{ flex: i === 0 ? 2 : 1 }}
        />
      ))}
    </div>
  );
}
