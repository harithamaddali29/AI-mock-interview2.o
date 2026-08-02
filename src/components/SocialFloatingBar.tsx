import React from 'react';
import { Linkedin, Instagram, Github, Heart } from 'lucide-react';

export const SocialFloatingBar: React.FC = () => {
  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/haritha-maddali-120272306?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      icon: Linkedin,
      bgColor: 'hover:bg-blue-600',
      textColor: 'hover:text-white text-blue-600',
      ringColor: 'hover:ring-blue-300',
      gradient: 'from-blue-500 to-cyan-500',
      label: 'Connect on LinkedIn 💼'
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/heraabluess_?igsh=MXNjdGZ6ZWh1bGU0eA==',
      icon: Instagram,
      bgColor: 'hover:bg-gradient-to-tr hover:from-amber-500 hover:via-rose-500 hover:to-purple-600',
      textColor: 'hover:text-white text-rose-500',
      ringColor: 'hover:ring-pink-300',
      gradient: 'from-pink-500 via-rose-500 to-yellow-500',
      label: 'Follow on Instagram 📸'
    },
    {
      name: 'GitHub',
      url: 'https://share.google/Xsr4OcofGveNc93IH',
      icon: Github,
      bgColor: 'hover:bg-slate-900',
      textColor: 'hover:text-white text-slate-800',
      ringColor: 'hover:ring-slate-400',
      gradient: 'from-slate-700 to-slate-900',
      label: 'View on GitHub 🐙'
    }
  ];

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-white/90 backdrop-blur-md px-3 py-2 rounded-full shadow-lg border border-pink-200/80 transition-all duration-300 hover:shadow-pink-200/50 hover:shadow-xl group">
      <div className="hidden sm:flex items-center gap-1.5 pl-1 pr-2 text-[11px] font-semibold text-slate-600 border-r border-slate-200/80">
        <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 animate-pulse" />
        <span className="bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">Connect</span>
      </div>

      <div className="flex items-center gap-2">
        {socialLinks.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.name}
              className={`relative group/icon p-2.5 rounded-full bg-slate-100/80 ${item.textColor} ${item.bgColor} transition-all duration-300 transform hover:scale-115 hover:-translate-y-1 shadow-2xs hover:shadow-md ring-2 ring-transparent ${item.ringColor}`}
            >
              <Icon className="w-4 h-4 transition-transform duration-300 group-hover/icon:rotate-6" />

              {/* Cute Tooltip */}
              <span className="absolute bottom-full right-0 mb-2 hidden group-hover/icon:flex items-center whitespace-nowrap bg-slate-900 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-md pointer-events-none transition-opacity duration-200">
                {item.label}
                <span className="absolute top-full right-3 border-4 border-transparent border-t-slate-900"></span>
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
};
