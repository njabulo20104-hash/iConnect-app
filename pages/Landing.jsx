// Landing.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowRight, Sparkles, Users, Rocket, Code2, Hammer, Globe } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#121212] text-white overflow-hidden">
      {/* Animated background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#008080]/10 via-transparent to-[#FFA07A]/5 pointer-events-none" />
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-[#008080]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-0 right-1/4 w-96 h-96 bg-[#FFA07A]/10 rounded-full blur-3xl pointer-events-none" />
      
      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 sm:px-12 py-6">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#008080] to-[#006666] flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold">iConnect</span>
        </div>
        
        <div className="hidden sm:flex items-center gap-8">
          <Link to={createPageUrl('Dashboard')} className="text-[#AAAAAA] hover:text-white transition-colors">
            Explore
          </Link>
          <Link to={createPageUrl('AddProject')} className="text-[#AAAAAA] hover:text-white transition-colors">
            Create
          </Link>
        </div>
        
        <Link
          to={createPageUrl('Auth')}
          className="px-5 py-2.5 text-sm font-medium border border-[#008080] text-[#008080] rounded-xl hover:bg-[#008080] hover:text-white transition-all duration-200"
        >
          Sign In
        </Link>
      </nav>
      
      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E1E1E] border border-[#2A2A2A] rounded-full mb-8 animate-pulse">
          <span className="w-2 h-2 bg-[#FFA07A] rounded-full" />
          <span className="text-sm text-[#AAAAAA]">Join 10,000+ creators building together</span>
        </div>
        
        <h1 className="text-5xl sm:text-7xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-white via-[#008080] to-[#FFA07A] bg-clip-text text-transparent">
            Connect. Share. Build.
          </span>
        </h1>
        
        <p className="max-w-2xl text-lg sm:text-xl text-[#8A8A8A] mb-12 leading-relaxed">
          The community platform for creators, developers, and builders to showcase projects, 
          collaborate, and grow together.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to={createPageUrl('Auth')}
            className="group px-8 py-4 text-lg font-semibold bg-[#008080] text-white rounded-2xl hover:bg-[#006666] transition-all duration-300 hover:shadow-xl hover:shadow-[#008080]/30 flex items-center justify-center gap-2"
          >
            Sign Up / Log In
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <Link
            to={createPageUrl('Dashboard')}
            className="group px-8 py-4 text-lg font-semibold bg-[#1E1E1E] text-white border border-[#2A2A2A] rounded-2xl hover:border-[#FFA07A] hover:text-[#FFA07A] transition-all duration-300 flex items-center justify-center gap-2"
          >
            View Projects
            <Rocket className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          </Link>
        </div>
        
        {/* Feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-24 max-w-4xl w-full">
          {[
            { icon: Code2, title: 'Software', desc: 'Share your code and apps' },
            { icon: Hammer, title: 'Build', desc: 'Showcase hardware projects' },
            { icon: Globe, title: 'General', desc: 'Creative ideas & more' },
          ].map((item, i) => (
            <div
              key={i}
              className="group p-6 bg-[#1E1E1E]/50 backdrop-blur-sm border border-[#2A2A2A] rounded-2xl hover:border-[#008080]/50 transition-all duration-300"
            >
              <div className="w-12 h-12 mb-4 rounded-xl bg-gradient-to-br from-[#008080]/20 to-transparent flex items-center justify-center group-hover:scale-110 transition-transform">
                <item.icon className="w-6 h-6 text-[#008080]" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-[#6A6A6A]">{item.desc}</p>
            </div>
          ))}
        </div>
      </main>
      
      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-[#2A2A2A]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#008080] to-[#006666] flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-white">iConnect</span>
              </div>
              <p className="text-sm text-[#6A6A6A]">
                The engineering collaboration platform for creators and builders.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-[#6A6A6A]">
                <li><Link to={createPageUrl('Dashboard')} className="hover:text-white transition-colors">Dashboard</Link></li>
                <li><Link to={createPageUrl('Communities')} className="hover:text-white transition-colors">Communities</Link></li>
                <li><Link to={createPageUrl('Projects')} className="hover:text-white transition-colors">Projects</Link></li>
                <li><Link to={createPageUrl('Pricing')} className="hover:text-white transition-colors">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-[#6A6A6A]">
                <li><Link to={createPageUrl('About')} className="hover:text-white transition-colors">About</Link></li>
                <li><Link to={createPageUrl('Contact')} className="hover:text-white transition-colors">Contact</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-[#6A6A6A]">
                <li><Link to={createPageUrl('Privacy')} className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-[#2A2A2A] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#4A4A4A]">© 2024 iConnect. Built with passion.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-[#6A6A6A] hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a href="#" className="text-[#6A6A6A] hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>
              </a>
              <a href="#" className="text-[#6A6A6A] hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}