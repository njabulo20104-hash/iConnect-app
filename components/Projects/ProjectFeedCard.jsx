// ProjectFeedCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Code2, Cpu, Layers, Target, Users, Zap } from 'lucide-react';

const typeConfig = {
  software: { icon: Code2, color: 'text-blue-400', bg: 'bg-blue-400/10' },
  hardware: { icon: Cpu, color: 'text-orange-400', bg: 'bg-orange-400/10' },
  mixed: { icon: Layers, color: 'text-purple-400', bg: 'bg-purple-400/10' },
};

export default function ProjectFeedCard({ project, matchScore = 0, userSkills = [] }) {
  const config = typeConfig[project.type] || typeConfig.software;
  const TypeIcon = config.icon;

  return (
    <Link
      to={createPageUrl('ProjectDetail') + `?id=${project.id}`}
      className="block bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl p-5 hover:border-[#3A3A3A] transition-all group"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg ${config.bg} flex items-center justify-center`}>
            <TypeIcon className={`w-5 h-5 ${config.color}`} />
          </div>
          <div>
            <h3 className="font-semibold text-white group-hover:text-[#008080] transition-colors line-clamp-1">
              {project.title}
            </h3>
            <p className="text-xs text-[#6A6A6A] capitalize">{project.type} • {project.status?.replace('_', ' ')}</p>
          </div>
        </div>
        
        {/* Match Score */}
        {matchScore > 0 && (
          <div className="flex items-center gap-1 px-2 py-1 bg-[#008080]/20 text-[#008080] rounded-lg text-xs font-medium">
            <Zap className="w-3 h-3" />
            {matchScore}% match
          </div>
        )}
      </div>

      {/* Description */}
      {project.description && (
        <p className="text-sm text-[#8A8A8A] mb-4 line-clamp-2">{project.description}</p>
      )}

      {/* Progress */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="text-[#6A6A6A]">Progress</span>
          <span className="text-white font-medium">{project.progress || 0}%</span>
        </div>
        <div className="h-1.5 bg-[#2A2A2A] rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#008080] rounded-full transition-all"
            style={{ width: `${project.progress || 0}%` }}
          />
        </div>
      </div>

      {/* Skills Needed */}
      {project.skills_needed?.length > 0 && (
        <div className="mb-4">
          <p className="text-xs text-[#6A6A6A] mb-2">Skills needed:</p>
          <div className="flex flex-wrap gap-1.5">
            {project.skills_needed.slice(0, 5).map((skill, i) => (
              <span 
                key={i} 
                className={`px-2 py-1 rounded text-xs ${
                  userSkills.includes(skill) 
                    ? 'bg-[#008080]/20 text-[#008080]' 
                    : 'bg-[#2A2A2A] text-[#8A8A8A]'
                }`}
              >
                {skill}
              </span>
            ))}
            {project.skills_needed.length > 5 && (
              <span className="px-2 py-1 bg-[#2A2A2A] text-[#6A6A6A] rounded text-xs">
                +{project.skills_needed.length - 5}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Goals Preview */}
      {project.goals?.filter(g => g).length > 0 && (
        <div className="flex items-center gap-2 text-xs text-[#6A6A6A]">
          <Target className="w-3.5 h-3.5" />
          <span>{project.goals.filter(g => g).length} goals defined</span>
        </div>
      )}

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-[#2A2A2A] flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-[#6A6A6A]">
          <Users className="w-3.5 h-3.5" />
          <span>{project.collaborators?.length || 1} member{(project.collaborators?.length || 1) !== 1 ? 's' : ''}</span>
        </div>
        {project.location && (
          <span className="text-xs text-[#6A6A6A]">{project.location}</span>
        )}
      </div>
    </Link>
  );
}