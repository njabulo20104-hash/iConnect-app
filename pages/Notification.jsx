// Notifications.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, Bell, MessageCircle, Heart, UserPlus, Award,
  FolderKanban, Settings, Check, Trash2, Crown
} from 'lucide-react';

const notifications = [
  { id: 1, type: 'comment', title: 'New comment on your project', message: 'Alex Thompson commented on "AI Task Manager"', time: '2 minutes ago', read: false },
  { id: 2, type: 'like', title: 'Your project got 10 new likes', message: '"Smart Home Dashboard" is trending!', time: '1 hour ago', read: false },
  { id: 3, type: 'badge', title: 'You earned a new badge!', message: 'Congratulations! You earned "Clean Committer"', time: '3 hours ago', read: false },
  { id: 4, type: 'follow', title: 'New follower', message: 'Priya Sharma started following you', time: '5 hours ago', read: true },
  { id: 5, type: 'project', title: 'Project update', message: 'Your project "Design System" was featured', time: '1 day ago', read: true },
  { id: 6, type: 'mention', title: 'You were mentioned', message: 'Jordan Lee mentioned you in a comment', time: '1 day ago', read: true },
  { id: 7, type: 'team', title: 'Team request', message: 'Marcus Rivera wants to join your project', time: '2 days ago', read: true },
  { id: 8, type: 'system', title: 'Weekly summary', message: 'Your projects received 342 views this week', time: '3 days ago', read: true },
];

const typeConfig = {
  comment: { icon: MessageCircle, color: 'text-blue-400', bg: 'bg-blue-400/20' },
  like: { icon: Heart, color: 'text-red-400', bg: 'bg-red-400/20' },
  badge: { icon: Award, color: 'text-[#FFA07A]', bg: 'bg-[#FFA07A]/20' },
  follow: { icon: UserPlus, color: 'text-purple-400', bg: 'bg-purple-400/20' },
  project: { icon: FolderKanban, color: 'text-[#008080]', bg: 'bg-[#008080]/20' },
  mention: { icon: Bell, color: 'text-yellow-400', bg: 'bg-yellow-400/20' },
  team: { icon: UserPlus, color: 'text-green-400', bg: 'bg-green-400/20' },
  system: { icon: Bell, color: 'text-gray-400', bg: 'bg-gray-400/20' },
};

export default function Notifications() {
  const [notifs, setNotifs] = useState(notifications);
  const [filter, setFilter] = useState('all');
  const [userTier] = useState('general');
  const isPremium = userTier !== 'general';

  const unreadCount = notifs.filter(n => !n.read).length;

  const filteredNotifs = filter === 'all' 
    ? notifs 
    : filter === 'unread' 
      ? notifs.filter(n => !n.read)
      : notifs.filter(n => n.read);

  const markAllRead = () => {
    setNotifs(notifs.map(n => ({ ...n, read: true })));
  };

  const markAsRead = (id) => {
    setNotifs(notifs.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const deleteNotif = (id) => {
    setNotifs(notifs.filter(n => n.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#121212]/80 backdrop-blur-xl border-b border-[#2A2A2A]">
        <div className="max-w-3xl mx-auto px-4 lg:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to={createPageUrl('Dashboard')} className="flex items-center gap-2 text-[#8A8A8A] hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </Link>
            <Link to={createPageUrl('Settings')} className="p-2 rounded-xl bg-[#1E1E1E] text-[#6A6A6A] hover:text-white transition-colors">
              <Settings className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 lg:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Notifications</h1>
            <p className="text-[#6A6A6A]">
              {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="flex items-center gap-2 px-4 py-2 text-sm text-[#008080] hover:bg-[#008080]/10 rounded-xl transition-colors"
            >
              <Check className="w-4 h-4" />
              Mark all as read
            </button>
          )}
        </div>

        {/* Premium Email Notifs */}
        {!isPremium && (
          <div className="mb-6 p-4 bg-gradient-to-r from-[#FFA07A]/10 to-[#008080]/10 rounded-2xl border border-[#FFA07A]/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Crown className="w-6 h-6 text-[#FFA07A]" />
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-sm text-[#8A8A8A]">Get notified via email for important updates</p>
                </div>
              </div>
              <Link to={createPageUrl('Pricing')} className="px-4 py-2 bg-[#FFA07A] text-[#121212] text-sm font-medium rounded-xl">
                Upgrade
              </Link>
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="flex items-center gap-2 mb-6">
          {['all', 'unread', 'read'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl font-medium capitalize transition-all ${
                filter === f
                  ? 'bg-[#008080] text-white'
                  : 'bg-[#1E1E1E] text-[#8A8A8A] hover:bg-[#2A2A2A] hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredNotifs.map((notif) => {
            const config = typeConfig[notif.type];
            return (
              <div
                key={notif.id}
                className={`relative p-4 bg-[#1E1E1E] rounded-2xl border transition-all ${
                  notif.read ? 'border-[#2A2A2A]' : 'border-[#008080]/50 bg-[#008080]/5'
                }`}
              >
                {!notif.read && (
                  <div className="absolute top-4 right-4 w-2 h-2 bg-[#008080] rounded-full" />
                )}
                
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0`}>
                    <config.icon className={`w-5 h-5 ${config.color}`} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium mb-1">{notif.title}</h3>
                    <p className="text-sm text-[#8A8A8A] mb-2">{notif.message}</p>
                    <p className="text-xs text-[#6A6A6A]">{notif.time}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    {!notif.read && (
                      <button
                        onClick={() => markAsRead(notif.id)}
                        className="p-2 rounded-lg text-[#6A6A6A] hover:text-[#008080] hover:bg-[#008080]/10 transition-colors"
                        title="Mark as read"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotif(notif.id)}
                      className="p-2 rounded-lg text-[#6A6A6A] hover:text-red-400 hover:bg-red-400/10 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredNotifs.length === 0 && (
          <div className="text-center py-12">
            <Bell className="w-12 h-12 text-[#4A4A4A] mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No notifications</h3>
            <p className="text-[#6A6A6A]">You're all caught up!</p>
          </div>
        )}
      </main>
    </div>
  );
}