// Privacy.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft, Shield } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="min-h-screen bg-[#121212] text-white">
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
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#008080]/20 mb-6">
            <Shield className="w-8 h-8 text-[#008080]" />
          </div>
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-[#8A8A8A]">Last updated: January 2024</p>
        </div>

        <div className="bg-[#1E1E1E] rounded-2xl border border-[#2A2A2A] p-8 space-y-8">
          {[
            {
              title: '1. Information We Collect',
              content: 'We collect information you provide directly, including name, email, profile information, and project data. We also automatically collect usage data, device information, and cookies.'
            },
            {
              title: '2. How We Use Your Information',
              content: 'We use your information to provide and improve our services, communicate with you, personalize your experience, and ensure platform security.'
            },
            {
              title: '3. Information Sharing',
              content: 'We do not sell your personal information. We may share data with service providers, for legal compliance, or with your consent. Project information you make public is visible to other users.'
            },
            {
              title: '4. Data Security',
              content: 'We implement industry-standard security measures to protect your data. However, no method of transmission over the Internet is 100% secure.'
            },
            {
              title: '5. Your Rights',
              content: 'You can access, update, or delete your account information. You can opt out of marketing communications. EU users have additional rights under GDPR.'
            },
            {
              title: '6. Cookies',
              content: 'We use cookies and similar technologies to enhance your experience, analyze usage, and deliver personalized content.'
            },
            {
              title: '7. Changes to This Policy',
              content: 'We may update this policy periodically. We will notify you of significant changes via email or platform notification.'
            },
            {
              title: '8. Contact Us',
              content: 'For privacy-related questions, contact us at privacy@iconnect.dev'
            },
          ].map((section, i) => (
            <div key={i}>
              <h2 className="text-lg font-semibold mb-3 text-[#008080]">{section.title}</h2>
              <p className="text-[#AAAAAA] leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}