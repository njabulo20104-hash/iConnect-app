// ECSBadge.jsx
import React from 'react';
import { Trophy, Star, Zap } from 'lucide-react';

export default function ECSBadge({ score = 0, size = 'md', showLabel = true }) {
  const getLevel = () => {
    if (score >= 10000) return { level: 'Principal', color: 'from-yellow-400 to-amber-600', icon: Trophy };
    if (score >= 5000) return { level: 'Architect', color: 'from-purple-400 to-purple-600', icon: Star };
    if (score >= 2500) return { level: 'Lead', color: 'from-blue-400 to-blue-600', icon: Star };
    if (score >= 1000) return { level: 'Senior', color: 'from-[#008080] to-[#006666]', icon: Zap };
    if (score >= 500) return { level: 'Engineer', color: 'from-green-400 to-green-600', icon: Zap };
    return { level: 'Contributor', color: 'from-gray-400 to-gray-600', icon: Zap };
  };

  const { level, color, icon: Icon } = getLevel();
  
  const sizes = {
    sm: { container: 'w-8 h-8', icon: 'w-4 h-4', text: 'text-xs' },
    md: { container: 'w-12 h-12', icon: 'w-6 h-6', text: 'text-sm' },
    lg: { container: 'w-16 h-16', icon: 'w-8 h-8', text: 'text-base' },
  };

  const s = sizes[size];

  return (
    <div className="flex items-center gap-2">
      <div className={`${s.container} rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg`}>
        <Icon className={`${s.icon} text-white`} />
      </div>
      {showLabel && (
        <div>
          <p className={`${s.text} font-semibold text-white`}>{level}</p>
          <p className="text-xs text-[#6A6A6A]">{score.toLocaleString()} ECS</p>
        </div>
      )}
    </div>
  );
}