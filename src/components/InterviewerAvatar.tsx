import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mic, Volume2, Sparkles, UserCheck } from 'lucide-react';

interface InterviewerAvatarProps {
  isSpeaking: boolean;
  isListening: boolean;
  interviewerName?: string;
  interviewerRole?: string;
}

export const InterviewerAvatar: React.FC<InterviewerAvatarProps> = ({
  isSpeaking,
  isListening,
  interviewerName = 'Elena Vance',
  interviewerRole = 'Senior Technical Recruiter'
}) => {
  const [blink, setBlink] = useState(false);
  const [mouthFrame, setMouthFrame] = useState(0);

  // Blink interval for realistic natural gaze
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 180);
    }, 4000 + Math.random() * 2000);

    return () => clearInterval(blinkInterval);
  }, []);

  // Lip sync animation frame loop when speaking
  useEffect(() => {
    if (!isSpeaking) {
      setMouthFrame(0);
      return;
    }

    const mouthInterval = setInterval(() => {
      setMouthFrame((prev) => (prev + 1) % 4);
    }, 130);

    return () => clearInterval(mouthInterval);
  }, [isSpeaking]);

  // Mouth path shapes corresponding to lip sync frames
  const getMouthD = () => {
    if (!isSpeaking) {
      return 'M 92 118 Q 100 122 108 118'; // Natural slight smile
    }
    switch (mouthFrame) {
      case 0:
        return 'M 92 118 Q 100 128 108 118 Z'; // Open 'O'
      case 1:
        return 'M 90 118 Q 100 124 110 118 Q 100 121 90 118'; // Slight wide
      case 2:
        return 'M 93 118 Q 100 130 107 118 Z'; // Tall open
      case 3:
      default:
        return 'M 91 118 Q 100 122 109 118'; // Medium
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center p-6 bg-gradient-to-b from-slate-50/80 to-stone-100/60 rounded-2xl border border-slate-200/80 shadow-sm backdrop-blur-sm">
      {/* Top Status Pill */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white/90 rounded-full border border-slate-200/70 shadow-xs backdrop-blur-xs text-xs font-medium text-slate-700">
          <span
            className={`w-2 h-2 rounded-full ${
              isSpeaking
                ? 'bg-blue-500 animate-pulse'
                : isListening
                ? 'bg-emerald-500 animate-ping'
                : 'bg-slate-400'
            }`}
          />
          {isSpeaking ? (
            <span className="flex items-center gap-1 text-blue-600 font-semibold">
              <Volume2 className="w-3.5 h-3.5" /> Speaking...
            </span>
          ) : isListening ? (
            <span className="flex items-center gap-1 text-emerald-600 font-semibold">
              <Mic className="w-3.5 h-3.5" /> Listening...
            </span>
          ) : (
            <span className="text-slate-500">Ready</span>
          )}
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-900/5 rounded-full text-xs text-slate-600 font-mono">
          <UserCheck className="w-3.5 h-3.5 text-blue-500" />
          <span>Lead Recruiter</span>
        </div>
      </div>

      {/* Main Avatar Canvas Area */}
      <div className="relative w-full max-w-[280px] aspect-square my-4 flex items-center justify-center">
        {/* Subtle Ambient Pulse behind head */}
        <motion.div
          className={`absolute inset-4 rounded-full filter blur-2xl opacity-30 ${
            isSpeaking
              ? 'bg-blue-300/60'
              : isListening
              ? 'bg-emerald-200/60'
              : 'bg-slate-200/50'
          }`}
          animate={{
            scale: isSpeaking ? [1, 1.08, 1] : isListening ? [1, 1.05, 1] : 1
          }}
          transition={{ repeat: Infinity, duration: isSpeaking ? 1.2 : 3, ease: 'easeInOut' }}
        />

        {/* Vector SVG Avatar Body & Head */}
        <motion.svg
          viewBox="0 0 200 200"
          className="w-full h-full drop-shadow-md z-1"
          animate={{
            y: isSpeaking ? [0, -2, 1, 0] : isListening ? [0, -1, 0] : [0, -1.5, 0],
            rotate: isSpeaking ? [-0.5, 0.5, -0.5] : isListening ? [0, 1, 0] : 0
          }}
          transition={{
            repeat: Infinity,
            duration: isSpeaking ? 2 : isListening ? 4 : 5,
            ease: 'easeInOut'
          }}
        >
          <defs>
            <linearGradient id="hairGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2A2421" />
              <stop offset="100%" stopColor="#181311" />
            </linearGradient>
            <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F7D0B9" />
              <stop offset="100%" stopColor="#EEBC9F" />
            </linearGradient>
            <linearGradient id="blazerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#253248" />
              <stop offset="100%" stopColor="#182132" />
            </linearGradient>
            <linearGradient id="shirtGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#F1F5F9" />
            </linearGradient>
          </defs>

          {/* Background Hair Volume */}
          <path
            d="M 50 100 Q 40 50 100 35 Q 160 50 150 100 Q 155 140 145 160 Q 135 120 100 120 Q 65 120 55 160 Q 45 140 50 100 Z"
            fill="url(#hairGrad)"
          />

          {/* Shoulders & Torso (Business Casual Navy Blazer + White Crisp Blouse) */}
          {/* Shirt / Blouse Inner Collar */}
          <polygon points="82,150 100,185 118,150 100,165" fill="url(#shirtGrad)" />
          {/* Blazer Left & Right Lapels */}
          <path
            d="M 30 200 L 60 145 Q 85 155 100 185 Q 75 190 30 200 Z"
            fill="url(#blazerGrad)"
          />
          <path
            d="M 170 200 L 140 145 Q 115 155 100 185 Q 125 190 170 200 Z"
            fill="url(#blazerGrad)"
          />
          <path
            d="M 60 145 Q 100 155 140 145 L 155 200 L 45 200 Z"
            fill="#1E293B"
          />

          {/* Neck */}
          <rect x="88" y="125" width="24" height="30" rx="4" fill="#EEBC9F" />

          {/* Face Base Oval */}
          <path
            d="M 65 85 Q 65 130 100 132 Q 135 130 135 85 Q 135 50 100 50 Q 65 50 65 85 Z"
            fill="url(#skinGrad)"
          />

          {/* Front Hair Style / Side Swoop */}
          <path
            d="M 60 70 Q 100 35 140 60 Q 125 50 100 52 Q 75 55 60 70 Z"
            fill="url(#hairGrad)"
          />

          {/* Eyebrows */}
          <path d="M 75 74 Q 85 71 93 75" stroke="#382822" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M 107 75 Q 115 71 125 74" stroke="#382822" strokeWidth="2.5" strokeLinecap="round" fill="none" />

          {/* Eyes (Blink Logic) */}
          {blink ? (
            <>
              <path d="M 77 84 Q 85 88 92 84" stroke="#231916" strokeWidth="2" strokeLinecap="round" fill="none" />
              <path d="M 108 84 Q 115 88 123 84" stroke="#231916" strokeWidth="2" strokeLinecap="round" fill="none" />
            </>
          ) : (
            <>
              {/* Left Eye */}
              <circle cx="85" cy="84" r="5" fill="#FFFFFF" />
              <circle cx="85" cy="84" r="2.8" fill="#1E293B" />
              <circle cx="86" cy="82.8" r="1" fill="#FFFFFF" />
              {/* Right Eye */}
              <circle cx="115" cy="84" r="5" fill="#FFFFFF" />
              <circle cx="115" cy="84" r="2.8" fill="#1E293B" />
              <circle cx="116" cy="82.8" r="1" fill="#FFFFFF" />
            </>
          )}

          {/* Glasses Frame (Modern Sleek Metallic Accent) */}
          <rect x="73" y="76" width="23" height="15" rx="3" fill="none" stroke="#475569" strokeWidth="1.5" />
          <rect x="104" y="76" width="23" height="15" rx="3" fill="none" stroke="#475569" strokeWidth="1.5" />
          <line x1="96" y1="81" x2="104" y2="81" stroke="#475569" strokeWidth="1.5" />

          {/* Nose */}
          <path d="M 100 86 Q 98 98 101 102" stroke="#DDA88C" strokeWidth="2" strokeLinecap="round" fill="none" />

          {/* Soft Blush */}
          <ellipse cx="73" cy="98" rx="6" ry="3.5" fill="#F43F5E" opacity="0.12" />
          <ellipse cx="127" cy="98" rx="6" ry="3.5" fill="#F43F5E" opacity="0.12" />

          {/* Mouth (Lip Syncing) */}
          <path
            d={getMouthD()}
            fill={isSpeaking ? '#BE123C' : 'none'}
            stroke="#9F1239"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Subtle Earring Accessory */}
          <circle cx="64" cy="93" r="2.5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="0.8" />
          <circle cx="136" cy="93" r="2.5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="0.8" />
        </motion.svg>
      </div>

      {/* Interviewer Info Label */}
      <div className="text-center mt-1">
        <h4 className="text-sm font-semibold text-slate-800 flex items-center justify-center gap-1.5">
          {interviewerName}
          <UserCheck className="w-3.5 h-3.5 text-blue-600" />
        </h4>
        <p className="text-xs text-slate-500 font-medium">{interviewerRole}</p>
      </div>
    </div>
  );
};
