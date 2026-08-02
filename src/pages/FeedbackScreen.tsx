import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Award,
  CheckCircle2,
  TrendingUp,
  RotateCcw,
  LayoutDashboard,
  Sparkles,
  FileText,
  Star,
  Share2
} from 'lucide-react';
import { useInterview } from '../contexts/InterviewContext';
import { useAuth } from '../contexts/AuthContext';
import { ShareScoreModal } from '../components/ShareScoreModal';

export const FeedbackScreen: React.FC = () => {
  const navigate = useNavigate();
  const { activeSession } = useInterview();
  const { user } = useAuth();
  const [isShareOpen, setIsShareOpen] = useState(false);

  const evalData = activeSession?.evaluation;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-stone-50/60 p-4 sm:p-6 lg:p-8 flex justify-center">
      <div className="w-full max-w-4xl bg-white rounded-3xl border border-slate-200/80 shadow-xl p-6 sm:p-10 space-y-8">
        {/* Header */}
        <div className="text-center space-y-2 border-b border-slate-100 pb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-semibold rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Interview Complete • AI Evaluation Report
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {activeSession?.role || 'Mock Interview'} Assessment
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Difficulty: {activeSession?.difficulty || 'Medium'} • Evaluated by AI Talent Acquisition Lead
          </p>
        </div>

        {/* Primary Score Banner */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-950 text-white rounded-2xl shadow-lg flex flex-wrap items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-blue-300">Overall Hiring Decision</span>
            <div className="text-3xl font-extrabold text-white mt-1 flex items-center gap-3">
              {evalData?.rating || 'Strong Hire'}
              <span className="text-sm font-semibold px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 rounded-full">
                {evalData?.overallScore || 90}/100
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-2 max-w-md">
              {evalData?.summary || 'Demonstrated solid technical depth and articulate communication across all scenarios.'}
            </p>
          </div>

          <div className="flex items-center gap-3 text-center">
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/15">
              <span className="block text-[10px] text-slate-300 font-mono">Technical</span>
              <span className="text-lg font-bold text-white">{evalData?.technicalScore || 88}%</span>
            </div>
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/15">
              <span className="block text-[10px] text-slate-300 font-mono">Communication</span>
              <span className="text-lg font-bold text-white">{evalData?.communicationScore || 92}%</span>
            </div>
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/15">
              <span className="block text-[10px] text-slate-300 font-mono">Confidence</span>
              <span className="text-lg font-bold text-white">{evalData?.confidenceScore || 89}%</span>
            </div>
          </div>
        </div>

        {/* Detailed Strengths & Growth Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Key Strengths */}
          <div className="p-6 bg-emerald-50/40 rounded-2xl border border-emerald-200/80 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Core Strengths Observed
            </h3>
            <ul className="space-y-2 text-xs text-emerald-950">
              {(evalData?.strengths || [
                'Clear articulation of architectural trade-offs',
                'Structured STAR framework delivery',
                'Good confidence during probing questions'
              ]).map((s, idx) => (
                <li key={idx} className="flex items-start gap-2 bg-white/60 p-2.5 rounded-xl border border-emerald-100">
                  <Star className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actionable Improvement Tips */}
          <div className="p-6 bg-amber-50/40 rounded-2xl border border-amber-200/80 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-600" /> Growth & Refinement Tips
            </h3>
            <ul className="space-y-2 text-xs text-amber-950">
              {(evalData?.improvements || [
                'Quantify key business metrics (latency, QPS, ROI) when detailing achievements',
                'Deepen explanations on fallback mechanisms during edge case failures'
              ]).map((imp, idx) => (
                <li key={idx} className="flex items-start gap-2 bg-white/60 p-2.5 rounded-xl border border-amber-100">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>{imp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Transcript Review Accordion */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-600" /> Session Transcript Summary
          </h3>

          <div className="space-y-3 max-h-60 overflow-y-auto p-4 bg-slate-50 rounded-2xl border border-slate-200">
            {activeSession?.messages.map((m) => (
              <div
                key={m.id}
                className={`p-3 rounded-xl text-xs ${
                  m.sender === 'user'
                    ? 'bg-blue-600 text-white ml-6'
                    : 'bg-white text-slate-800 border border-slate-200 mr-6 shadow-2xs'
                }`}
              >
                <div className="flex items-center justify-between mb-1 opacity-75 font-mono text-[10px]">
                  <span>{m.sender === 'user' ? 'You (Candidate)' : 'Elena (AI Recruiter)'}</span>
                  <span>{m.timestamp}</span>
                </div>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-5 py-3 bg-slate-100 hover:bg-slate-200/80 text-slate-800 font-semibold text-xs rounded-xl transition-colors flex items-center gap-2 cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4" /> Go to Dashboard
            </button>

            <button
              onClick={() => setIsShareOpen(true)}
              className="px-5 py-3 bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 hover:opacity-95 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Share2 className="w-4 h-4" /> Share Score & Challenge Friends 🚀
            </button>
          </div>

          <button
            onClick={() => navigate('/onboarding')}
            className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-sm hover:shadow transition-all flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-blue-400" /> Start Another Session
          </button>
        </div>
      </div>

      <ShareScoreModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        session={activeSession}
        user={user}
      />
    </div>
  );
};
