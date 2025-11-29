// Pricing.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { 
  ArrowLeft, Check, X, Code2, Cpu, Sparkles, Users, Crown,
  GitBranch, Cloud, Lock, Zap, MessageSquare, Video, Database
} from 'lucide-react';

const tiers = [
  {
    id: 'general',
    name: 'General',
    price: 'Free',
    period: '',
    description: 'Perfect for getting started and exploring the platform',
    icon: Users,
    color: 'from-gray-400 to-gray-600',
    features: [
      { text: 'Up to 10 projects/month', included: true },
      { text: 'Join 5 projects/month', included: true },
      { text: '200MB storage', included: true },
      { text: 'Basic community access', included: true },
      { text: 'Public projects only', included: true },
      { text: 'Git integration', included: false },
      { text: 'CI/CD simulation', included: false },
      { text: 'Advanced analytics', included: false },
      { text: 'BOM builder', included: false },
      { text: 'Circuit simulator', included: false },
      { text: 'Priority support', included: false },
    ],
    cta: 'Current Plan',
    ctaDisabled: true,
  },
  {
    id: 'software',
    name: 'Software Pro',
    price: '$12',
    period: '/month',
    description: 'For software engineers who want advanced tools',
    icon: Code2,
    color: 'from-[#008080] to-[#006666]',
    popular: true,
    features: [
      { text: 'Unlimited projects', included: true },
      { text: 'Unlimited joins', included: true },
      { text: '50GB storage', included: true },
      { text: 'Private projects', included: true },
      { text: 'Git integration', included: true },
      { text: 'CI/CD simulation', included: true },
      { text: 'Code review tools', included: true },
      { text: 'Deployment previews', included: true },
      { text: 'Advanced analytics', included: true },
      { text: 'BOM builder', included: false },
      { text: 'Circuit simulator', included: false },
    ],
    cta: 'Upgrade Now',
    ctaDisabled: false,
  },
  {
    id: 'build',
    name: 'Build Pro',
    price: '$15',
    period: '/month',
    description: 'For hardware engineers and makers',
    icon: Cpu,
    color: 'from-[#FFA07A] to-[#FF7F50]',
    features: [
      { text: 'Unlimited projects', included: true },
      { text: 'Unlimited joins', included: true },
      { text: '100GB storage', included: true },
      { text: 'Private projects', included: true },
      { text: 'BOM builder', included: true },
      { text: 'Circuit simulator', included: true },
      { text: 'PCB version control', included: true },
      { text: '3D model previews', included: true },
      { text: 'Hardware testing logs', included: true },
      { text: 'IoT integrations', included: true },
      { text: 'Full meeting integration', included: true },
    ],
    cta: 'Upgrade Now',
    ctaDisabled: false,
  },
];

const developerProgram = {
  title: 'Developer Program',
  description: 'Free premium access for active contributors who meet our criteria',
  benefits: [
    'Full premium access',
    'Special developer badge',
    'Early access to features',
    'Direct feedback channel',
  ],
  requirements: [
    'Minimum 1,000 ECS score',
    '5+ completed projects',
    'Active community participation',
    'Regular contributions',
  ],
};

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <div className="min-h-screen bg-[#121212] text-white">
      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#008080]/5 via-transparent to-[#FFA07A]/5 pointer-events-none" />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#121212]/80 backdrop-blur-xl border-b border-[#2A2A2A]">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to={createPageUrl('Dashboard')} className="flex items-center gap-2 text-[#8A8A8A] hover:text-white transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 lg:px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E1E1E] border border-[#2A2A2A] rounded-full mb-6">
            <Crown className="w-4 h-4 text-[#FFA07A]" />
            <span className="text-sm text-[#AAAAAA]">Unlock your engineering potential</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">Choose Your Plan</h1>
          <p className="text-[#8A8A8A] max-w-xl mx-auto">
            Start free and upgrade as you grow. All plans include core community features.
          </p>

          {/* Billing toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={annual ? 'text-[#6A6A6A]' : 'text-white'}>Monthly</span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`relative w-14 h-7 rounded-full transition-colors ${annual ? 'bg-[#008080]' : 'bg-[#2A2A2A]'}`}
            >
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform ${annual ? 'left-8' : 'left-1'}`} />
            </button>
            <span className={annual ? 'text-white' : 'text-[#6A6A6A]'}>
              Annual <span className="text-[#008080] text-sm">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`relative bg-[#1E1E1E] rounded-2xl border ${
                tier.popular ? 'border-[#008080]' : 'border-[#2A2A2A]'
              } overflow-hidden`}
            >
              {tier.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-[#008080] to-[#006666] text-white text-center py-2 text-sm font-medium">
                  Most Popular
                </div>
              )}

              <div className={`p-6 ${tier.popular ? 'pt-12' : ''}`}>
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tier.color} flex items-center justify-center mb-4`}>
                  <tier.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-xl font-bold mb-1">{tier.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-3xl font-bold">{annual && tier.price !== 'Free' ? `$${Math.round(parseInt(tier.price.slice(1)) * 0.8)}` : tier.price}</span>
                  {tier.period && <span className="text-[#6A6A6A]">{tier.period}</span>}
                </div>
                <p className="text-sm text-[#6A6A6A] mb-6">{tier.description}</p>

                <button
                  disabled={tier.ctaDisabled}
                  className={`w-full py-3 rounded-xl font-medium transition-all ${
                    tier.ctaDisabled
                      ? 'bg-[#2A2A2A] text-[#6A6A6A] cursor-not-allowed'
                      : tier.popular
                      ? 'bg-[#008080] text-white hover:bg-[#006666] hover:shadow-lg hover:shadow-[#008080]/30'
                      : 'bg-[#2A2A2A] text-white hover:bg-[#3A3A3A]'
                  }`}
                >
                  {tier.cta}
                </button>

                <div className="mt-6 pt-6 border-t border-[#2A2A2A] space-y-3">
                  {tier.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      {feature.included ? (
                        <Check className="w-4 h-4 text-[#008080] flex-shrink-0" />
                      ) : (
                        <X className="w-4 h-4 text-[#4A4A4A] flex-shrink-0" />
                      )}
                      <span className={feature.included ? 'text-[#AAAAAA]' : 'text-[#4A4A4A]'}>
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Developer Program */}
        <div className="bg-gradient-to-r from-purple-500/10 to-[#008080]/10 rounded-2xl border border-purple-500/30 p-8">
          <div className="flex flex-col lg:flex-row items-start gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{developerProgram.title}</h3>
                  <p className="text-sm text-purple-400">Special Access Program</p>
                </div>
              </div>
              <p className="text-[#AAAAAA] mb-6">{developerProgram.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-semibold text-white mb-3">Benefits</h4>
                  <ul className="space-y-2">
                    {developerProgram.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-[#8A8A8A]">
                        <Check className="w-4 h-4 text-purple-400" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white mb-3">Requirements</h4>
                  <ul className="space-y-2">
                    {developerProgram.requirements.map((req, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-[#8A8A8A]">
                        <div className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:w-64 w-full">
              <button className="w-full py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all">
                Apply Now
              </button>
              <p className="text-xs text-[#6A6A6A] text-center mt-3">
                Applications reviewed monthly
              </p>
            </div>
          </div>
        </div>

        {/* Features Comparison */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-center mb-8">All Features</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: GitBranch, title: 'Git Integration', desc: 'Connect your repositories' },
              { icon: Cloud, title: 'CI/CD Simulation', desc: 'Test deployments' },
              { icon: Lock, title: 'Private Projects', desc: 'Control visibility' },
              { icon: Zap, title: 'Task Automation', desc: 'Automate workflows' },
              { icon: MessageSquare, title: 'Team Chat', desc: 'Built-in messaging' },
              { icon: Video, title: 'Meeting Integration', desc: 'Zoom, Meet, Teams' },
              { icon: Database, title: 'BOM Builder', desc: 'Track components' },
              { icon: Cpu, title: 'Circuit Simulator', desc: 'Test designs' },
            ].map((feature, i) => (
              <div key={i} className="p-4 bg-[#1E1E1E] rounded-xl border border-[#2A2A2A]">
                <feature.icon className="w-6 h-6 text-[#008080] mb-3" />
                <h4 className="font-medium mb-1">{feature.title}</h4>
                <p className="text-xs text-[#6A6A6A]">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-16 text-center">
          <p className="text-[#6A6A6A]">
            Have questions? <a href="#" className="text-[#008080] hover:underline">Contact our team</a>
          </p>
        </div>
      </main>
    </div>
  );
}