// ToastNotification.jsx
import React, { useEffect, useState } from 'react';
import { X, Bell, CheckCircle, AlertCircle, Info } from 'lucide-react';

const icons = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
  notification: Bell,
};

const colors = {
  success: 'border-green-500/30 bg-green-500/10',
  error: 'border-red-500/30 bg-red-500/10',
  info: 'border-[#008080]/30 bg-[#008080]/10',
  notification: 'border-[#FFA07A]/30 bg-[#FFA07A]/10',
};

const iconColors = {
  success: 'text-green-400',
  error: 'text-red-400',
  info: 'text-[#008080]',
  notification: 'text-[#FFA07A]',
};

export default function ToastNotification({ 
  type = 'info', 
  title, 
  message, 
  onClose, 
  autoClose = true,
  duration = 5000 
}) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    if (autoClose) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(onClose, 300);
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [autoClose, duration, onClose]);

  const Icon = icons[type];

  return (
    <div
      className={`fixed top-24 right-6 z-50 max-w-sm w-full transform transition-all duration-300 ease-out ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}
    >
      <div className={`flex items-start gap-3 p-4 rounded-xl border ${colors[type]} backdrop-blur-sm shadow-lg`}>
        <Icon className={`w-5 h-5 mt-0.5 ${iconColors[type]}`} />
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-white text-sm">{title}</h4>
          {message && <p className="text-[#8A8A8A] text-xs mt-1">{message}</p>}
        </div>
        <button
          onClick={() => {
            setIsVisible(false);
            setTimeout(onClose, 300);
          }}
          className="text-[#6A6A6A] hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}