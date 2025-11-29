// StatsPanel.jsx
import React from 'react';
import { TrendingUp, Eye, Heart, MessageSquare, FolderKanban, Users } from 'lucide-react';

const stats = [
  { label: 'Total Views', value: '12.4K', change: '+12%', icon: Eye, color: 'text-[#008080]' },
  { label: 'Total Likes', value: '1,842', change: '+8%', icon: Heart, color: 'text-red-400' },
  { label: 'Comments', value: '384', change: '+24%', icon: MessageSquare, color: 'text-blue-400' },
  { label: 'Projects', value: '23', change: '+3', icon: FolderKanban, color: 'text-purple-400' },
  { label: 'Followers', value: '567', change: '+15', icon: Users, color: 'text-[#FFA07A]' },
];

export default function StatsPanel({ isPremium = false }) {
  return (
    <div className="bg-[#1E1E1E] rounded-2xl border border-[#2A2A2A] p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Your Stats</h3>
        <div className="flex items-center gap-1 text-green-400 text-sm">
          <TrendingUp className="w-4 h-4" />
          <span>+18% overall</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className="p-4 bg-[#121212] rounded-xl">
            <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <div className="flex items-center justify-between mt-1">
              <p className="text-xs text-[#6A6A6A]">{stat.label}</p>
              <span className="text-xs text-green-400">{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      {isPremium && (
        <div className="mt-6 p-4 bg-gradient-to-r from-[#008080]/10 to-[#FFA07A]/10 rounded-xl border border-[#008080]/20">
          <h4 className="text-sm font-medium text-white mb-3">Weekly Engagement Trend</h4>
          <div className="flex items-end gap-1 h-20">
            {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-gradient-to-t from-[#008080] to-[#008080]/50 rounded-t"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-[#6A6A6A]">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>
        </div>
      )}
    </div>
  );
}