
import React from 'react';

interface ScoreGaugeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export const ScoreGauge: React.FC<ScoreGaugeProps> = ({ score, size = 'md', label }) => {
  const getColor = (s: number) => {
    if (s >= 80) return 'text-emerald-400';
    if (s >= 60) return 'text-blue-400';
    if (s >= 40) return 'text-yellow-400';
    return 'text-rose-400';
  };

  const getBgColor = (s: number) => {
    if (s >= 80) return 'bg-emerald-400/20';
    if (s >= 60) return 'bg-blue-400/20';
    if (s >= 40) return 'bg-yellow-400/20';
    return 'bg-rose-400/20';
  };

  const sizes = {
    sm: 'w-16 h-16 text-xl',
    md: 'w-24 h-24 text-3xl',
    lg: 'w-32 h-32 text-4xl'
  };

  const ringSizes = {
    sm: '8',
    md: '12',
    lg: '16'
  };

  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className={`relative flex items-center justify-center ${sizes[size]}`}>
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            className="stroke-gray-800 fill-none"
            strokeWidth={ringSizes[size]}
          />
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            className={`${getColor(score)} fill-none transition-all duration-1000 ease-out`}
            strokeWidth={ringSizes[size]}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
          />
        </svg>
        <span className={`absolute font-bold mono ${getColor(score)}`}>
          {Math.round(score)}
        </span>
      </div>
      {label && <span className="mt-2 text-xs font-semibold text-gray-400 uppercase tracking-widest">{label}</span>}
    </div>
  );
};
