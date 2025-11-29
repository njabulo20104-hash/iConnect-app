// FeedCard.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Heart, MessageCircle, Share2, Bookmark, Eye, MoreHorizontal } from 'lucide-react';
import TierBadge from '../common/TierBadge';
import ProjectHealthScore from '../common/ProjectHealthScore';

export default function FeedCard({ project }) {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [likes, setLikes] = useState(project.likes || 0);

  const handleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSaved(!isSaved);
  };

  return (
    <div className="group bg-[#1E1E1E] rounded-2xl border border-[#2A2A2A] hover:border-[#008080]/50 transition-all duration-300 overflow-hidden">
      {/* Cover Image */}
      {project.coverImage && (
        <div className="aspect-video bg-gradient-to-br from-[#2A2A2A] to-[#1E1E1E] overflow-hidden">
          <div className="w-full h-full flex items-center justify-center text-[#4A4A4A]">
            <Eye className="w-12 h-12 opacity-30" />
          </div>
        </div>
      )}

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <Link to={createPageUrl('Profile')} className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#008080] to-[#FFA07A] flex items-center justify-center text-white font-medium">
                {project.author?.charAt(0) || 'U'}
              </div>
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-medium text-white">{project.author || 'Anonymous'}</span>
                <TierBadge tier={project.authorTier || 'general'} size="sm" />
              </div>
              <p className="text-xs text-[#6A6A6A]">{project.date || 'Just now'}</p>
            </div>
          </div>
          <button className="p-2 rounded-lg text-[#6A6A6A] hover:text-white hover:bg-[#2A2A2A] transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <Link to={createPageUrl(`ProjectDetail?id=${project.id}`)}>
          <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#008080] transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-[#8A8A8A] line-clamp-2 mb-4">
            {project.description}
          </p>
        </Link>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="px-2.5 py-1 text-xs font-medium bg-[#008080]/20 text-[#008080] rounded-full">
            {project.type || 'software'}
          </span>
          {project.tags?.slice(0, 2).map((tag, i) => (
            <span key={i} className="px-2.5 py-1 text-xs bg-[#2A2A2A] text-[#8A8A8A] rounded-full">
              {tag}
            </span>
          ))}
        </div>

        {/* Health Score (for projects) */}
        {project.showHealth && (
          <div className="mb-4 p-3 bg-[#121212] rounded-xl">
            <ProjectHealthScore score={project.healthScore || 85} trend={5} />
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-[#2A2A2A]">
          <div className="flex items-center gap-1">
            <button
              onClick={handleLike}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                isLiked
                  ? 'bg-red-500/20 text-red-400'
                  : 'text-[#6A6A6A] hover:bg-[#2A2A2A] hover:text-white'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              <span className="text-sm">{likes}</span>
            </button>
            
            <Link
              to={createPageUrl(`ProjectDetail?id=${project.id}`)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[#6A6A6A] hover:bg-[#2A2A2A] hover:text-white transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm">{project.comments || 0}</span>
            </Link>
            
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[#6A6A6A] hover:bg-[#2A2A2A] hover:text-white transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleSave}
            className={`p-2 rounded-lg transition-all ${
              isSaved
                ? 'bg-[#FFA07A]/20 text-[#FFA07A]'
                : 'text-[#6A6A6A] hover:bg-[#2A2A2A] hover:text-white'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  );
}