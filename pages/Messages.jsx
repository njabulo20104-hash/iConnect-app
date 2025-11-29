// Messages.jsx
import React, { useState } from 'react';
import { Search, Send, Phone, Video, MoreVertical, Smile, Paperclip, Crown, Lock } from 'lucide-react';
import Sidebar from '@/components/dashboard/Sidebar';
import Header from '@/components/dashboard/Header';
import TierBadge from '@/components/common/TierBadge';

const conversations = [
  { id: 1, name: 'Alex Thompson', lastMessage: 'Sounds good! Let me check the PR.', time: '2m', unread: 2, online: true, tier: 'developer' },
  { id: 2, name: 'Jordan Lee', lastMessage: 'The PCB design looks great!', time: '1h', unread: 0, online: true, tier: 'build' },
  { id: 3, name: 'Priya Sharma', lastMessage: 'Can we sync on the API integration?', time: '3h', unread: 1, online: false, tier: 'software' },
  { id: 4, name: 'Marcus Rivera', lastMessage: 'Thanks for the review!', time: '1d', unread: 0, online: false, tier: 'general' },
  { id: 5, name: 'Emily Watson', lastMessage: 'I pushed the updates.', time: '2d', unread: 0, online: false, tier: 'software' },
];

const messages = [
  { id: 1, sender: 'them', text: 'Hey! I saw your AI Task Manager project. Really impressive work!', time: '10:30 AM' },
  { id: 2, sender: 'me', text: 'Thanks! I spent a lot of time on the prioritization algorithm.', time: '10:32 AM' },
  { id: 3, sender: 'them', text: 'Would you be interested in collaborating on a similar project? I have some ideas for expanding it.', time: '10:35 AM' },
  { id: 4, sender: 'me', text: 'Absolutely! What did you have in mind?', time: '10:36 AM' },
  { id: 5, sender: 'them', text: 'I was thinking we could add natural language processing for task input and maybe integrate with calendar apps.', time: '10:40 AM' },
  { id: 6, sender: 'me', text: 'That sounds great! The NLP integration would be really useful. Let me check the PR for your calendar suggestion.', time: '10:42 AM' },
  { id: 7, sender: 'them', text: 'Sounds good! Let me check the PR.', time: '10:45 AM' },
];

export default function Messages() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [userTier] = useState('general');
  const isPremium = userTier !== 'general';

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} userTier={userTier} />
      
      {showMobileMenu && (
        <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setShowMobileMenu(false)} />
      )}

      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'}`}>
        <Header onMenuToggle={() => setShowMobileMenu(!showMobileMenu)} showMenu={showMobileMenu} userTier={userTier} />

        <main className="h-[calc(100vh-73px)] flex">
          {/* Conversation List */}
          <div className="w-80 border-r border-[#2A2A2A] flex flex-col">
            <div className="p-4 border-b border-[#2A2A2A]">
              <h2 className="text-lg font-semibold mb-4">Messages</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6A6A6A]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search conversations..."
                  className="w-full pl-10 pr-4 py-2.5 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl text-white text-sm placeholder-[#6A6A6A] focus:outline-none focus:border-[#008080] transition-colors"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv)}
                  className={`w-full p-4 flex items-center gap-3 hover:bg-[#1E1E1E] transition-colors text-left ${
                    selectedConversation?.id === conv.id ? 'bg-[#1E1E1E]' : ''
                  }`}
                >
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#008080] to-[#FFA07A] flex items-center justify-center text-white font-medium">
                      {conv.name.charAt(0)}
                    </div>
                    {conv.online && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#121212]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium truncate">{conv.name}</span>
                      <span className="text-xs text-[#6A6A6A]">{conv.time}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-[#6A6A6A] truncate">{conv.lastMessage}</p>
                      {conv.unread > 0 && (
                        <span className="w-5 h-5 bg-[#008080] text-white text-xs rounded-full flex items-center justify-center">
                          {conv.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Free tier limit */}
            {!isPremium && (
              <div className="p-4 border-t border-[#2A2A2A]">
                <div className="p-3 bg-[#FFA07A]/10 rounded-xl border border-[#FFA07A]/30">
                  <div className="flex items-center gap-2 mb-2">
                    <Crown className="w-4 h-4 text-[#FFA07A]" />
                    <span className="text-sm font-medium">Limited Channels</span>
                  </div>
                  <p className="text-xs text-[#8A8A8A]">Upgrade for unlimited messaging & group chats</p>
                </div>
              </div>
            )}
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {/* Chat Header */}
            <div className="p-4 border-b border-[#2A2A2A] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#008080] to-[#FFA07A] flex items-center justify-center text-white font-medium">
                    {selectedConversation?.name.charAt(0)}
                  </div>
                  {selectedConversation?.online && (
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#121212]" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{selectedConversation?.name}</h3>
                    <TierBadge tier={selectedConversation?.tier} size="sm" />
                  </div>
                  <p className="text-xs text-[#6A6A6A]">
                    {selectedConversation?.online ? 'Online' : 'Offline'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <button className={`p-2.5 rounded-xl transition-colors ${isPremium ? 'bg-[#1E1E1E] text-[#8A8A8A] hover:text-white' : 'bg-[#1E1E1E] text-[#4A4A4A] cursor-not-allowed'}`} disabled={!isPremium}>
                  <Phone className="w-5 h-5" />
                </button>
                <button className={`p-2.5 rounded-xl transition-colors ${isPremium ? 'bg-[#1E1E1E] text-[#8A8A8A] hover:text-white' : 'bg-[#1E1E1E] text-[#4A4A4A] cursor-not-allowed'}`} disabled={!isPremium}>
                  <Video className="w-5 h-5" />
                </button>
                <button className="p-2.5 rounded-xl bg-[#1E1E1E] text-[#8A8A8A] hover:text-white transition-colors">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[70%] px-4 py-3 rounded-2xl ${
                      msg.sender === 'me'
                        ? 'bg-[#008080] text-white rounded-br-sm'
                        : 'bg-[#1E1E1E] text-white rounded-bl-sm'
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${msg.sender === 'me' ? 'text-[#00a0a0]' : 'text-[#6A6A6A]'}`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-[#2A2A2A]">
              <div className="flex items-center gap-3">
                <button className="p-2.5 rounded-xl bg-[#1E1E1E] text-[#6A6A6A] hover:text-white transition-colors">
                  <Paperclip className="w-5 h-5" />
                </button>
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="w-full px-4 py-3 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl text-white placeholder-[#6A6A6A] focus:outline-none focus:border-[#008080] transition-colors pr-12"
                  />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6A6A6A] hover:text-white transition-colors">
                    <Smile className="w-5 h-5" />
                  </button>
                </div>
                <button className="p-3 rounded-xl bg-[#008080] text-white hover:bg-[#006666] transition-colors">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}