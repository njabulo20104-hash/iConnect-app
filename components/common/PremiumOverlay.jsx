// PremiumOverlay.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Lock, Sparkles, ArrowRight } from 'lucide-react';

export default function PremiumOverlay({ feature = "this feature", tier = "Premium" }) {
  return (
    <div className="absolute inset-0 bg-[#121212]/90 backdrop-blur-sm rounded-2xl flex items-center justify-center z-20">
      <div className="text-center p-6 max-w-sm">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#FFA07A]/20 to-[#008080]/20 flex items-center justify-center">
          <Lock className="w-8 h-8 text-[#FFA07A]" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Upgrade to {tier}</h3>
        <p className="text-[#8A8A8A] text-sm mb-6">
          Unlock {feature} and more powerful engineering tools
        </p>
        <Link
          to={createPageUrl('Pricing')}
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#008080] to-[#006666] text-white font-medium rounded-xl hover:shadow-lg hover:shadow-[#008080]/30 transition-all"
        >
          <Sparkles className="w-4 h-4" />
          Upgrade Now
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}