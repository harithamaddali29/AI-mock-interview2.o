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

  const handleNextQuestionDirectly = () => {
    if (currentQIndex + 1 < activeSession.questions.length) {
      const nextCount = activeSession.questionsAskedCount + 1;
      const nextQ = activeSession.questions[nextCount - 1];
      const nextAiText = `Moving to Question ${nextCount} of ${activeSession.questions.length}: ${nextQ.text}`;
      
      submitAnswer(`[Skipped/Moved to next question]`, false);
    } else {
      handleFinishInterview();
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#fdfaf7] p-4 sm:p-6 lg:p-8 flex flex-col justify-between">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 items-start">
        {/* LEFT SIDE: AI Interviewer Avatar & Controls (4 Cols on LG) */}
        <div className="lg:col-span-4 space-y-4">
          <InterviewerAvatar
            isSpeaking={isInterviewerSpeaking && !audioMuted}
            isListening={isUserRecording}
            interviewerName="Elena Vance"
            interviewerRole="Senior Technical Recruiter"
          />

          {/* Quick Audio Controls & Audio Spectrum */}
          <div className="p-4 bg-white rounded-2xl border border-pink-200/70 shadow-2xs space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-stone-800">
              <span className="flex items-center gap-1.5 text-pink-900">
                <Sparkles className="w-3.5 h-3.5 text-pink-600" />
                Interviewer Audio Channel
              </span>
              <button
                onClick={() => {
                  setAudioMuted(!audioMuted);
                  if (!audioMuted) speechManager.stopSpeaking();
                }}
                className="p-1 text-stone-400 hover:text-stone-700 rounded-md transition-colors cursor-pointer"
                title={audioMuted ? 'Unmute Audio' : 'Mute Audio'}
              >
                {audioMuted ? <VolumeX className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4 text-pink-600" />}
              </button>
            </div>

            {/* Waveform Output */}
            <div className="bg-pink-50/50 p-2 rounded-xl border border-pink-200/60 flex items-center justify-center">
              <WaveformVisualizer
                isActive={(isInterviewerSpeaking && !audioMuted) || isUserRecording}
                barCount={20}
                color={isUserRecording ? 'bg-emerald-500' : 'bg-pink-600'}
                size="sm"
              />
            </div>
          </div>
        </div>

        {/* CENTER: Current Question, Subtitles & Progress (5 Cols on LG) */}
        <div className="lg:col-span-5 space-y-4 flex flex-col justify-between h-full">
          {/* Top Question Header Box */}
          <div className="p-6 bg-white rounded-2xl border border-pink-200/70 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-pink-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 bg-rose-900 text-white text-[11px] font-bold rounded-md uppercase tracking-wider">
                  Question {currentQIndex + 1} of {activeSession.questions.length}
                </span>
                <span className="px-2.5 py-1 bg-amber-100/80 text-amber-950 text-[11px] font-semibold rounded-md border border-amber-200">
                  {currentQuestion?.category || 'Technical'}
                </span>
              </div>

              {/* Timer Pill */}
              <div className="flex items-center gap-1.5 px-3 py-1 bg-stone-100/80 text-stone-700 font-mono text-xs font-semibold rounded-full border border-stone-200">
                <Clock className="w-3.5 h-3.5 text-pink-600" />
                <span>{formatTime(timerSeconds)}</span>
              </div>
            </div>

            {/* Question Text */}
            <div>
              <h3 className="text-base sm:text-lg font-bold text-stone-900 leading-snug">
                "{currentQuestion?.text}"
              </h3>
              <p className="text-xs text-stone-500 mt-2 flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-pink-600" />
                <span>Tip: Frame your response with specific architectural or project examples.</span>
              </p>
            </div>
          </div>

          {/* Real-time Speech Subtitles Box */}
          <div className="p-5 bg-gradient-to-r from-stone-900 via-rose-950 to-amber-950 text-white rounded-2xl border border-pink-300/30 shadow-md flex-1 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-mono text-pink-200/80 mb-2">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-pink-400 animate-ping" />
                Live Interviewer Subtitles
              </span>
              <span>Elena (Technical Lead)</span>
            </div>

            <p className="text-sm text-pink-50 font-medium italic leading-relaxed my-2 min-h-[60px]">
              {currentSubtitles ? `"${currentSubtitles}"` : "Listening to candidate..."}
            </p>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-pink-200/70">
              <span>Difficulty: {activeSession.difficulty} ({activeSession.questions.length} Qs)</span>
              <span>Target Role: {activeSession.role}</span>
            </div>
          </div>

          {/* Controls: Skip/Next Question & End Interview */}
          <div className="flex items-center gap-3">
            {currentQIndex + 1 < activeSession.questions.length && (
              <button
                onClick={handleNextQuestionDirectly}
                disabled={isSubmitting}
                className="flex-1 py-3 bg-pink-50 hover:bg-pink-100 text-pink-900 font-bold text-xs rounded-xl border border-pink-200/80 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Next Question ({currentQIndex + 2}/{activeSession.questions.length})</span>
                <ChevronRight className="w-4 h-4 text-pink-700" />
              </button>
            )}

            <button
              onClick={handleFinishInterview}
              disabled={isSubmitting}
              className="py-3 px-5 bg-rose-100 hover:bg-rose-200 text-rose-900 font-semibold text-xs rounded-xl border border-rose-300 transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <Square className="w-3.5 h-3.5 fill-rose-700" />
              <span>Finish & Grade Interview</span>
            </button>
          </div>
        </div>

        {/* RIGHT SIDE: Conversation History & Real-time Answer Input (3 Cols on LG) */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-pink-200/70 shadow-xs flex flex-col h-[580px]">
          {/* Panel Header */}
          <div className="p-4 border-b border-pink-100 flex items-center justify-between bg-amber-50/40 rounded-t-2xl">
            <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-pink-600" /> Live Conversation
            </h4>
            <span className="text-[10px] bg-pink-100 text-pink-900 font-bold px-2 py-0.5 rounded-full border border-pink-200/60">
              {activeSession.messages.length} msgs
            </span>
          </div>

          {/* Scrollable Message History */}
          <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {activeSession.messages.map((m) => (
              <div
                key={m.id}
                className={`p-3 rounded-xl text-xs leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-rose-900 text-white ml-4 shadow-xs'
                    : 'bg-amber-50/80 text-stone-800 border border-amber-200/60 mr-4'
                }`}
              >
                <div className="flex items-center justify-between mb-1 opacity-80 font-mono text-[10px]">
                  <span>{m.sender === 'user' ? 'You' : 'Elena'}</span>
                  <span>{m.timestamp}</span>
                </div>
                <p>{m.text}</p>

                {m.feedbackSnippet && (
                  <div className="mt-2 pt-2 border-t border-pink-200/60 text-[10px] text-pink-800 font-medium italic">
                    💡 {m.feedbackSnippet}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* User Response Input Controls */}
          <div className="p-3 border-t border-pink-100 bg-stone-50/60 rounded-b-2xl space-y-2">
            {/* Interim voice recognition text indicator */}
            {isUserRecording && interimSpeechText && (
              <p className="text-[11px] text-pink-700 font-medium italic px-1 truncate">
                Transcribing: "{interimSpeechText}"
              </p>
            )}

            <form onSubmit={handleSendTextAnswer} className="flex items-center gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={isUserRecording ? 'Listening to your voice...' : 'Type or speak your answer...'}
                disabled={isSubmitting}
                className="flex-1 px-3 py-2 bg-white border border-pink-200/80 rounded-lg text-xs text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-pink-500/20 focus:border-pink-500"
              />

              {/* Voice Microphone Record Button */}
              <button
                type="button"
                onClick={toggleRecording}
                className={`p-2 rounded-lg border transition-all cursor-pointer ${
                  isUserRecording
                    ? 'bg-rose-600 text-white border-rose-700 animate-pulse'
                    : 'bg-white text-stone-700 hover:bg-pink-50 border-pink-200'
                }`}
                title={isUserRecording ? 'Stop Recording' : 'Record Voice Answer'}
              >
                {isUserRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-pink-600" />}
              </button>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!inputText.trim() || isSubmitting}
                className="p-2 bg-rose-900 hover:bg-rose-950 disabled:opacity-40 text-white rounded-lg transition-colors cursor-pointer"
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
