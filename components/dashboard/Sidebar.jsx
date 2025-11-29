// Sidebar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  Home, Users, FolderKanban, BookOpen, Search,
  Settings, Crown, Sparkles, ChevronLeft, ChevronRight,
  Plus
} from 'lucide-react';
import TierBadge from '../common/TierBadge';

const navItems = [
  { icon: Home, label: 'Project Hub', page: 'Dashboard' },
  { icon: Search, label: 'Discover', page: 'Discover' },
  { icon: FolderKanban, label: 'My Projects', page: 'Projects' },
  { icon: Users, label: 'Communities', page: 'Communities' },
  { icon: BookOpen, label: 'Resources', page: 'Resources' },
];

const quickActions = [
  { icon: Plus, label: 'New Post', action: 'post' },
  { icon: FolderKanban, label: 'New Project', page: 'AddProject' },
  { icon: Users, label: 'Join Community', action: 'join' },
];

export default function Sidebar({ collapsed, setCollapsed, userTier = 'general' }) {
  const location = useLocation();
  const currentPage = location.pathname.split('/').pop() || 'Dashboard';

  return (
    <aside className={`fixed left-0 top-0 h-full bg-[#1E1E1E] border-r border-[#2A2A2A] transition-all duration-300 z-40 ${
      collapsed ? 'w-20' : 'w-64'
    }`}>
      {/* Logo */}
      <div className="flex items-center justify-between p-4 border-b border-[#2A2A2A]">
        {!collapsed && (
          <Link to={createPageUrl('Landing')} className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#008080] to-[#006666] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">iConnect</span>
          </Link>
        )}
        {collapsed && (
          <div className="w-10 h-10 mx-auto rounded-xl bg-gradient-to-br from-[#008080] to-[#006666] flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg bg-[#2A2A2A] text-[#6A6A6A] hover:text-white transition-colors hidden lg:flex"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* User Tier */}
      {!collapsed && (
        <div className="p-4 border-b border-[#2A2A2A]">
          <TierBadge tier={userTier} />
          {userTier === 'general' && (
            <Link
              to={createPageUrl('Pricing')}
              className="mt-3 w-full flex items-center justify-center gap-2 px-3 py-2 bg-gradient-to-r from-[#FFA07A]/20 to-[#008080]/20 border border-[#FFA07A]/30 rounded-xl text-[#FFA07A] text-sm font-medium hover:bg-[#FFA07A]/30 transition-all"
            >
              <Crown className="w-4 h-4" />
              Upgrade to Pro
            </Link>
          )}
        </div>
      )}

      {/* Navigation */}
      <nav className="p-3">
        <div className={`${collapsed ? '' : 'mb-2 px-3'}`}>
          {!collapsed && <span className="text-xs font-medium text-[#6A6A6A] uppercase tracking-wider">Navigation</span>}
        </div>
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <li key={item.page}>
                <Link
                  to={createPageUrl(item.page)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                    isActive
                      ? 'bg-[#008080] text-white'
                      : 'text-[#8A8A8A] hover:bg-[#2A2A2A] hover:text-white'
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${collapsed ? 'mx-auto' : ''}`} />
                  {!collapsed && (
                    <>
                      <span className="flex-1">{item.label}</span>
                      {item.badge && (
                        <span className="px-2 py-0.5 bg-[#FFA07A] text-white text-xs font-medium rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Quick Actions */}
      {!collapsed && (
        <div className="p-3 border-t border-[#2A2A2A]">
          <span className="px-3 text-xs font-medium text-[#6A6A6A] uppercase tracking-wider">Quick Actions</span>
          <div className="mt-2 space-y-1">
            {quickActions.map((action, i) => (
              <Link
                key={i}
                to={action.page ? createPageUrl(action.page) : '#'}
                className="flex items-center gap-3 px-3 py-2 rounded-xl text-[#8A8A8A] hover:bg-[#2A2A2A] hover:text-white transition-colors"
              >
                <action.icon className="w-4 h-4" />
                <span className="text-sm">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-[#2A2A2A]">
        <Link
          to={createPageUrl('Settings')}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-[#8A8A8A] hover:bg-[#2A2A2A] hover:text-white transition-colors ${collapsed ? 'justify-center' : ''}`}
        >
          <Settings className="w-5 h-5" />
          {!collapsed && <span>Settings</span>}
        </Link>
      </div>
    </aside>
  );
}