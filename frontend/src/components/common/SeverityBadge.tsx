import React from 'react';
import type { SeverityLevel } from '../../types';

interface Props {
  severity: SeverityLevel | string;
  size?: 'sm' | 'md' | 'lg';
}

export const SeverityBadge: React.FC<Props> = ({ severity, size = 'md' }) => {
  const sev = (severity || 'SAFE').toUpperCase();

  let styles = 'bg-emerald-950 text-emerald-400 border-emerald-800';
  if (sev === 'CRITICAL') {
    styles = 'bg-rose-950/80 text-rose-400 border-rose-700/80 animate-pulse-slow';
  } else if (sev === 'HIGH') {
    styles = 'bg-amber-950/80 text-amber-400 border-amber-700/80';
  } else if (sev === 'MEDIUM') {
    styles = 'bg-yellow-950/60 text-yellow-300 border-yellow-700/60';
  } else if (sev === 'LOW') {
    styles = 'bg-cyan-950/60 text-cyan-400 border-cyan-800/60';
  }

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm font-semibold'
  };

  return (
    <span className={`inline-flex items-center font-mono rounded border ${styles} ${sizeClasses[size]}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5" />
      {sev}
    </span>
  );
};
