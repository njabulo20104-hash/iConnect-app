// ProjectHealthScore.jsx
import React from 'react';
import { Activity, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function ProjectHealthScore({ score = 100, showTrend = true, trend = 0 }) {
  const getColor = () => {
    if (score >= 80) return { bg: 'bg-green-500', text: 'text-green-400', ring: 'ring-green-500/30' };
    if (score >= 60) return { bg: 'bg-yellow-500', text: 'text-yellow-400', ring: 'ring-yellow-500/30' };
    if (score >= 40) return { bg: 'bg-orange-500', text: 'text-orange-400', ring: 'ring-orange-500/30' };
    return { bg: 'bg-red-500', text: 'text-red-400', ring: 'ring-red-500/30' };
  };

  const { bg, text, ring } = getColor();
  const circumference = 2 * Math.PI * 18;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const TrendIcon = trend > 0 ? TrendingUp : trend < 0 ? TrendingDown : Minus;
  const trendColor = trend > 0 ? 'text-green-400' : trend < 0 ? 'text-red-400' : 'text-gray-400';

  return (
    <div className="flex items-center gap-3">
      <div className={`relative w-12 h-12 ring-4 ${ring} rounded-full`}>
        <svg className="w-12 h-12 -rotate-90" viewBox="0 0 44 44">
          <circle
            cx="22"
            cy="22"
            r="18"
            fill="none"
            stroke="#2A2A2A"
            strokeWidth="4"
          />
          <circle
            cx="22"
            cy="22"
            r="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={text}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-xs font-bold ${text}`}>{score}</span>
        </div>
      </div>
      <div>
        <div className="flex items-center gap-1">
          <Activity className={`w-4 h-4 ${text}`} />
          <span className="text-sm font-medium text-white">Health</span>
        </div>
        {showTrend && (
          <div className={`flex items-center gap-1 text-xs ${trendColor}`}>
            <TrendIcon className="w-3 h-3" />
            <span>{Math.abs(trend)}% this week</span>
          </div>
        )}
      </div>
    </div>
  );
}