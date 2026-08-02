import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mic,
  MicOff,
  Send,
  Clock,
  Sparkles,
  Volume2,
  VolumeX,
  CheckCircle,
  HelpCircle,
  Square,
  MessageSquare,
  ChevronRight,
  ShieldAlert
} from 'lucide-react';
import { useInterview } from '../contexts/InterviewContext';
import { InterviewerAvatar } from '../components/InterviewerAvatar';
import { WaveformVisualizer } from '../components/WaveformVisualizer';
import { speechManager } from '../utils/speech';

export const InterviewScreen: React.FC = () => {
  const navigate = useNavigate();
  const {
    activeSession,
    submitAnswer,
    finishInterview,
    isInterviewerSpeaking,
    isUserRecording,
    setIsUserRecording,
    currentSubtitles
  } = useInterview();

  // Text answer input state
  const [inputText, setInputText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [audioMuted, setAudioMuted] = useState(false);
  const [interimSpeechText, setInterimSpeechText] = useState('');

  // Ticking interview timer
  const [timerSeconds, setTimerSeconds] = useState(0);

  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto scroll chat to bottom on new messages
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [activeSession?.messages, currentSubtitles]);

  // Live Timer Effect
  useEffect(() => {
    const interval = setInterval(() => {
      setTimerSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Format seconds into MM:SS
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remSecs.toString().padStart(2, '0')}`;
  };

  // Handle Speech Recognition toggle
  const toggleRecording = () => {
    if (isUserRecording) {
      speechManager.stopListening();
      setIsUserRecording(false);
      if (interimSpeechText.trim()) {
        setInputText(interimSpeechText.trim());
      }
    } else {
      setIsUserRecording(true);
      setInterimSpeechText('');
      speechManager.startListening(
        (transcript) => {
          setInterimSpeechText(transcript);
          setInputText(transcript);
        },
        (err) => {
          console.warn('Speech error:', err);
          setIsUserRecording(false);
        },
        () => {
          setIsUserRecording(false);
        }
      );
    }
  };

  const handleSendTextAnswer = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const messageToSend = inputText.trim();
    if (!messageToSend || isSubmitting) return;

    if (isUserRecording) {
      speechManager.stopListening();
      setIsUserRecording(false);
    }

    setInputText('');
    setInterimSpeechText('');
    setIsSubmitting(true);

    await submitAnswer(messageToSend, isUserRecording);
    setIsSubmitting(false);
  };

  const handleFinishInterview = async () => {
    setIsSubmitting(true);
    await finishInterview();
    setIsSubmitting(false);
    navigate('/feedback');
  };

  if (!activeSession) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center p-6 bg-stone-50/60 text-center">
        <ShieldAlert className="w-12 h-12 text-slate-400 mb-3" />
        <h2 className="text-xl font-bold text-slate-800">No Active Interview Session</h2>
        <p className="text-sm text-slate-500 mt-1 max-w-md">
          Please configure your role and target difficulty to initiate a practice session.
        </p>
        <button
          onClick={() => navigate('/onboarding')}
          className="mt-6 px-6 py-2.5 bg-slate-900 text-white text-xs font-semibold rounded-xl"
        >
          Go to Setup
        </button>
      </div>
    );
  }

  const currentQIndex = Math.min(activeSession.questionsAskedCount - 1, activeSession.questions.length - 1);
  const currentQuestion = activeSession.questions[currentQIndex] || activeSession.questions[0];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-stone-50/60 p-4 sm:p-6 lg:p-8 flex flex-col justify-between">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-start">
        {/* LEFT SIDE: AI Interviewer Avatar & Controls (4 Cols on LG) */}
        <div className="lg:col-span-4 space-y-4">
          <InterviewerAvatar
            isSpeaking={isInterviewerSpeaking && !audioMuted}
            isListening={isUserRecording}
            interviewerName="Elena Vance"
            interviewerRole="Senior Talent Acquisition Lead"
          />

          {/* Quick Audio Controls & Audio Spectrum */}
          <div className="p-4 bg-white rounded-2xl border border-slate-200/80 shadow-2xs space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                Interviewer Audio Channel
              </span>
              <button
                onClick={() => {
                  setAudioMuted(!audioMuted);
                  if (!audioMuted) speechManager.stopSpeaking();
                }}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-md transition-colors"
                title={audioMuted ? 'Unmute Audio' : 'Mute Audio'}
              >
                {audioMuted ? <VolumeX className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4 text-slate-600" />}
              </button>
            </div>

            {/* Waveform Output */}
            <div className="bg-slate-50 p-2 rounded-xl border border-slate-200/60 flex items-center justify-center">
              <WaveformVisualizer
                isActive={(isInterviewerSpeaking && !audioMuted) || isUserRecording}
                barCount={20}
                color={isUserRecording ? 'bg-emerald-500' : 'bg-blue-600'}
                size="sm"
              />
            </div>
          </div>
        </div>

        {/* CENTER: Current Question, Subtitles & Progress (5 Cols on LG) */}
        <div className="lg:col-span-5 space-y-4 flex flex-col justify-between h-full">
          {/* Top Question Header Box */}
          <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-slate-900 text-white text-[11px] font-bold rounded-md uppercase tracking-wider">
                  Question {currentQIndex + 1} of {activeSession.questions.length}
                </span>
                <span className="px-2.5 py-1 bg-blue-50 text-blue-700 text-[11px] font-semibold rounded-md border border-blue-200/60">
                  {currentQuestion?.category || 'Technical'}
                </span>
              </div>

              {/* Timer Pill */}
              <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-100/80 text-slate-700 font-mono text-xs font-semibold rounded-full border border-slate-200/60">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                <span>{formatTime(timerSeconds)}</span>
              </div>
            </div>

            {/* Question Text */}
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                "{currentQuestion?.text}"
              </h3>
              <p className="text-xs text-slate-500 mt-2 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-blue-500" />
                <span>Tips: Frame your answer using STAR (Situation, Task, Action, Result).</span>
              </p>
            </div>
          </div>

          {/* Real-time Speech Subtitles Box */}
          <div className="p-5 bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl border border-slate-700 shadow-md flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
                Live Subtitles
              </span>
              <span>Elena (AI Recruiter)</span>
            </div>

            <p className="text-sm text-slate-100 font-medium italic leading-relaxed my-2 min-h-[60px]">
              {currentSubtitles ? `"${currentSubtitles}"` : "Listening to candidate..."}
            </p>

            <div className="pt-2 border-t border-slate-700/60 flex items-center justify-between text-[11px] text-slate-400">
              <span>Difficulty: {activeSession.difficulty}</span>
              <span>Target Role: {activeSession.role}</span>
            </div>
          </div>

          {/* End Interview Action Button */}
          <button
            onClick={handleFinishInterview}
            disabled={isSubmitting}
            className="w-full py-3 bg-red-50 hover:bg-red-100 text-red-700 font-semibold text-xs rounded-xl border border-red-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Square className="w-3.5 h-3.5 fill-red-600" />
            <span>Wrap Up & Evaluate Interview</span>
          </button>
        </div>

        {/* RIGHT SIDE: Conversation History & Real-time Answer Input (3 Cols on LG) */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 shadow-xs flex flex-col h-[580px]">
          {/* Panel Header */}
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 rounded-t-2xl">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-blue-600" /> Live Conversation
            </h4>
            <span className="text-[10px] bg-slate-200 text-slate-700 font-bold px-2 py-0.5 rounded-full">
              {activeSession.messages.length} messages
            </span>
          </div>

          {/* Scrollable Message History */}
          <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {activeSession.messages.map((m) => (
              <div
                key={m.id}
                className={`p-3 rounded-xl text-xs leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-blue-600 text-white ml-4 shadow-xs'
                    : 'bg-slate-100/90 text-slate-800 border border-slate-200/70 mr-4'
                }`}
              >
                <div className="flex items-center justify-between mb-1 opacity-75 font-mono text-[10px]">
                  <span>{m.sender === 'user' ? 'You' : 'Elena'}</span>
                  <span>{m.timestamp}</span>
                </div>
                <p>{m.text}</p>

                {m.feedbackSnippet && (
                  <div className="mt-2 pt-2 border-t border-slate-200 text-[10px] text-blue-700 font-medium italic">
                    💡 {m.feedbackSnippet}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* User Response Input Controls */}
          <div className="p-3 border-t border-slate-100 bg-slate-50/50 rounded-b-2xl space-y-2">
            {/* Interim voice recognition text indicator */}
            {isUserRecording && interimSpeechText && (
              <p className="text-[11px] text-emerald-600 font-medium italic px-1 truncate">
                Transcribing: "{interimSpeechText}"
              </p>
            )}

            <form onSubmit={handleSendTextAnswer} className="flex items-center gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={isUserRecording ? 'Listening to your voice...' : 'Type or record your answer...'}
                disabled={isSubmitting}
                className="flex-1 px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              />

              {/* Voice Microphone Record Button */}
              <button
                type="button"
                onClick={toggleRecording}
                className={`p-2 rounded-lg border transition-all cursor-pointer ${
                  isUserRecording
                    ? 'bg-red-500 text-white border-red-600 animate-pulse'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border-slate-200'
                }`}
                title={isUserRecording ? 'Stop Recording' : 'Record Voice Answer'}
              >
                {isUserRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!inputText.trim() || isSubmitting}
                className="p-2 bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white rounded-lg transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
