// Resources.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  Search, BookOpen, Video, FileText, Download, ExternalLink,
  Code2, Cpu, Lightbulb, Crown, Lock, Star, Clock
} from 'lucide-react';
import Sidebar from '@/components/dashboard/Sidebar';
import Header from '@/components/dashboard/Header';

const resources = [
  { id: 1, title: 'Getting Started with React', type: 'guide', category: 'software', duration: '15 min', rating: 4.8, views: 12500, premium: false },
  { id: 2, title: 'PCB Design Fundamentals', type: 'course', category: 'hardware', duration: '2 hours', rating: 4.9, views: 8200, premium: false },
  { id: 3, title: 'Building REST APIs', type: 'tutorial', category: 'software', duration: '45 min', rating: 4.7, views: 9800, premium: false },
  { id: 4, title: 'Advanced CI/CD Pipelines', type: 'course', category: 'software', duration: '3 hours', rating: 4.9, views: 5600, premium: true },
  { id: 5, title: 'IoT Security Best Practices', type: 'guide', category: 'hardware', duration: '30 min', rating: 4.6, views: 4200, premium: true },
  { id: 6, title: 'Machine Learning Basics', type: 'course', category: 'software', duration: '4 hours', rating: 4.8, views: 15400, premium: false },
  { id: 7, title: 'Circuit Simulation Techniques', type: 'tutorial', category: 'hardware', duration: '1 hour', rating: 4.7, views: 3800, premium: true },
  { id: 8, title: 'Git Workflow Strategies', type: 'guide', category: 'software', duration: '20 min', rating: 4.5, views: 11200, premium: false },
];

const typeConfig = {
  guide: { icon: BookOpen, color: 'text-blue-400', bg: 'bg-blue-400/20' },
  course: { icon: Video, color: 'text-purple-400', bg: 'bg-purple-400/20' },
  tutorial: { icon: FileText, color: 'text-green-400', bg: 'bg-green-400/20' },
};

const categoryConfig = {
  software: { icon: Code2, label: 'Software' },
  hardware: { icon: Cpu, label: 'Hardware' },
};

export default function Resources() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [userTier] = useState('general');
  const isPremium = userTier !== 'general';

  const filteredResources = resources.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || r.category === selectedCategory;
    const matchesType = selectedType === 'all' || r.type === selectedType;
    return matchesSearch && matchesCategory && matchesType;
  });

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} userTier={userTier} />
      
      {showMobileMenu && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setShowMobileMenu(false)} />
      )}

      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'}`}>
        <Header onMenuToggle={() => setShowMobileMenu(!showMobileMenu)} showMenu={showMobileMenu} userTier={userTier} />

        <main className="p-4 lg:p-6 max-w-6xl mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-bold">Resources</h1>
            <p className="text-[#6A6A6A]">Learn and grow with guides, courses, and tutorials</p>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6A6A6A]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search resources..."
                className="w-full pl-12 pr-4 py-3 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl text-white placeholder-[#6A6A6A] focus:outline-none focus:border-[#008080] transition-colors"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl text-white focus:outline-none focus:border-[#008080]"
              >
                <option value="all">All Categories</option>
                <option value="software">Software</option>
                <option value="hardware">Hardware</option>
              </select>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-4 py-3 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl text-white focus:outline-none focus:border-[#008080]"
              >
                <option value="all">All Types</option>
                <option value="guide">Guides</option>
                <option value="course">Courses</option>
                <option value="tutorial">Tutorials</option>
              </select>
            </div>
          </div>

          {/* Featured */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold mb-4">Featured</h2>
            <div className="bg-gradient-to-r from-[#008080]/20 to-[#FFA07A]/20 rounded-2xl border border-[#008080]/30 p-6">
              <div className="flex flex-col lg:flex-row items-start gap-6">
                <div className="w-full lg:w-64 aspect-video bg-[#1E1E1E] rounded-xl flex items-center justify-center">
                  <Video className="w-12 h-12 text-[#008080]" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2.5 py-1 text-xs font-medium bg-[#008080]/20 text-[#008080] rounded-full">Course</span>
                    <span className="px-2.5 py-1 text-xs font-medium bg-purple-500/20 text-purple-400 rounded-full">New</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">Complete Full-Stack Development Path</h3>
                  <p className="text-[#8A8A8A] mb-4">Master both frontend and backend development with this comprehensive course covering React, Node.js, databases, and deployment.</p>
                  <div className="flex items-center gap-4 text-sm text-[#6A6A6A]">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>12 hours</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span>4.9</span>
                    </div>
                    <span>25,000 views</span>
                  </div>
                </div>
                <button className="px-6 py-3 bg-[#008080] text-white font-medium rounded-xl hover:bg-[#006666] transition-all">
                  Start Learning
                </button>
              </div>
            </div>
          </div>

          {/* Resources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((resource) => {
              const type = typeConfig[resource.type];
              const category = categoryConfig[resource.category];
              const isLocked = resource.premium && !isPremium;

              return (
                <div
                  key={resource.id}
                  className={`relative bg-[#1E1E1E] rounded-2xl border border-[#2A2A2A] hover:border-[#008080]/50 transition-all overflow-hidden ${isLocked ? 'opacity-75' : 'cursor-pointer'}`}
                >
                  {resource.premium && (
                    <div className="absolute top-3 right-3 z-10">
                      <Crown className="w-4 h-4 text-[#FFA07A]" />
                    </div>
                  )}

                  <div className="aspect-video bg-gradient-to-br from-[#2A2A2A] to-[#1E1E1E] flex items-center justify-center">
                    <type.icon className={`w-12 h-12 ${type.color} opacity-50`} />
                  </div>

                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`px-2.5 py-1 text-xs font-medium ${type.bg} ${type.color} rounded-full`}>
                        {resource.type}
                      </span>
                      <span className="px-2.5 py-1 text-xs font-medium bg-[#2A2A2A] text-[#8A8A8A] rounded-full">
                        {category.label}
                      </span>
                    </div>

                    <h3 className="font-semibold mb-2">{resource.title}</h3>

                    <div className="flex items-center justify-between text-sm text-[#6A6A6A]">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{resource.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-yellow-400 fill-current" />
                          <span>{resource.rating}</span>
                        </div>
                      </div>
                      <span>{(resource.views / 1000).toFixed(1)}K views</span>
                    </div>

                    {isLocked ? (
                      <Link
                        to={createPageUrl('Pricing')}
                        className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#FFA07A]/20 text-[#FFA07A] font-medium rounded-xl hover:bg-[#FFA07A]/30 transition-all"
                      >
                        <Lock className="w-4 h-4" />
                        Upgrade to Access
                      </Link>
                    ) : (
                      <button className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#008080] text-white font-medium rounded-xl hover:bg-[#006666] transition-all">
                        <ExternalLink className="w-4 h-4" />
                        Start
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Load More */}
          <div className="mt-8 text-center">
            <button className="px-6 py-3 bg-[#1E1E1E] text-[#8A8A8A] font-medium rounded-xl hover:bg-[#2A2A2A] hover:text-white transition-colors">
              Load More Resources
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}