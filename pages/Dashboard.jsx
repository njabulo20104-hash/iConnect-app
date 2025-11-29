// Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Plus, TrendingUp, Zap, Users, Filter, ChevronDown, Loader2 } from 'lucide-react';
import Sidebar from '@/components/dashboard/Sidebar';
import Header from '@/components/dashboard/Header';
import ProjectFeedCard from '@/components/projects/ProjectFeedCard';

export default function Dashboard() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [userSkills, setUserSkills] = useState([]);

  // Fetch current user profile for skill matching
  const { data: userProfile } = useQuery({
    queryKey: ['userProfile'],
    queryFn: async () => {
      const user = await base44.auth.me();
      const profiles = await base44.entities.UserProfile.filter({ created_by: user.email });
      return profiles[0] || null;
    },
  });

  // Fetch all public projects
  const { data: projects = [], isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: () => base44.entities.Project.filter({ visibility: 'public' }, '-created_date', 50),
  });

  useEffect(() => {
    if (userProfile?.skills) {
      setUserSkills(userProfile.skills);
    }
  }, [userProfile]);

  // Filter projects
  const getFilteredProjects = () => {
    let filtered = projects;
    
    // Filter by type
    if (selectedType !== 'all') {
      filtered = filtered.filter(p => p.type === selectedType);
    }
    
    // Filter by tab
    if (activeTab === 'matching' && userSkills.length > 0) {
      filtered = filtered.filter(p => 
        p.skills_needed?.some(skill => userSkills.includes(skill))
      );
    }
    
    return filtered;
  };

  const filteredProjects = getFilteredProjects();

  // Calculate matching score
  const getMatchScore = (project) => {
    if (!userSkills.length || !project.skills_needed?.length) return 0;
    const matches = project.skills_needed.filter(s => userSkills.includes(s)).length;
    return Math.round((matches / project.skills_needed.length) * 100);
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <Sidebar 
        collapsed={sidebarCollapsed} 
        setCollapsed={setSidebarCollapsed}
        userTier="general"
      />

      {showMobileMenu && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setShowMobileMenu(false)}
        />
      )}

      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'}`}>
        <Header 
          onMenuToggle={() => setShowMobileMenu(!showMobileMenu)}
          showMenu={showMobileMenu}
        />

        <main className="p-4 lg:p-6 max-w-6xl mx-auto">
          {/* Page Title */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold">Project Hub</h1>
              <p className="text-[#6A6A6A]">Discover projects and find collaborators</p>
            </div>
            <Link
              to={createPageUrl('AddProject')}
              className="flex items-center justify-center gap-2 px-5 py-2.5 bg-[#008080] text-white font-medium rounded-xl hover:bg-[#006666] transition-all"
            >
              <Plus className="w-4 h-4" />
              New Project
            </Link>
          </div>

          {/* Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
              {[
                { id: 'all', label: 'All Projects', icon: TrendingUp },
                { id: 'matching', label: 'Matching Skills', icon: Zap, badge: userSkills.length > 0 },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-[#008080] text-white'
                      : 'bg-[#1E1E1E] text-[#8A8A8A] hover:text-white hover:bg-[#2A2A2A]'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Type Filter */}
            <div className="flex items-center gap-3">
              <Filter className="w-4 h-4 text-[#6A6A6A]" />
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="appearance-none px-4 py-2.5 pr-10 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl text-white focus:outline-none focus:border-[#008080] cursor-pointer"
              >
                <option value="all">All Types</option>
                <option value="software">Software</option>
                <option value="hardware">Hardware</option>
                <option value="mixed">Mixed</option>
              </select>
            </div>
          </div>

          {/* User Skills Banner */}
          {!userProfile?.skills?.length && (
            <div className="mb-6 p-4 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-[#008080]" />
                  <div>
                    <p className="text-white font-medium">Add your skills to find matching projects</p>
                    <p className="text-sm text-[#6A6A6A]">We'll show you projects that need your expertise</p>
                  </div>
                </div>
                <Link to={createPageUrl('Profile')} className="px-4 py-2 bg-[#008080] text-white text-sm font-medium rounded-xl hover:bg-[#006666]">
                  Add Skills
                </Link>
              </div>
            </div>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="w-8 h-8 text-[#008080] animate-spin" />
            </div>
          )}

          {/* Empty State */}
          {!isLoading && filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#1E1E1E] flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-[#4A4A4A]" />
              </div>
              <h3 className="text-lg font-medium mb-2">No projects found</h3>
              <p className="text-[#6A6A6A] mb-6">Be the first to create a project!</p>
              <Link to={createPageUrl('AddProject')} className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#008080] text-white font-medium rounded-xl">
                <Plus className="w-4 h-4" />
                Create Project
              </Link>
            </div>
          )}

          {/* Projects Feed */}
          {!isLoading && filteredProjects.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredProjects.map((project) => (
                <ProjectFeedCard 
                  key={project.id} 
                  project={project} 
                  matchScore={getMatchScore(project)}
                  userSkills={userSkills}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}