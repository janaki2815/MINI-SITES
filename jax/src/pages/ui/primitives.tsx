import React from 'react';

export function Kicker({ children }: { children: React.ReactNode }) {
  return <span className="kicker">{children}</span>;
}

export function Sticker({
  children,
  rotate = -3,
  className = '',
}: {
  children: React.ReactNode;
  rotate?: number;
  className?: string;
}) {
  return (
    <span className={`sticker sticker--${rotate > 0 ? 'r' : 'l'} ${className}`} style={{ '--rot': `${rotate}deg` } as React.CSSProperties}>
      {children}
    </span>
  );
}

export function Badge({ children }: { children: React.ReactNode }) {
  return <span className="badge">{children}</span>;
}

export function RedArrow({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
      <path d="M4 12h16M14 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function StarBurst({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">
      <path d="M20 0l3.6 15.4L39 20l-15.4 3.6L20 39l-3.6-15.4L1 20l15.4-3.6Z" fill="currentColor" />
    </svg>
  );
}
