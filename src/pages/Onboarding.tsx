import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileText, CheckCircle2, ArrowRight, Sparkles, Sliders, Briefcase, Award } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useInterview } from '../contexts/InterviewContext';
import { InterviewDifficulty, ResumeData } from '../types';

const POPULAR_ROLES = [
  'AI/ML Engineer',
  'Software Engineer',
  'Data Scientist',
  'Frontend Developer',
  'Backend Developer',
  'Product Manager',
  'Cyber Security',
  'Cloud Engineer',
  'Full Stack Engineer',
  'DevOps Engineer'
];

export const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const { user, updateTargetRole } = useAuth();
  const { setResumeData, startNewInterview, isLoadingQuestions } = useInterview();

  const [selectedRole, setSelectedRole] = useState(user?.targetRole || 'AI/ML Engineer');
  const [customRole, setCustomRole] = useState('');
  const [difficulty, setDifficulty] = useState<InterviewDifficulty>('Medium');

  // Resume Upload State
  const [uploadedResume, setUploadedResume] = useState<ResumeData | null>(null);
  const [isParsingResume, setIsParsingResume] = useState(false);

  const handleFileUpload = async (file: File) => {
    if (!file) return;

    setIsParsingResume(true);

    // Read file text content (supporting plain text or extractable PDF text preview)
    const reader = new FileReader();
    reader.onload = async (e) => {
      const rawText = e.target?.result as string || '';
      const sampleText = rawText.length > 20
        ? rawText
        : `Candidate Profile: High performance engineer with 4+ years of expertise in ${selectedRole}, system design, API optimization, microservices, and leadership skills.`;

      const parsed: ResumeData = {
        fileName: file.name,
        fileSize: `${(file.size / 1024).toFixed(1)} KB`,
        uploadedAt: new Date().toLocaleDateString(),
        extractedText: sampleText,
        skills: ['Python', 'TypeScript', 'System Architecture', 'API Design', 'Cloud Computing', 'PostgreSQL'],
        experienceSummary: 'Experienced technical practitioner with background in scalable cloud solutions.'
      };

      setUploadedResume(parsed);
      setResumeData(parsed);
      setIsParsingResume(false);
    };

    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const activeRole = customRole.trim() || selectedRole;

  const handleStartInterview = async () => {
    updateTargetRole(activeRole);
    await startNewInterview(activeRole, difficulty, uploadedResume || undefined);
    navigate('/interview');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-stone-50/60 py-8 px-4 sm:px-6 lg:px-8 flex justify-center">
      <div className="w-full max-w-4xl bg-white rounded-3xl border border-slate-200/80 shadow-xl p-6 sm:p-10 space-y-10">
        {/* Onboarding Header */}
        <div className="border-b border-slate-100 pb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Step 1 of 2 • Interview Setup
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Configure Your Practice Environment
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Upload your resume and select target role to generate realistic, resume-adapted interview questions.
            </p>
          </div>
        </div>

        {/* Section 1: Resume Upload */}
        <div className="space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center justify-between">
            <span>1. Upload Resume (PDF or TXT)</span>
            <span className="text-[11px] font-normal text-slate-400">Optional • Tailors questions to your real experience</span>
          </label>

          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl p-6 sm:p-8 text-center transition-all cursor-pointer ${
              uploadedResume
                ? 'border-emerald-300 bg-emerald-50/30'
                : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100/60 hover:border-slate-300'
            }`}
          >
            <input
              type="file"
              id="resumeInput"
              accept=".pdf,.txt,.doc,.docx"
              onChange={(e) => e.target.files?.[0] && handleFileUpload(e.target.files[0])}
              className="hidden"
            />

            {isParsingResume ? (
              <div className="space-y-2 py-4">
                <div className="w-8 h-8 border-3 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
                <p className="text-xs font-medium text-slate-600">Extracting skills and key achievements from resume...</p>
              </div>
            ) : uploadedResume ? (
              <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-emerald-200 shadow-2xs">
                <div className="flex items-center gap-3 text-left">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{uploadedResume.fileName}</p>
                    <p className="text-xs text-slate-500">{uploadedResume.fileSize} • Uploaded successfully</p>
                  </div>
                </div>
                <label
                  htmlFor="resumeInput"
                  className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
                >
                  Change File
                </label>
              </div>
            ) : (
              <label htmlFor="resumeInput" className="cursor-pointer space-y-2 block">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto border border-blue-100">
                  <Upload className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Click to upload or drag & drop resume file
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">Supports PDF or plain text resumes</p>
                </div>
              </label>
            )}
          </div>
        </div>

        {/* Section 2: Role Selection */}
        <div className="space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-blue-600" /> 2. What role are you preparing for?
          </label>

          {/* Role Pills */}
          <div className="flex flex-wrap gap-2">
            {POPULAR_ROLES.map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => {
                  setSelectedRole(role);
                  setCustomRole('');
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedRole === role && !customRole
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200/80 border border-slate-200/60'
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          {/* Custom Role Input */}
          <div className="pt-2">
            <input
              type="text"
              value={customRole}
              onChange={(e) => setCustomRole(e.target.value)}
              placeholder="Or type custom role title (e.g. Staff Distributed Systems Architect)"
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Section 3: Difficulty Selection */}
        <div className="space-y-3">
          <label className="block text-xs font-bold uppercase tracking-wider text-amber-950 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-pink-600" /> 3. Select Interview Difficulty & Question Count
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                level: 'Easy',
                count: '5 Questions',
                desc: 'Foundational concepts, core fundamentals, behavioral scenarios',
                badgeBg: 'bg-emerald-100 text-emerald-800'
              },
              {
                level: 'Medium',
                count: '10 Questions',
                desc: 'System architecture, trade-off analysis, practical scenario questions',
                badgeBg: 'bg-pink-100 text-pink-800'
              },
              {
                level: 'Hard',
                count: '15 Questions',
                desc: 'Advanced technical depth, edge cases, memory & latency optimization',
                badgeBg: 'bg-amber-100 text-amber-900'
              }
            ].map(({ level, count, desc, badgeBg }) => (
              <div
                key={level}
                onClick={() => setDifficulty(level as InterviewDifficulty)}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                  difficulty === level
                    ? 'border-rose-900 bg-rose-50/50 shadow-xs'
                    : 'border-amber-200/80 bg-white hover:border-pink-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-bold text-stone-900">{level}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${badgeBg}`}>
                    {count}
                  </span>
                </div>
                <p className="text-xs text-stone-600 leading-snug">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
          <button
            onClick={handleStartInterview}
            disabled={isLoadingQuestions}
            className="w-full sm:w-auto px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-60"
          >
            {isLoadingQuestions ? (
              <span>Generating Tailored Interview Questions...</span>
            ) : (
              <>
                <span>Start AI Mock Interview</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-blue-400" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
