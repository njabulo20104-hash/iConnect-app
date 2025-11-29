// Auth.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Mail, ArrowLeft, Sparkles, X, Check, User, Briefcase, Code2, Cpu } from 'lucide-react';

export default function Auth() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [selectedInterests, setSelectedInterests] = useState([]);
  
  const interests = ['Web Development', 'Mobile Apps', 'AI/ML', 'IoT', 'Embedded Systems', 'PCB Design', 'Robotics', 'DevOps'];

  const handleContinue = () => {
    if (onboardingStep < 2) {
      setOnboardingStep(onboardingStep + 1);
    } else {
      setShowOnboarding(false);
    }
  };

  // Onboarding Modal
  const OnboardingModal = () => (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#1E1E1E] border border-[#2A2A2A] rounded-3xl p-8 max-w-md w-full">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#008080] flex items-center justify-center text-white text-sm font-bold">
              {onboardingStep}
            </div>
            <span className="text-sm text-[#6A6A6A]">of 2</span>
          </div>
          <button onClick={() => setShowOnboarding(false)} className="text-[#6A6A6A] hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {onboardingStep === 1 && (
          <>
            <h2 className="text-xl font-bold mb-2">Welcome to iConnect!</h2>
            <p className="text-[#8A8A8A] mb-6">Tell us about yourself to personalize your experience.</p>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-[#8A8A8A] mb-2">Display Name</label>
                <input type="text" placeholder="Your name" className="w-full px-4 py-3 bg-[#121212] border border-[#2A2A2A] rounded-xl text-white placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080]" />
              </div>
              <div>
                <label className="block text-sm text-[#8A8A8A] mb-2">I am a...</label>
                <div className="grid grid-cols-2 gap-3">
                  {[{ icon: Code2, label: 'Software Engineer' }, { icon: Cpu, label: 'Hardware Engineer' }, { icon: Briefcase, label: 'Student' }, { icon: User, label: 'Hobbyist' }].map((role) => (
                    <button key={role.label} className="p-3 rounded-xl border border-[#2A2A2A] hover:border-[#008080] hover:bg-[#008080]/10 transition-all text-left">
                      <role.icon className="w-5 h-5 text-[#008080] mb-2" />
                      <span className="text-sm">{role.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {onboardingStep === 2 && (
          <>
            <h2 className="text-xl font-bold mb-2">Select your interests</h2>
            <p className="text-[#8A8A8A] mb-6">Choose topics you want to explore.</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {interests.map((interest) => (
                <button
                  key={interest}
                  onClick={() => setSelectedInterests(prev => prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest])}
                  className={`px-4 py-2 rounded-xl text-sm transition-all ${selectedInterests.includes(interest) ? 'bg-[#008080] text-white' : 'bg-[#2A2A2A] text-[#8A8A8A] hover:bg-[#3A3A3A]'}`}
                >
                  {selectedInterests.includes(interest) && <Check className="w-3 h-3 inline mr-1" />}
                  {interest}
                </button>
              ))}
            </div>
          </>
        )}

        <div className="flex gap-3 mt-6">
          {onboardingStep > 1 && (
            <button onClick={() => setOnboardingStep(onboardingStep - 1)} className="flex-1 py-3 border border-[#2A2A2A] text-white rounded-xl hover:bg-[#2A2A2A] transition-all">
              Back
            </button>
          )}
          <Link to={createPageUrl('Dashboard')} onClick={handleContinue} className="flex-1 py-3 bg-[#008080] text-white text-center rounded-xl hover:bg-[#006666] transition-all font-medium">
            {onboardingStep === 2 ? 'Get Started' : 'Continue'}
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#121212] text-white flex items-center justify-center p-6">
      {showOnboarding && <OnboardingModal />}
      
      {/* Background effects */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#008080]/10 via-transparent to-[#FFA07A]/5 pointer-events-none" />
      <div className="fixed top-1/4 left-1/4 w-64 h-64 bg-[#008080]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-1/4 right-1/4 w-64 h-64 bg-[#FFA07A]/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10 w-full max-w-md">
        {/* Back button */}
        <Link
          to={createPageUrl('Landing')}
          className="inline-flex items-center gap-2 text-[#6A6A6A] hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>
        
        {/* Card */}
        <div className="bg-[#1E1E1E] border border-[#2A2A2A] rounded-3xl p-8 shadow-2xl">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#008080] to-[#006666] flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold">iConnect</span>
          </div>
          
          <h1 className="text-2xl font-bold text-center mb-2">Welcome back</h1>
          <p className="text-[#6A6A6A] text-center mb-8">Sign in to continue building</p>
          
          {/* Social login buttons */}
          <div className="space-y-4">
            <button
              onClick={() => setShowOnboarding(true)}
              className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-white text-[#121212] font-medium rounded-xl hover:bg-gray-100 transition-all duration-200 hover:scale-[1.02]"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Sign in with Google
            </button>
            
            <button
              onClick={() => setShowOnboarding(true)}
              className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#24292e] text-white font-medium rounded-xl hover:bg-[#2f363d] transition-all duration-200 hover:scale-[1.02]"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              Sign in with GitHub
            </button>
          </div>
          
          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-[#2A2A2A]" />
            <span className="text-sm text-[#6A6A6A]">or</span>
            <div className="flex-1 h-px bg-[#2A2A2A]" />
          </div>
          
          {/* Email form */}
          <form className="space-y-4">
            <div>
              <label className="block text-sm text-[#8A8A8A] mb-2">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 bg-[#121212] border border-[#2A2A2A] rounded-xl text-white placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080] transition-colors"
              />
            </div>
            
            <div>
              <label className="block text-sm text-[#8A8A8A] mb-2">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-[#121212] border border-[#2A2A2A] rounded-xl text-white placeholder-[#4A4A4A] focus:outline-none focus:border-[#008080] transition-colors"
              />
            </div>
            
            <button
              onClick={() => setShowOnboarding(true)}
              className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#008080] text-white font-semibold rounded-xl hover:bg-[#006666] transition-all duration-200 hover:shadow-lg hover:shadow-[#008080]/30"
            >
              <Mail className="w-5 h-5" />
              Sign Up with Email
            </button>
          </form>
          
          {/* Terms */}
          <p className="text-xs text-[#4A4A4A] text-center mt-6">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}