// Badge.jsx
import React from 'react';
import { 
  Code2, GitBranch, CheckCircle, Shield, Cpu, CircuitBoard, 
  TestTube2, Users, Award, Wrench
} from 'lucide-react';

const badgeConfig = {
  'Clean Committer': { icon: GitBranch, color: 'from-green-400 to-green-600' },
  'Code Reviewer': { icon: Code2, color: 'from-blue-400 to-blue-600' },
  'PCB Mastery': { icon: CircuitBoard, color: 'from-orange-400 to-orange-600' },
  'Prototype Specialist': { icon: Wrench, color: 'from-purple-400 to-purple-600' },
  'Reliable Contributor': { icon: CheckCircle, color: 'from-[#008080] to-[#006666]' },
  'QA Lead': { icon: TestTube2, color: 'from-yellow-400 to-yellow-600' },
  'Team Player': { icon: Users, color: 'from-pink-400 to-pink-600' },
  'Pro Engineer': { icon: Award, color: 'from-[#FFA07A] to-[#FF7F50]' },
  'IoT Expert': { icon: Cpu, color: 'from-cyan-400 to-cyan-600' },
  'Security Champion': { icon: Shield, color: 'from-red-400 to-red-600' },
};

export default function Badge({ name, size = 'md' }) {
  const config = badgeConfig[name] || { icon: Award, color: 'from-gray-400 to-gray-600' };
  const Icon = config.icon;
  
  const sizes = {
    sm: 'w-6 h-6 text-[10px]',
    md: 'w-8 h-8 text-xs',
    lg: 'w-10 h-10 text-sm',
  };

  return (
    <div className="group relative">
      <div className={`${sizes[size]} rounded-lg bg-gradient-to-br ${config.color} flex items-center justify-center shadow-md hover:scale-110 transition-transform cursor-pointer`}>
        <Icon className="w-1/2 h-1/2 text-white" />
      </div>
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-[#1E1E1E] border border-[#2A2A2A] rounded-lg text-xs text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        {name}
      </div>
    </div>
  );
}