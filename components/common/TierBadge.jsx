// TierBadge.jsx
import React from 'react';
import { Code2, Cpu, Users, Sparkles } from 'lucide-react';

const tierConfig = {
  general: { 
    label: 'Free', 
    icon: Users, 
    bg: 'bg-gray-500/20', 
    text: 'text-gray-400',
    border: 'border-gray-500/30'
  },
  software: { 
    label: 'Software Pro', 
    icon: Code2, 
    bg: 'bg-[#008080]/20', 
    text: 'text-[#008080]',
    border: 'border-[#008080]/30'
  },
  build: { 
    label: 'Build Pro', 
    icon: Cpu, 
    bg: 'bg-[#FFA07A]/20', 
    text: 'text-[#FFA07A]',
    border: 'border-[#FFA07A]/30'
  },
  developer: { 
    label: 'Developer', 
    icon: Sparkles, 
    bg: 'bg-purple-500/20', 
    text: 'text-purple-400',
    border: 'border-purple-500/30'
  },
};

export default function TierBadge({ tier = 'general', size = 'md' }) {
  const config = tierConfig[tier] || tierConfig.general;
  const Icon = config.icon;
  
  const sizes = {
    sm: 'px-2 py-0.5 text-xs gap-1',
    md: 'px-3 py-1 text-sm gap-1.5',
    lg: 'px-4 py-1.5 text-base gap-2',
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  return (
    <div className={`inline-flex items-center ${sizes[size]} ${config.bg} ${config.text} border ${config.border} rounded-full font-medium`}>
      <Icon className={iconSizes[size]} />
      <span>{config.label}</span>
    </div>
  );
}