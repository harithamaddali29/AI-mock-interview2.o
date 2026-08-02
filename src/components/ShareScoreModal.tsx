import React, { useState } from 'react';
import {
  X,
  Share2,
  Copy,
  Check,
  Linkedin,
  Sparkles,
  Award,
  Send,
  MessageCircle,
  Twitter,
  UserPlus
} from 'lucide-react';
import { InterviewSession, UserProfile } from '../types';

interface ShareScoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  session?: InterviewSession | null;
  user?: UserProfile | null;
}

export const ShareScoreModal: React.FC<ShareScoreModalProps> = ({
  isOpen,
  onClose,
  session,
  user
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedText, setCopiedText] = useState(false);

  if (!isOpen) return null;

  const candidateName = user?.fullName || 'Haritha Maddali';
  const role = session?.role || user?.targetRole || 'AI/ML Engineer';
  const score = session?.evaluation?.overallScore || 90;
  const rating = session?.evaluation?.rating || 'Strong Hire';
  const techScore = session?.evaluation?.technicalScore || 88;
  const commScore = session?.evaluation?.communicationScore || 92;

  // Invite URL
  const appUrl = window.location.origin;
  const shareLink = `${appUrl}/?ref=${encodeURIComponent(candidateName.toLowerCase().replace(/\s+/g, '_'))}`;

  const shareText = `🚀 I just scored ${score}/100 (${rating}) in my ${role} Mock Interview!\n\nCan you beat my score? Take your mock interview practice and join the challenge now: ${shareLink}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${candidateName}'s Interview Score`,
          text: shareText,
          url: shareLink
        });
      } catch (err) {
        console.log('User cancelled share', err);
      }
    } else {
      handleCopyLink();
    }
  };

  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareLink)}&text=${encodeURIComponent(shareText)}`;
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-pink-400 animate-pulse" />
            <h2 className="text-base font-bold">Share Interview Score & Challenge Friends</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[82vh] overflow-y-auto">
          {/* THE SHAREABLE VISUAL CARD */}
          <div className="relative p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 rounded-2xl text-white shadow-xl border border-white/10 overflow-hidden group">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-pink-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative space-y-4">
              {/* Card Top Pill */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-pink-300">
                  <Award className="w-3.5 h-3.5 text-pink-400" />
                  <span>INTERVIEW PRACTICE • VERIFIED SCORE</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-400/30">
                  {rating}
                </span>
              </div>

              {/* Candidate Info & Score Display */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={user?.avatarUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'}
                    alt={candidateName}
                    className="w-12 h-12 rounded-xl object-cover ring-2 ring-pink-400/50 shadow-md"
                  />
                  <div>
                    <h3 className="text-base font-bold text-white leading-snug">{candidateName}</h3>
                    <p className="text-xs text-slate-300 font-medium">{role}</p>
                  </div>
                </div>

                {/* Score Number Badge */}
                <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-center shadow-inner">
                  <span className="block text-[10px] text-pink-300 font-mono uppercase">Score</span>
                  <span className="text-2xl font-black text-white leading-none">{score}</span>
                  <span className="text-[10px] text-slate-300">/100</span>
                </div>
              </div>

              {/* Mini Breakdown Pills */}
              <div className="grid grid-cols-2 gap-2 pt-1 text-center text-xs font-semibold">
                <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-slate-400 block font-mono">Technical</span>
                  <span className="text-emerald-300 font-bold">{techScore}%</span>
                </div>
                <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-slate-400 block font-mono">Communication</span>
                  <span className="text-blue-300 font-bold">{commScore}%</span>
                </div>
              </div>

              {/* Friendly Callout */}
              <div className="pt-2 text-center">
                <p className="text-xs text-slate-200 italic font-medium bg-black/20 p-2.5 rounded-xl border border-white/5">
                  "I just aced my AI Mock Interview! Think you can beat my score? Join me and give it a try! 🎯"
                </p>
              </div>
            </div>
          </div>

          {/* Direct Social Share Buttons */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <UserPlus className="w-3.5 h-3.5 text-pink-600" /> Share & Invite Friends
            </label>

            <div className="grid grid-cols-3 gap-2.5">
              <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center gap-1.5 shadow-xs hover:scale-102"
              >
                <Linkedin className="w-5 h-5" />
                <span>LinkedIn</span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center gap-1.5 shadow-xs hover:scale-102"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>

              <a
                href={twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-900 hover:bg-black text-white rounded-xl text-xs font-bold transition-all flex flex-col items-center justify-center gap-1.5 shadow-xs hover:scale-102"
              >
                <Twitter className="w-5 h-5" />
                <span>Twitter / X</span>
              </a>
            </div>
          </div>

          {/* Copy Link Section */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <label className="block text-xs font-semibold text-slate-700">
              Your Personal Invite Link
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                value={shareLink}
                className="flex-1 px-3 py-2 bg-slate-100 text-slate-700 text-xs rounded-xl font-mono border border-slate-200 select-all"
              />
              <button
                type="button"
                onClick={handleCopyLink}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  copiedLink
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                {copiedLink ? (
                  <>
                    <Check className="w-4 h-4" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" /> Copy Link
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Copy Text Challenge */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleCopyText}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl border border-slate-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {copiedText ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" /> Challenge Text Copied to Clipboard!
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 text-blue-600" /> Copy Full Challenge Message
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
