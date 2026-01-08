
import React from 'react';
import { MetricAnalysis } from '../types';
import { ScoreGauge } from './ScoreGauge';

interface AnalysisCardProps {
  data: MetricAnalysis;
  icon?: React.ReactNode;
}

export const AnalysisCard: React.FC<AnalysisCardProps> = ({ data, icon }) => {
  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gray-800 rounded-lg text-blue-400">
            {icon}
          </div>
          <h3 className="font-semibold text-lg text-gray-100">{data.label}</h3>
        </div>
        <ScoreGauge score={data.score} size="sm" />
      </div>
      
      <p className="text-gray-400 text-sm mb-4 leading-relaxed">
        {data.summary}
      </p>
      
      <div className="space-y-2">
        {data.details.map((detail, idx) => (
          <div key={idx} className="flex items-start gap-2 text-xs text-gray-500">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
            <span>{detail}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
