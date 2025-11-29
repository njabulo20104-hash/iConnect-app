// Projects.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  Search, Filter, Plus, ChevronDown, FolderKanban, Users, 
  Clock, TrendingUp, Crown, Lock, LayoutGrid, List
} from 'lucide-react';
import Sidebar from '@/components/dashboard/Sidebar';
import Header from '@/components/dashboard/Header';
import FeedCard from '@/components/dashboard/FeedCard';
import ProjectHealthScore from '@/components/common/ProjectHealthScore';

const myProjects = [
  { id: 1, title: 'AI Task Manager', description: 'Smart task management with AI prioritization', type: 'software', status: 'in_progress', phase: 'development', role: 'owner', healthScore: 92, teamSize: 4, lastActivity: '2 hours ago', tags: ['React', 'AI'], likes: 234, comments: 45 },
  { id: 2, title: 'Smart Home Dashboard', description: 'IoT dashboard for home automation', type: 'hardware', status: 'testing', phase: 'testing', role: 'lead', healthScore: 78, teamSize: 3, lastActivity: '1 day ago', tags: ['IoT', 'ESP32'], likes: 189, comments: 32 },
  { id: 3, title: 'Design System', description: 'Comprehensive component library', type: 'software', status: 'completed', phase: 'maintenance', role: 'contributor', healthScore: 100, teamSize: 6, lastActivity: '3 days ago', tags: ['Design', 'React'], likes: 312, comments: 67 },
];

const joinedProjects = [
  { id: 4, title: 'Open Source CMS', description: 'Headless CMS for modern apps', type: 'software', role: 'contributor', status: 'in_progress', healthScore: 85, lastActivity: '5 hours ago', tags: ['Node.js'], likes: 445, comments: 89 },
  { id: 5, title: 'Robotics Platform', description: 'Educational robotics kit', type: 'hardware', role: 'tester', status: 'testing', healthScore: 72, lastActivity: '2 days ago', tags: ['Arduino'], likes: 278, comments: 54 },
];

const statusColors = {
  planning: 'bg-gray-500/20 text-gray-400',
  in_progress: 'bg-blue-500/20 text-blue-400',
  testing: 'bg-yellow-500/20 text-yellow-400',
  completed: 'bg-green-500/20 text-green-400',
  archived: 'bg-[#2A2A2A] text-[#6A6A6A]',
};

const roleColors = {
  owner: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  lead: 'bg-[#008080]/20 text-[#008080] border-[#008080]/30',
  contributor: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  tester: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  guest: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
};

export default function Projects() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [activeTab, setActiveTab] = useState('my');
  const [viewMode, setViewMode] = useState('grid');
  const [userTier] = useState('general');
  const isPremium = userTier !== 'general';

  const projects = activeTab === 'my' ? myProjects : joinedProjects;

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} userTier={userTier} />
      
      {showMobileMenu && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setShowMobileMenu(false)} />
      )}

      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'}`}>
        <Header onMenuToggle={() => setShowMobileMenu(!showMobileMenu)} showMenu={showMobileMenu} userTier={userTier} />

        <main className="p-4 lg:p-6 max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold">My Projects</h1>
              <p className="text-[#6A6A6A]">Manage and track your engineering projects</p>
            </div>
            <Link
              to={createPageUrl('AddProject')}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#008080] text-white font-medium rounded-xl hover:bg-[#006666] transition-all"
            >
              <Plus className="w-4 h-4" />
              New Project
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Total Projects', value: myProjects.length + joinedProjects.length, icon: FolderKanban, color: 'text-[#008080]' },
              { label: 'Active', value: myProjects.filter(p => p.status === 'in_progress').length, icon: TrendingUp, color: 'text-blue-400' },
              { label: 'Team Members', value: myProjects.reduce((acc, p) => acc + p.teamSize, 0), icon: Users, color: 'text-purple-400' },
              { label: 'This Month', value: 3, icon: Clock, color: 'text-[#FFA07A]' },
            ].map((stat, i) => (
              <div key={i} className="p-4 bg-[#1E1E1E] rounded-xl border border-[#2A2A2A]">
                <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-[#6A6A6A]">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Tabs & Filters */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2">
              {[
                { id: 'my', label: 'My Projects', count: myProjects.length },
                { id: 'joined', label: 'Joined', count: joinedProjects.length },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-[#008080] text-white'
                      : 'bg-[#1E1E1E] text-[#8A8A8A] hover:bg-[#2A2A2A] hover:text-white'
                  }`}
                >
                  {tab.label}
                  <span className={`px-2 py-0.5 rounded-full text-xs ${
                    activeTab === tab.id ? 'bg-white/20' : 'bg-[#2A2A2A]'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6A6A6A]" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2.5 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl text-white text-sm placeholder-[#6A6A6A] focus:outline-none focus:border-[#008080] w-48"
                />
              </div>
              
              <div className="flex items-center bg-[#1E1E1E] rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-[#2A2A2A] text-white' : 'text-[#6A6A6A]'}`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-[#2A2A2A] text-white' : 'text-[#6A6A6A]'}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Projects */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  to={createPageUrl(`ProjectDetail?id=${project.id}`)}
                  className="group bg-[#1E1E1E] rounded-2xl border border-[#2A2A2A] hover:border-[#008080]/50 transition-all p-5"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${statusColors[project.status]}`}>
                        {project.status.replace('_', ' ')}
                      </span>
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${roleColors[project.role]}`}>
                        {project.role}
                      </span>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-[#008080] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#8A8A8A] mb-4 line-clamp-2">{project.description}</p>
                  
                  <div className="mb-4">
                    <ProjectHealthScore score={project.healthScore} showTrend={false} />
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-[#2A2A2A]">
                    <div className="flex items-center gap-2 text-xs text-[#6A6A6A]">
                      <Users className="w-3.5 h-3.5" />
                      <span>{project.teamSize} members</span>
                    </div>
                    <span className="text-xs text-[#6A6A6A]">{project.lastActivity}</span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  to={createPageUrl(`ProjectDetail?id=${project.id}`)}
                  className="flex items-center gap-4 p-4 bg-[#1E1E1E] rounded-xl border border-[#2A2A2A] hover:border-[#008080]/50 transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#008080]/20 flex items-center justify-center">
                    <FolderKanban className="w-6 h-6 text-[#008080]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold">{project.title}</h3>
                    <p className="text-sm text-[#6A6A6A] truncate">{project.description}</p>
                  </div>
                  <div className="hidden sm:flex items-center gap-4">
                    <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${statusColors[project.status]}`}>
                      {project.status.replace('_', ' ')}
                    </span>
                    <div className="text-sm text-[#6A6A6A]">{project.teamSize} members</div>
                    <div className="text-sm text-[#6A6A6A]">{project.lastActivity}</div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Free tier limit */}
          {!isPremium && (
            <div className="mt-8 p-6 bg-gradient-to-r from-[#FFA07A]/10 to-[#008080]/10 rounded-2xl border border-[#FFA07A]/30">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#FFA07A]/20 flex items-center justify-center">
                    <Lock className="w-6 h-6 text-[#FFA07A]" />
                  </div>
                  <div>
                    <h3 className="font-semibold">8 of 10 projects remaining this month</h3>
                    <p className="text-sm text-[#8A8A8A]">Upgrade for unlimited projects and private visibility</p>
                  </div>
                </div>
                <Link to={createPageUrl('Pricing')} className="flex items-center gap-2 px-5 py-2.5 bg-[#FFA07A] text-[#121212] font-medium rounded-xl hover:bg-[#FF8C66] transition-all">
                  <Crown className="w-4 h-4" />
                  Upgrade
                </Link>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}