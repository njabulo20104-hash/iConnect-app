// Settings.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, User, Bell, Lock, CreditCard, Palette, Globe,
  Shield, LogOut, ChevronRight, Crown, Check, Moon, Sun
} from 'lucide-react';
import TierBadge from '@/components/common/TierBadge';

const settingsSections = [
  {
    title: 'Account',
    items: [
      { icon: User, label: 'Profile', desc: 'Manage your profile information', page: 'Profile' },
      { icon: Lock, label: 'Security', desc: 'Password and authentication' },
      { icon: Bell, label: 'Notifications', desc: 'Email and push notifications' },
    ]
  },
  {
    title: 'Preferences',
    items: [
      { icon: Palette, label: 'Appearance', desc: 'Theme and display settings' },
      { icon: Globe, label: 'Language', desc: 'Language and region' },
    ]
  },
  {
    title: 'Subscription',
    items: [
      { icon: CreditCard, label: 'Billing', desc: 'Manage your subscription', page: 'Pricing' },
      { icon: Crown, label: 'Upgrade', desc: 'View available plans', page: 'Pricing' },
    ]
  },
];

export default function Settings() {
  const [userTier] = useState('general');
  const [darkMode, setDarkMode] = useState(true);
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [pushNotifs, setPushNotifs] = useState(true);
  const isPremium = userTier !== 'general';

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
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 lg:px-6 py-8">
        <h1 className="text-2xl font-bold mb-2">Settings</h1>
        <p className="text-[#6A6A6A] mb-8">Manage your account and preferences</p>

        {/* Current Plan */}
        <div className="bg-[#1E1E1E] rounded-2xl border border-[#2A2A2A] p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#008080] to-[#006666] flex items-center justify-center text-white font-bold">
                U
              </div>
              <div>
                <p className="font-semibold">Your Plan</p>
                <TierBadge tier={userTier} />
              </div>
            </div>
            {!isPremium && (
              <Link
                to={createPageUrl('Pricing')}
                className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#FFA07A] to-[#FF7F50] text-white font-medium rounded-xl hover:shadow-lg transition-all"
              >
                <Crown className="w-4 h-4" />
                Upgrade
              </Link>
            )}
          </div>
          
          {!isPremium && (
            <div className="mt-4 p-4 bg-[#121212] rounded-xl">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-[#6A6A6A]">Projects this month</span>
                <span className="text-white">2 of 10</span>
              </div>
              <div className="h-2 bg-[#2A2A2A] rounded-full overflow-hidden">
                <div className="h-full bg-[#008080] rounded-full" style={{ width: '20%' }} />
              </div>
              <div className="flex items-center justify-between text-sm mt-2">
                <span className="text-[#6A6A6A]">Storage used</span>
                <span className="text-white">45MB of 200MB</span>
              </div>
              <div className="h-2 bg-[#2A2A2A] rounded-full overflow-hidden mt-1">
                <div className="h-full bg-[#008080] rounded-full" style={{ width: '22.5%' }} />
              </div>
            </div>
          )}
        </div>

        {/* Settings Sections */}
        <div className="space-y-6">
          {settingsSections.map((section) => (
            <div key={section.title} className="bg-[#1E1E1E] rounded-2xl border border-[#2A2A2A] overflow-hidden">
              <div className="px-6 py-4 border-b border-[#2A2A2A]">
                <h2 className="font-semibold">{section.title}</h2>
              </div>
              <div className="divide-y divide-[#2A2A2A]">
                {section.items.map((item) => (
                  <Link
                    key={item.label}
                    to={item.page ? createPageUrl(item.page) : '#'}
                    className="flex items-center justify-between p-4 hover:bg-[#2A2A2A]/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#2A2A2A] flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-[#8A8A8A]" />
                      </div>
                      <div>
                        <p className="font-medium">{item.label}</p>
                        <p className="text-sm text-[#6A6A6A]">{item.desc}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#6A6A6A]" />
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {/* Quick Toggles */}
          <div className="bg-[#1E1E1E] rounded-2xl border border-[#2A2A2A] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#2A2A2A]">
              <h2 className="font-semibold">Quick Settings</h2>
            </div>
            <div className="divide-y divide-[#2A2A2A]">
              {/* Dark Mode */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#2A2A2A] flex items-center justify-center">
                    {darkMode ? <Moon className="w-5 h-5 text-[#8A8A8A]" /> : <Sun className="w-5 h-5 text-[#8A8A8A]" />}
                  </div>
                  <div>
                    <p className="font-medium">Dark Mode</p>
                    <p className="text-sm text-[#6A6A6A]">Use dark theme</p>
                  </div>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${darkMode ? 'bg-[#008080]' : 'bg-[#2A2A2A]'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${darkMode ? 'left-7' : 'left-1'}`} />
                </button>
              </div>

              {/* Email Notifications */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#2A2A2A] flex items-center justify-center">
                    <Bell className="w-5 h-5 text-[#8A8A8A]" />
                  </div>
                  <div>
                    <p className="font-medium">Email Notifications</p>
                    <p className="text-sm text-[#6A6A6A]">Receive updates via email</p>
                  </div>
                </div>
                <button
                  onClick={() => setEmailNotifs(!emailNotifs)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${emailNotifs ? 'bg-[#008080]' : 'bg-[#2A2A2A]'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${emailNotifs ? 'left-7' : 'left-1'}`} />
                </button>
              </div>

              {/* Push Notifications */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#2A2A2A] flex items-center justify-center">
                    <Bell className="w-5 h-5 text-[#8A8A8A]" />
                  </div>
                  <div>
                    <p className="font-medium">Push Notifications</p>
                    <p className="text-sm text-[#6A6A6A]">Get notified in-app</p>
                  </div>
                </div>
                <button
                  onClick={() => setPushNotifs(!pushNotifs)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${pushNotifs ? 'bg-[#008080]' : 'bg-[#2A2A2A]'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${pushNotifs ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            </div>
          </div>

          {/* Danger Zone */}
          <div className="bg-[#1E1E1E] rounded-2xl border border-red-500/30 overflow-hidden">
            <div className="px-6 py-4 border-b border-[#2A2A2A]">
              <h2 className="font-semibold text-red-400">Danger Zone</h2>
            </div>
            <div className="p-4 space-y-3">
              <button className="w-full flex items-center justify-between p-4 rounded-xl border border-[#2A2A2A] hover:border-red-500/50 hover:bg-red-500/10 transition-all">
                <div className="flex items-center gap-3">
                  <LogOut className="w-5 h-5 text-red-400" />
                  <span>Sign Out</span>
                </div>
              </button>
              <button className="w-full flex items-center justify-between p-4 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5" />
                  <span>Delete Account</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}