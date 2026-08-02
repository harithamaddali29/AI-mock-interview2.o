import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, Award, ChevronRight, FileText, CheckCircle2, TrendingUp } from 'lucide-react';
import { InterviewSession } from '../types';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  sessions: InterviewSession[];
}

export const HistoryModal: React.FC<HistoryModalProps> = ({ isOpen, onClose, sessions }) => {
  const [selectedSession, setSelectedSession] = useState<InterviewSession | null>(null);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          className="relative w-full max-w-3xl max-h-[85vh] bg-white rounded-2xl shadow-2xl border border-slate-200/80 overflow-hidden flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <div>
              <h3 className="text-lg font-semibold text-slate-900">Interview History & Analytics</h3>
              <p className="text-xs text-slate-500 font-medium">Review your past performance, AI evaluation notes, and transcripts</p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {selectedSession ? (
              // Detailed Session View
              <div className="space-y-6">
                <button
                  onClick={() => setSelectedSession(null)}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 mb-2"
                >
                  ← Back to all past interviews
                </button>

                <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200/70">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                      {selectedSession.difficulty} Difficulty
                    </span>
                    <h4 className="text-base font-bold text-slate-900 mt-1">{selectedSession.role} Mock Interview</h4>
                    <p className="text-xs text-slate-500 flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {selectedSession.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {Math.floor(selectedSession.durationSeconds / 60)} mins</span>
                    </p>
                  </div>

                  {selectedSession.evaluation && (
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-2xl font-bold text-slate-900">{selectedSession.evaluation.overallScore}<span className="text-xs text-slate-400 font-normal">/100</span></div>
                        <span className="inline-block px-2 py-0.5 text-xs font-semibold rounded bg-emerald-100 text-emerald-800">
                          {selectedSession.evaluation.rating}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {selectedSession.evaluation && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="p-3 bg-slate-50/80 rounded-lg border border-slate-200/60 text-center">
                      <span className="text-xs text-slate-500 font-medium">Technical Score</span>
                      <div className="text-lg font-bold text-slate-800">{selectedSession.evaluation.technicalScore}%</div>
                    </div>
                    <div className="p-3 bg-slate-50/80 rounded-lg border border-slate-200/60 text-center">
                      <span className="text-xs text-slate-500 font-medium">Communication</span>
                      <div className="text-lg font-bold text-slate-800">{selectedSession.evaluation.communicationScore}%</div>
                    </div>
                    <div className="p-3 bg-slate-50/80 rounded-lg border border-slate-200/60 text-center">
                      <span className="text-xs text-slate-500 font-medium">Confidence</span>
                      <div className="text-lg font-bold text-slate-800">{selectedSession.evaluation.confidenceScore}%</div>
                    </div>
                  </div>
                )}

                {selectedSession.evaluation?.summary && (
                  <div className="p-4 bg-blue-50/40 rounded-xl border border-blue-100 text-sm text-slate-700">
                    <h5 className="font-semibold text-blue-900 mb-1 flex items-center gap-1.5 text-xs uppercase tracking-wide">
                      <Award className="w-4 h-4 text-blue-600" /> Executive Summary
                    </h5>
                    <p>{selectedSession.evaluation.summary}</p>
                  </div>
                )}

                {/* Key Strengths & Growth Areas */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedSession.evaluation?.strengths && (
                    <div className="p-4 bg-emerald-50/40 rounded-xl border border-emerald-100/80">
                      <h5 className="text-xs font-bold text-emerald-900 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Key Strengths
                      </h5>
                      <ul className="space-y-1.5 text-xs text-emerald-950">
                        {selectedSession.evaluation.strengths.map((s, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-emerald-500 font-bold">•</span>
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedSession.evaluation?.improvements && (
                    <div className="p-4 bg-amber-50/40 rounded-xl border border-amber-100/80">
                      <h5 className="text-xs font-bold text-amber-900 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                        <TrendingUp className="w-4 h-4 text-amber-600" /> Actionable Growth
                      </h5>
                      <ul className="space-y-1.5 text-xs text-amber-950">
                        {selectedSession.evaluation.improvements.map((imp, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-amber-500 font-bold">•</span>
                            <span>{imp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Transcript */}
                <div>
                  <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Conversation Transcript</h5>
                  <div className="space-y-3 max-h-60 overflow-y-auto p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                    {selectedSession.messages.map((m) => (
                      <div
                        key={m.id}
                        className={`p-3 rounded-lg text-xs ${
                          m.sender === 'user'
                            ? 'bg-blue-600 text-white ml-8'
                            : 'bg-white text-slate-800 border border-slate-200/80 mr-8 shadow-2xs'
                        }`}
                      >
                        <span className="font-semibold block mb-1 opacity-80 text-[10px]">
                          {m.sender === 'user' ? 'Candidate' : 'AI Recruiter (Elena)'} • {m.timestamp}
                        </span>
                        <p className="leading-relaxed">{m.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              // List View of Past Interviews
              <div className="space-y-3">
                {sessions.length === 0 ? (
                  <div className="text-center py-12 text-slate-400">
                    <FileText className="w-10 h-10 mx-auto mb-2 opacity-50" />
                    <p className="text-sm font-medium">No past interview records found.</p>
                    <p className="text-xs mt-1">Complete your first mock interview to see stats here.</p>
                  </div>
                ) : (
                  sessions.map((s) => (
                    <div
                      key={s.id}
                      onClick={() => setSelectedSession(s)}
                      className="group p-4 bg-white hover:bg-slate-50/80 rounded-xl border border-slate-200/70 hover:border-blue-300 transition-all cursor-pointer flex items-center justify-between shadow-2xs"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                          {s.evaluation?.overallScore || '—'}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                            {s.role} Mock Interview
                          </h4>
                          <p className="text-xs text-slate-500 flex items-center gap-3 mt-0.5">
                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {s.date}</span>
                            <span className="px-1.5 py-0.2 rounded bg-slate-100 text-slate-600 font-medium text-[11px]">
                              {s.difficulty}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        {s.evaluation?.rating && (
                          <span className="hidden sm:inline-block px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                            {s.evaluation.rating}
                          </span>
                        )}
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
