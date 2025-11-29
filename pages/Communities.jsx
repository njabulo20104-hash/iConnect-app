// Communities.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  Search, Users, Code2, Cpu, Lightbulb, GraduationCap, Briefcase,
  TrendingUp, Crown, Lock, Plus, ChevronRight
} from 'lucide-react';
import Sidebar from '@/components/dashboard/Sidebar';
import Header from '@/components/dashboard/Header';

const communities = [
  { id: 1, name: 'React Developers', description: 'Share tips, ask questions, and discuss all things React', category: 'software', icon: Code2, members: 12500, posts: 3420, isPremium: false },
  { id: 2, name: 'IoT Builders', description: 'Build connected devices and smart systems together', category: 'hardware', icon: Cpu, members: 8200, posts: 1890, isPremium: false },
  { id: 3, name: 'AI/ML Engineers', description: 'Deep learning, neural networks, and machine learning discussions', category: 'software', icon: Lightbulb, members: 15400, posts: 4200, isPremium: false },
  { id: 4, name: 'PCB Design Masters', description: 'PCB layout, schematic design, and manufacturing tips', category: 'hardware', icon: Cpu, members: 5600, posts: 1200, isPremium: true },
  { id: 5, name: 'Career Growth', description: 'Level up your engineering career with advice and opportunities', category: 'career', icon: Briefcase, members: 9800, posts: 2100, isPremium: false },
  { id: 6, name: 'Learning Hub', description: 'Tutorials, courses, and educational resources', category: 'learning', icon: GraduationCap, members: 18200, posts: 5600, isPremium: false },
  { id: 7, name: 'Embedded Systems', description: 'Microcontrollers, RTOS, and low-level programming', category: 'hardware', icon: Cpu, members: 7400, posts: 1650, isPremium: true },
  { id: 8, name: 'Full-Stack Projects', description: 'End-to-end project development and architecture', category: 'software', icon: Code2, members: 11200, posts: 2800, isPremium: false },
];

const categoryConfig = {
  software: { icon: Code2, color: 'text-[#008080]', bg: 'bg-[#008080]/20' },
  hardware: { icon: Cpu, color: 'text-[#FFA07A]', bg: 'bg-[#FFA07A]/20' },
  learning: { icon: GraduationCap, color: 'text-purple-400', bg: 'bg-purple-400/20' },
  career: { icon: Briefcase, color: 'text-blue-400', bg: 'bg-blue-400/20' },
};

export default function Communities() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [userTier] = useState('general');
  const isPremium = userTier !== 'general';

  const filteredCommunities = communities.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || c.category === selectedCategory;
    return matchesSearch && matchesCategory;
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
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold">Communities</h1>
              <p className="text-[#6A6A6A]">Join communities to connect with like-minded engineers</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-[#008080] text-white font-medium rounded-xl hover:bg-[#006666] transition-all">
              <Plus className="w-4 h-4" />
              Create Community
            </button>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6A6A6A]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search communities..."
                className="w-full pl-12 pr-4 py-3 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl text-white placeholder-[#6A6A6A] focus:outline-none focus:border-[#008080] transition-colors"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
              {['all', 'software', 'hardware', 'learning', 'career'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2.5 rounded-xl font-medium capitalize whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#008080] text-white'
                      : 'bg-[#1E1E1E] text-[#8A8A8A] hover:bg-[#2A2A2A] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Trending */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-[#FFA07A]" />
              <h2 className="text-lg font-semibold">Trending This Week</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {communities.slice(0, 3).map((c) => {
                const config = categoryConfig[c.category];
                return (
                  <div key={c.id} className="p-4 bg-gradient-to-br from-[#1E1E1E] to-[#2A2A2A]/50 rounded-xl border border-[#2A2A2A] hover:border-[#008080]/50 transition-all cursor-pointer group">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center`}>
                        <config.icon className={`w-5 h-5 ${config.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold truncate group-hover:text-[#008080] transition-colors">{c.name}</h3>
                        <p className="text-xs text-[#6A6A6A]">{c.members.toLocaleString()} members</p>
                      </div>
                    </div>
                    <p className="text-sm text-[#8A8A8A] line-clamp-2">{c.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* All Communities */}
          <div>
            <h2 className="text-lg font-semibold mb-4">All Communities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredCommunities.map((community) => {
                const config = categoryConfig[community.category];
                const isLocked = community.isPremium && !isPremium;
                
                return (
                  <div
                    key={community.id}
                    className={`relative p-5 bg-[#1E1E1E] rounded-2xl border border-[#2A2A2A] hover:border-[#008080]/50 transition-all ${isLocked ? 'opacity-75' : 'cursor-pointer'}`}
                  >
                    {community.isPremium && (
                      <div className="absolute top-4 right-4">
                        <Crown className="w-4 h-4 text-[#FFA07A]" />
                      </div>
                    )}
                    
                    <div className="flex items-start gap-4">
                      <div className={`w-14 h-14 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0`}>
                        <config.icon className={`w-7 h-7 ${config.color}`} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{community.name}</h3>
                          {isLocked && <Lock className="w-4 h-4 text-[#FFA07A]" />}
                        </div>
                        <p className="text-sm text-[#8A8A8A] mb-3 line-clamp-2">{community.description}</p>
                        
                        <div className="flex items-center gap-4 text-xs text-[#6A6A6A]">
                          <div className="flex items-center gap-1">
                            <Users className="w-3.5 h-3.5" />
                            <span>{community.members.toLocaleString()}</span>
                          </div>
                          <span>•</span>
                          <span>{community.posts.toLocaleString()} posts</span>
                        </div>
                      </div>
                      
                      <button
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                          isLocked
                            ? 'bg-[#FFA07A]/20 text-[#FFA07A]'
                            : 'bg-[#008080] text-white hover:bg-[#006666]'
                        }`}
                      >
                        {isLocked ? 'Upgrade' : 'Join'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Free tier limit */}
          {!isPremium && (
            <div className="mt-8 p-6 bg-gradient-to-r from-[#FFA07A]/10 to-[#008080]/10 rounded-2xl border border-[#FFA07A]/30">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <Crown className="w-8 h-8 text-[#FFA07A]" />
                  <div>
                    <h3 className="font-semibold">Unlock Premium Communities</h3>
                    <p className="text-sm text-[#8A8A8A]">Get access to exclusive communities and advanced features</p>
                  </div>
                </div>
                <Link to={createPageUrl('Pricing')} className="flex items-center gap-2 px-5 py-2.5 bg-[#FFA07A] text-[#121212] font-medium rounded-xl hover:bg-[#FF8C66] transition-all">
                  View Plans
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}