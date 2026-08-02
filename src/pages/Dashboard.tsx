import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import {
  Award,
  TrendingUp,
  Clock,
  Calendar,
  PlusCircle,
  BarChart3,
  CheckCircle2,
  Github,
  Linkedin,
  Instagram,
  ChevronRight,
  Sparkles,
  Zap
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useInterview } from '../contexts/InterviewContext';
import { BadgeList } from '../components/BadgeList';
import { HistoryModal } from '../components/HistoryModal';
import { ProfileModal } from '../components/ProfileModal';
import { ShareScoreModal } from '../components/ShareScoreModal';
import { Camera, Share2, User } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { metrics, history, badges } = useInterview();

  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  // Prepare chart data from history
  const chartData = React.useMemo(() => {
    return history
      .slice()
      .reverse()
      .map((item, index) => ({
        index: `#${index + 1}`,
        date: item.date,
        Score: item.evaluation?.overallScore || 80,
        Technical: item.evaluation?.technicalScore || 80,
        Communication: item.evaluation?.communicationScore || 80,
        Confidence: item.evaluation?.confidenceScore || 80
      }));
  }, [history]);

  const latestSession = history[0];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-stone-50/60 p-4 sm:p-6 lg:p-8 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* TOP ROW: User Profile Header (Top Left) & History Launcher (Top Right) */}
        <div className="flex flex-wrap items-center justify-between gap-6 p-6 sm:p-8 bg-white rounded-3xl border border-slate-200/80 shadow-xs">
          {/* TOP LEFT: User Profile */}
          <div className="flex items-center gap-5">
            <div className="relative group cursor-pointer" onClick={() => setIsProfileOpen(true)}>
              <img
                src={user?.avatarUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'}
                alt={user?.fullName}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-slate-200 shadow-sm transition-transform group-hover:scale-105"
              />
              <div className="absolute -bottom-1 -right-1 p-1.5 bg-pink-600 text-white rounded-lg shadow-md hover:bg-pink-700 transition-colors">
                <Camera className="w-3.5 h-3.5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{user?.fullName || 'Haritha Maddali'}</h1>
                <button
                  onClick={() => setIsProfileOpen(true)}
                  className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                  title="Edit Display Name & Profile Picture"
                >
                  <User className="w-3.5 h-3.5 text-pink-600" /> Edit Name
                </button>
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-500">
                Target Role: <span className="text-slate-800 font-semibold">{user?.targetRole}</span>
              </p>

              {/* Achievement Badges */}
              <div className="pt-2">
                <BadgeList badges={badges} />
              </div>
            </div>
          </div>

          {/* TOP RIGHT: Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setIsShareOpen(true)}
              className="px-4 py-2.5 bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 hover:opacity-95 text-white text-xs font-bold rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>Share Score & Challenge Friends 🚀</span>
            </button>

            <button
              onClick={() => setIsHistoryOpen(true)}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-semibold rounded-xl border border-slate-200/80 transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Clock className="w-4 h-4 text-slate-500" />
              <span>Full Interview History</span>
            </button>

            <button
              onClick={() => navigate('/onboarding')}
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-sm hover:shadow transition-all flex items-center gap-2 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4 text-blue-400" />
              <span>Start New Interview</span>
            </button>
          </div>
        </div>

        {/* METRICS CARDS: Overall Rating, Technical, Communication, Confidence */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Card 1: Overall Rating */}
          <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>Overall Rating</span>
              <Award className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-bold text-slate-900">
              {latestSession?.evaluation?.rating || 'Strong Hire'}
            </div>
            <p className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +4.2% vs previous week
            </p>
          </div>

          {/* Card 2: Interview Score */}
          <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>Interview Score</span>
              <Zap className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-2xl font-bold text-slate-900">
              {metrics.averageScore}<span className="text-xs text-slate-400 font-normal">/100</span>
            </div>
            <p className="text-[11px] text-slate-500">Based on {metrics.totalInterviews} sessions</p>
          </div>

          {/* Card 3: Technical Score */}
          <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>Technical Score</span>
              <BarChart3 className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="text-2xl font-bold text-slate-900">
              {metrics.technicalScore}%
            </div>
            <p className="text-[11px] text-slate-500">Architecture & coding depth</p>
          </div>

          {/* Card 4: Communication Score */}
          <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>Communication</span>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-2xl font-bold text-slate-900">
              {metrics.communicationScore}%
            </div>
            <p className="text-[11px] text-slate-500">STAR structure & clarity</p>
          </div>

          {/* Card 5: Confidence Score */}
          <div className="p-5 bg-white rounded-2xl border border-slate-200/80 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>Confidence Score</span>
              <CheckCircle2 className="w-4 h-4 text-teal-600" />
            </div>
            <div className="text-2xl font-bold text-slate-900">
              {metrics.confidenceScore}%
            </div>
            <p className="text-[11px] text-slate-500">Pacing & vocal presence</p>
          </div>
        </div>

        {/* PROGRESS GRAPH & PERFORMANCE TREND */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Recharts Area Chart */}
          <div className="lg:col-span-8 p-6 bg-white rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">Performance Trend</h3>
                <p className="text-xs text-slate-500">Overall, Technical, and Communication score progression over time</p>
              </div>
              <div className="flex items-center gap-3 text-xs font-medium">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-600" /> Overall</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-indigo-400" /> Technical</span>
              </div>
            </div>

            <div className="h-64 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorOverall" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="colorTech" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366F1" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#6366F1" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="index" stroke="#94A3B8" fontSize={12} tickLine={false} />
                  <YAxis domain={[60, 100]} stroke="#94A3B8" fontSize={12} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#FFF', fontSize: '12px' }}
                  />
                  <Area type="monotone" dataKey="Score" stroke="#2563EB" strokeWidth={2.5} fillOpacity={1} fill="url(#colorOverall)" />
                  <Area type="monotone" dataKey="Technical" stroke="#6366F1" strokeWidth={2} fillOpacity={1} fill="url(#colorTech)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Stats Summary / Latest Feedback */}
          <div className="lg:col-span-4 p-6 bg-white rounded-3xl border border-slate-200/80 shadow-xs space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="text-base font-bold text-slate-900">Latest AI Feedback</h3>
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  {latestSession?.evaluation?.rating || 'Strong Hire'}
                </span>
              </div>

              {latestSession?.evaluation?.summary ? (
                <div className="mt-4 space-y-3">
                  <p className="text-xs text-slate-600 leading-relaxed bg-stone-50 p-3.5 rounded-xl border border-slate-200/70">
                    "{latestSession.evaluation.summary}"
                  </p>

                  <div className="space-y-1.5 pt-2">
                    <p className="text-xs font-bold text-slate-800 uppercase tracking-wider">Top Highlight:</p>
                    <p className="text-xs text-slate-600 flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{latestSession.evaluation.strengths[0]}</span>
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-500 mt-4">Complete your first session to receive custom AI evaluations here.</p>
              )}
            </div>

            <button
              onClick={() => setIsHistoryOpen(true)}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1 mt-4"
            >
              <span>View Full Feedback Detail</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* RECENT INTERVIEWS LIST */}
        <div className="p-6 sm:p-8 bg-white rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Recent Interview Sessions</h3>
              <p className="text-xs text-slate-500">Track scores, dates, and ratings from past mock interviews</p>
            </div>
            <button
              onClick={() => setIsHistoryOpen(true)}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
            >
              View All ({history.length}) →
            </button>
          </div>

          <div className="space-y-3">
            {history.slice(0, 3).map((session) => (
              <div
                key={session.id}
                className="p-4 bg-stone-50/50 hover:bg-stone-100/60 rounded-2xl border border-slate-200/70 flex flex-wrap items-center justify-between gap-4 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200/80 flex items-center justify-center text-slate-900 font-extrabold text-base shadow-2xs">
                    {session.evaluation?.overallScore || '—'}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{session.role} Mock Interview</h4>
                    <p className="text-xs text-slate-500 flex items-center gap-3 mt-0.5">
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {session.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {Math.floor(session.durationSeconds / 60)} mins</span>
                      <span className="px-2 py-0.2 bg-slate-200 text-slate-700 font-semibold rounded text-[10px]">
                        {session.difficulty}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold rounded-full">
                    {session.evaluation?.rating || 'Strong Hire'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM RIGHT: Easily Editable Social Links */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200/60 text-xs text-slate-500">
          <p>© 2026 Haritha Maddali • Interview Studio. All rights reserved.</p>

          <div className="flex items-center gap-4">
            <span className="font-semibold text-slate-700">Connect with Creator:</span>
            <a
              href="https://share.google/Xsr4OcofGveNc93IH"
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-white hover:bg-slate-100 rounded-lg border border-slate-200 text-slate-700 hover:text-slate-900 transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/haritha-maddali-120272306?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-white hover:bg-slate-100 rounded-lg border border-slate-200 text-slate-700 hover:text-blue-600 transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="https://www.instagram.com/heraabluess_?igsh=MXNjdGZ6ZWh1bGU0eA=="
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-white hover:bg-slate-100 rounded-lg border border-slate-200 text-slate-700 hover:text-pink-600 transition-colors"
              title="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        sessions={history}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />

      <ShareScoreModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        session={latestSession || null}
        user={user}
      />
    </div>
  );
};
