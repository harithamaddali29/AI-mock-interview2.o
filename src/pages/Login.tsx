import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [fullName, setFullName] = useState('Haritha Maddali');
  const [email, setEmail] = useState('saiharitha29maddali@gmail.com');
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      login(fullName, email, rememberMe);
      setIsSubmitting(false);
      navigate('/onboarding');
    }, 400);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-stone-50/60 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-5xl bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[580px]">
        {/* Left Side: Form Controls */}
        <div className="md:col-span-7 p-8 sm:p-12 flex flex-col justify-between">
          <div>
            {/* Header Brand Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100/80 border border-slate-200/60 text-xs font-semibold text-slate-700 mb-8">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
              <span>Interactive Interview Studio</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Master Your Tech Interview
            </h1>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-md">
              Practice real-time adaptive voice interviews with an AI recruiter. Receive instantaneous scoring, STAR method breakdown, and technical performance analytics.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label htmlFor="fullName" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Haritha Maddali"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                  Work or Personal Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500/20"
                  />
                  <span>Remember me on this browser</span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-6 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm rounded-xl shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Setting up session...</span>
                ) : (
                  <>
                    <span>Continue to Onboarding</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-blue-400" />
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-600" /> Privacy Protected</span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-blue-600" /> No Credit Card Required</span>
          </div>
        </div>

        {/* Right Side: Soft Graphic / Illustration */}
        <div className="md:col-span-5 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-8 sm:p-12 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Subtle Ambient Graphic Orbs */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-emerald-500/10 rounded-full blur-2xl" />

          <div className="relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6 text-blue-300" />
            </div>
            <h3 className="text-xl font-bold tracking-tight">Handcrafted Practice Engine</h3>
            <p className="mt-2 text-xs text-slate-300 leading-relaxed">
              Designed with Apple & Linear minimal aesthetics. Experience natural voice conversations, real-time speech conversion, and resume-aware question generation.
            </p>
          </div>

          {/* Minimalist Graphic Card Mockup */}
          <div className="relative z-10 my-8 p-5 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 shadow-lg space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-blue-500/30 border border-blue-400/40 flex items-center justify-center text-xs font-bold text-blue-200">
                EV
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Elena Vance</p>
                <p className="text-[10px] text-slate-300">Technical Recruiter</p>
              </div>
            </div>
            <p className="text-xs text-slate-200 italic leading-relaxed bg-white/5 p-3 rounded-xl border border-white/10">
              "Tell me about a time you optimized an architectural bottleneck under tight deadline constraints..."
            </p>
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
              <span>● Live Speech Active</span>
              <span className="text-emerald-400 font-semibold">98% Clarity</span>
            </div>
          </div>

          <div className="relative z-10 text-[11px] text-slate-400 flex items-center justify-between border-t border-white/10 pt-4">
            <span>Built for Engineers & Leaders</span>
            <span>v2.4 Production</span>
          </div>
        </div>
      </div>
    </div>
  );
};
