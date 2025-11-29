// About.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft, Sparkles, Target, Users, Zap, Globe, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-[#121212] text-white">
      <div className="fixed inset-0 bg-gradient-to-br from-[#008080]/5 via-transparent to-[#FFA07A]/5 pointer-events-none" />
      
      <header className="sticky top-0 z-50 bg-[#121212]/80 backdrop-blur-xl border-b border-[#2A2A2A]">
        <div className="max-w-4xl mx-auto px-4 lg:px-6 py-4">
          <Link to={createPageUrl('Landing')} className="flex items-center gap-2 text-[#8A8A8A] hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 lg:px-6 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#008080] to-[#006666] flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold">iConnect</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-[#8A8A8A] max-w-2xl mx-auto">
            Building the future of engineering collaboration, one connection at a time.
          </p>
        </div>

        <div className="space-y-12">
          {/* Mission */}
          <section className="bg-[#1E1E1E] rounded-2xl border border-[#2A2A2A] p-8">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-6 h-6 text-[#008080]" />
              <h2 className="text-xl font-bold">Our Mission</h2>
            </div>
            <p className="text-[#AAAAAA] leading-relaxed">
              iConnect exists to bridge the gap between software and hardware engineers, creating a unified platform where collaboration knows no boundaries. We believe that the best innovations happen when diverse engineering minds come together.
            </p>
          </section>

          {/* Values */}
          <section>
            <h2 className="text-xl font-bold mb-6 text-center">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Users, title: 'Community First', desc: 'We prioritize our community and their success above all else.' },
                { icon: Zap, title: 'Innovation', desc: 'Pushing boundaries and embracing new technologies.' },
                { icon: Heart, title: 'Inclusivity', desc: 'Creating a welcoming space for engineers of all backgrounds.' },
              ].map((value, i) => (
                <div key={i} className="p-6 bg-[#1E1E1E] rounded-2xl border border-[#2A2A2A]">
                  <value.icon className="w-8 h-8 text-[#008080] mb-4" />
                  <h3 className="font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-[#8A8A8A]">{value.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Stats */}
          <section className="bg-gradient-to-r from-[#008080]/20 to-[#FFA07A]/20 rounded-2xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { value: '50K+', label: 'Engineers' },
                { value: '10K+', label: 'Projects' },
                { value: '500+', label: 'Communities' },
                { value: '100+', label: 'Countries' },
              ].map((stat, i) => (
                <div key={i}>
                  <p className="text-3xl font-bold text-[#008080]">{stat.value}</p>
                  <p className="text-sm text-[#8A8A8A]">{stat.label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center">
            <h2 className="text-xl font-bold mb-4">Ready to Connect?</h2>
            <p className="text-[#8A8A8A] mb-6">Join thousands of engineers already building on iConnect.</p>
            <Link
              to={createPageUrl('Auth')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#008080] text-white font-medium rounded-xl hover:bg-[#006666] transition-all"
            >
              <Sparkles className="w-4 h-4" />
              Get Started Free
            </Link>
          </section>
        </div>
      </main>
    </div>
  );
}