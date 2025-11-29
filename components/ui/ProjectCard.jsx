// ProjectCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Heart, MessageCircle, Eye } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <div className="group bg-[#1E1E1E] rounded-2xl p-5 border border-[#2A2A2A] hover:border-[#008080]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#008080]/10 hover:-translate-y-1">
      {/* Image placeholder */}
      <div className="aspect-video bg-gradient-to-br from-[#2A2A2A] to-[#1E1E1E] rounded-xl mb-4 overflow-hidden">
        <div className="w-full h-full flex items-center justify-center text-[#4A4A4A]">
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-2 rounded-lg bg-[#008080]/20 flex items-center justify-center">
              <Eye className="w-6 h-6 text-[#008080]" />
            </div>
            <span className="text-xs">Preview</span>
          </div>
        </div>
      </div>
      
      {/* Badge */}
      <div className="flex items-center gap-2 mb-3">
        <span className="px-2.5 py-1 text-xs font-medium bg-[#008080]/20 text-[#008080] rounded-full">
          {project.role}
        </span>
        <span className="text-xs text-[#6A6A6A]">{project.date}</span>
      </div>
      
      {/* Content */}
      <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#008080] transition-colors">
        {project.title}
      </h3>
      <p className="text-sm text-[#8A8A8A] mb-4 line-clamp-2">
        {project.description}
      </p>
      
      {/* Author */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#008080] to-[#FFA07A] flex items-center justify-center text-white text-sm font-medium">
          {project.author.charAt(0)}
        </div>
        <span className="text-sm text-[#AAAAAA]">{project.author}</span>
      </div>
      
      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-[#2A2A2A]">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 text-[#6A6A6A]">
            <Heart className="w-4 h-4" />
            <span className="text-xs">{project.likes}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[#6A6A6A]">
            <MessageCircle className="w-4 h-4" />
            <span className="text-xs">{project.comments}</span>
          </div>
        </div>
        
        <Link
          to={createPageUrl(`ProjectDetail?id=${project.id}`)}
          className="px-4 py-2 text-sm font-medium text-white bg-[#008080] rounded-xl hover:bg-[#006666] transition-all duration-200 hover:shadow-md hover:shadow-[#008080]/30"
        >
          View Project
        </Link>
      </div>
    </div>
  );
}