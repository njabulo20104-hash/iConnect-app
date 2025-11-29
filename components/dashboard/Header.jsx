// Header.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Search, Bell, Plus, Menu, X } from 'lucide-react';
import ECSBadge from '../common/ECSBadge';

export default function Header({ onMenuToggle, showMenu, userTier = 'general', ecsScore = 750 }) {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, type: 'project', title: 'New comment', message: 'Alex commented on your project', time: '2m ago' },
    { id: 2, type: 'badge', title: 'Badge earned!', message: 'You earned "Clean Committer"', time: '1h ago' },
    { id: 3, type: 'mention', title: 'You were mentioned', message: 'Sarah mentioned you in a discussion', time: '3h ago' },
  ];

  return (
    <header className="sticky top-0 z-30 bg-[#121212]/80 backdrop-blur-xl border-b border-[#2A2A2A]">
      <div className="flex items-center justify-between px-4 lg:px-6 py-4">
        {/* Mobile menu button */}
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-xl bg-[#1E1E1E] text-[#8A8A8A] hover:text-white transition-colors"
        >
          {showMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Search */}
        <div className="hidden md:flex flex-1 max-w-xl mx-4">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6A6A6A]" />
            <input
              type="text"
              placeholder="Search projects, communities, members..."
              className="w-full pl-12 pr-4 py-3 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl text-white placeholder-[#6A6A6A] focus:outline-none focus:border-[#008080] transition-colors"
            />
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          {/* ECS Badge */}
          <div className="hidden sm:block">
            <ECSBadge score={ecsScore} size="sm" showLabel={false} />
          </div>

          {/* Add button */}
          <Link
            to={createPageUrl('AddProject')}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#008080] text-white font-medium rounded-xl hover:bg-[#006666] transition-all hover:shadow-lg hover:shadow-[#008080]/30"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New</span>
          </Link>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2.5 rounded-xl bg-[#1E1E1E] text-[#8A8A8A] hover:text-white transition-colors"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-[#FFA07A] rounded-full" />
            </button>

            {/* Notifications dropdown */}
            {showNotifications && (
              <div className="absolute right-0 top-full mt-2 w-80 bg-[#1E1E1E] border border-[#2A2A2A] rounded-2xl shadow-xl overflow-hidden">
                <div className="p-4 border-b border-[#2A2A2A]">
                  <h3 className="font-semibold text-white">Notifications</h3>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className="p-4 hover:bg-[#2A2A2A] transition-colors cursor-pointer border-b border-[#2A2A2A] last:border-0"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#008080]/20 flex items-center justify-center">
                          <Bell className="w-4 h-4 text-[#008080]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white">{n.title}</p>
                          <p className="text-xs text-[#6A6A6A] mt-0.5">{n.message}</p>
                          <p className="text-xs text-[#4A4A4A] mt-1">{n.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t border-[#2A2A2A]">
                  <Link
                    to={createPageUrl('Notifications')}
                    className="block text-center text-sm text-[#008080] hover:text-[#00a0a0] transition-colors"
                  >
                    View all notifications
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <Link
            to={createPageUrl('Profile')}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFA07A] to-[#FF7F50] flex items-center justify-center text-white font-medium hover:scale-105 transition-transform"
          >
            U
          </Link>
        </div>
      </div>
    </header>
  );
}