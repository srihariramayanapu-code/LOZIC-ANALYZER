import React from 'react';

interface Props {
  score: number;
}

export const RiskBadge: React.FC<Props> = ({ score }) => {
  let color = 'text-emerald-400 bg-emerald-950/60 border-emerald-800';
  if (score >= 90) {
    color = 'text-rose-400 bg-rose-950/80 border-rose-800';
  } else if (score >= 70) {
    color = 'text-amber-400 bg-amber-950/80 border-amber-800';
  } else if (score >= 40) {
    color = 'text-yellow-300 bg-yellow-950/60 border-yellow-800';
  } else if (score >= 1) {
    color = 'text-cyan-400 bg-cyan-950/60 border-cyan-800';
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded font-mono text-xs border font-semibold ${color}`}>
      Risk: {score}/100
    </span>
  );
};
