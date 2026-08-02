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
    <div className="min-h-[calc(100vh-4rem)] bg-[#fdfaf7] p-4 sm:p-6 lg:p-8 flex justify-center">
      <div className="w-full max-w-4xl bg-white rounded-3xl border border-pink-200/70 shadow-xl p-6 sm:p-10 space-y-8">
        {/* Header */}
        <div className="text-center space-y-2 border-b border-pink-100 pb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-pink-100/80 text-pink-900 text-xs font-semibold rounded-full border border-pink-200">
            <Sparkles className="w-3.5 h-3.5 text-pink-600" /> Evaluation Complete • Detailed Grade Report
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
            {activeSession?.role || 'Mock Interview'} Performance Summary
          </h1>
          <p className="text-xs sm:text-sm text-stone-600">
            Difficulty: {activeSession?.difficulty || 'Medium'} ({activeSession?.questions.length || 5} Questions) • Evaluated by Senior Recruiter
          </p>
        </div>

        {/* Primary Score Banner */}
        <div className="p-6 bg-gradient-to-r from-stone-900 via-rose-950 to-amber-950 text-white rounded-2xl shadow-lg flex flex-wrap items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-pink-200/80">Hiring Recommendation</span>
            <div className="text-2xl sm:text-3xl font-extrabold text-white mt-1 flex items-center gap-3">
              {evalData?.rating || 'Hire'}
              <span className="text-sm font-semibold px-3 py-1 bg-pink-500/20 text-pink-200 border border-pink-400/30 rounded-full">
                {evalData?.overallScore || 82}/100 Overall
              </span>
            </div>
            <p className="text-xs text-pink-100/80 mt-2 max-w-md leading-relaxed">
              {evalData?.summary || 'Completed the session with good articulation. Review below for specific strengths and areas for technical elaboration.'}
            </p>
          </div>

          <div className="flex items-center gap-3 text-center">
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/15 min-w-[80px]">
              <span className="block text-[10px] text-pink-200 font-mono">Technical</span>
              <span className="text-lg font-bold text-white">{evalData?.technicalScore || 80}%</span>
            </div>
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/15 min-w-[80px]">
              <span className="block text-[10px] text-pink-200 font-mono">Communication</span>
              <span className="text-lg font-bold text-white">{evalData?.communicationScore || 84}%</span>
            </div>
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/15 min-w-[80px]">
              <span className="block text-[10px] text-pink-200 font-mono">Confidence</span>
              <span className="text-lg font-bold text-white">{evalData?.confidenceScore || 82}%</span>
            </div>
          </div>
        </div>

        {/* Detailed Strengths & Growth Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Key Strengths */}
          <div className="p-6 bg-emerald-50/50 rounded-2xl border border-emerald-200/80 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-950 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Strengths Observed
            </h3>
            <ul className="space-y-2 text-xs text-emerald-950">
              {(evalData?.strengths || [
                'Clear articulation of primary technical concept',
                'Structured response format',
                'Maintained professional communication style'
              ]).map((s, idx) => (
                <li key={idx} className="flex items-start gap-2 bg-white/80 p-2.5 rounded-xl border border-emerald-100 shadow-2xs">
                  <Star className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actionable Improvement Tips */}
          <div className="p-6 bg-amber-50/60 rounded-2xl border border-amber-200/80 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-950 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-600" /> Actionable Improvements
            </h3>
            <ul className="space-y-2 text-xs text-amber-950">
              {(evalData?.improvements || [
                'Elaborate further on architectural trade-offs and latency impact',
                'Include concrete metrics (QPS, throughput, latency ms) when explaining achievements'
              ]).map((imp, idx) => (
                <li key={idx} className="flex items-start gap-2 bg-white/80 p-2.5 rounded-xl border border-amber-100 shadow-2xs">
                  <span className="text-amber-600 font-bold">•</span>
                  <span>{imp}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Transcript Review */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-stone-800 flex items-center gap-2">
            <FileText className="w-4 h-4 text-pink-600" /> Transcript & Feedback Review
          </h3>

          <div className="space-y-3 max-h-64 overflow-y-auto p-4 bg-amber-50/30 rounded-2xl border border-pink-200/60">
            {activeSession?.messages.map((m) => (
              <div
                key={m.id}
                className={`p-3 rounded-xl text-xs ${
                  m.sender === 'user'
                    ? 'bg-rose-900 text-white ml-6 shadow-2xs'
                    : 'bg-white text-stone-800 border border-pink-200/60 mr-6 shadow-2xs'
                }`}
              >
                <div className="flex items-center justify-between mb-1 opacity-80 font-mono text-[10px]">
                  <span>{m.sender === 'user' ? 'You (Candidate)' : 'Elena (Interviewer)'}</span>
                  <span>{m.timestamp}</span>
                </div>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t border-pink-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-5 py-3 bg-amber-50/80 hover:bg-amber-100/80 text-stone-800 font-semibold text-xs rounded-xl border border-amber-200/80 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4 text-stone-600" /> Dashboard
            </button>

            <button
              onClick={() => setIsShareOpen(true)}
              className="px-5 py-3 bg-gradient-to-r from-pink-600 via-rose-600 to-amber-700 hover:opacity-95 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Share2 className="w-4 h-4" /> Share Score & Badge
            </button>
          </div>

          <button
            onClick={() => navigate('/onboarding')}
            className="px-6 py-3 bg-rose-900 hover:bg-rose-950 text-white font-semibold text-xs rounded-xl shadow-sm hover:shadow transition-all flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Practice Another Role</span>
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
