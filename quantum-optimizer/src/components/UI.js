import React from 'react';

export function SectionLabel({ children }) {
  return (
    <div style={{
      fontFamily: 'var(--font-mono)',
      fontSize: '0.68rem',
      letterSpacing: '0.22em',
      color: 'var(--accent)',
      textTransform: 'uppercase',
      marginBottom: '0.9rem',
      opacity: 0.85,
    }}>
      // {children}
    </div>
  );
}

export function PageWrapper({ children }) {
  return (
    <div style={{
      position: 'relative',
      zIndex: 1,
      minHeight: '100vh',
      paddingTop: '80px',
    }}>
      {children}
    </div>
  );
}

export function Container({ children, style = {} }) {
  return (
    <div style={{
      maxWidth: '1100px',
      margin: '0 auto',
      padding: '0 2.5rem',
      ...style,
    }}>
      {children}
    </div>
  );
}

export function Badge({ children, color = 'var(--accent)' }) {
  return (
    <span style={{
      fontFamily: 'var(--font-mono)',
      fontSize: '0.72rem',
      padding: '0.22rem 0.6rem',
      background: `${color}15`,
      border: `1px solid ${color}40`,
      borderRadius: '4px',
      color,
    }}>
      {children}
    </span>
  );
}

export function Card({ children, style = {}, accent = 'var(--accent)' }) {
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      padding: '1.8rem',
      position: 'relative',
      overflow: 'hidden',
      transition: 'border-color 0.3s, box-shadow 0.3s',
      ...style,
    }}>
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '2px',
        background: accent,
      }} />
      {children}
    </div>
  );
}
