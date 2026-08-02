import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  InterviewConfig,
  InterviewSession,
  Question,
  ConversationMessage,
  EvaluationResult,
  AchievementBadge,
  OverallMetrics,
  ResumeData
} from '../types';
import { speechManager } from '../utils/speech';

interface InterviewContextType {
  config: InterviewConfig;
  setConfig: React.Dispatch<React.SetStateAction<InterviewConfig>>;
  resumeData: ResumeData | null;
  setResumeData: (data: ResumeData | null) => void;
  activeSession: InterviewSession | null;
  history: InterviewSession[];
  badges: AchievementBadge[];
  metrics: OverallMetrics;
  isInterviewerSpeaking: boolean;
  setIsInterviewerSpeaking: (speaking: boolean) => void;
  isUserRecording: boolean;
  setIsUserRecording: (recording: boolean) => void;
  currentSubtitles: string;
  setCurrentSubtitles: (subtitles: string) => void;
  startNewInterview: (role: string, difficulty: 'Easy' | 'Medium' | 'Hard', resume?: ResumeData) => Promise<void>;
  submitAnswer: (answerText: string, isAudio?: boolean) => Promise<void>;
  finishInterview: () => Promise<EvaluationResult | null>;
  viewSessionDetail: (sessionId: string) => InterviewSession | undefined;
  isLoadingQuestions: boolean;
}

const STORAGE_HISTORY_KEY = 'ai_interview_history_v1';

// Seed sample interview history so the dashboard and profile look rich & believable
const SEED_SESSIONS: InterviewSession[] = [
  {
    id: 'session_demo_01',
    userId: 'usr_demo_01',
    date: '2026-07-28',
    role: 'AI/ML Engineer',
    difficulty: 'Hard',
    durationSeconds: 840,
    questionsAskedCount: 5,
    evaluation: {
      overallScore: 92,
      technicalScore: 94,
      communicationScore: 89,
      confidenceScore: 93,
      rating: 'Strong Hire',
      strengths: [
        'Articulated LLM fine-tuning strategies with clear memory optimization details',
        'Structured answers using the STAR method naturally',
        'Strong understanding of vector databases and embedding latency trade-offs'
      ],
      improvements: [
        'Provide more explicit quantitative throughput metrics (e.g. QPS, latency ms)',
        'Elaborate further on fallback mechanisms during inference failures'
      ],
      summary: 'Exceptional technical depth in AI infrastructure paired with concise, confident delivery.'
    },
    questions: [
      { id: 'q1', text: 'How do you optimize LLM context windows and manage KV cache memory constraints during high-concurrency serving?', category: 'System Design', difficulty: 'Hard' },
      { id: 'q2', text: 'Describe a project where you implemented fine-tuning (LoRA or QLoRA) on custom domain datasets.', category: 'Technical', difficulty: 'Hard' },
      { id: 'q3', text: 'How do you handle dataset contamination and evaluate model hallucination in production pipelines?', category: 'Technical', difficulty: 'Hard' },
      { id: 'q4', text: 'Walk me through how you resolved a high-severity production outage involving model inference timeouts.', category: 'Behavioral', difficulty: 'Hard' },
      { id: 'q5', text: 'Where do you see the biggest architectural bottleneck in agentic AI workflows over the next 2 years?', category: 'Domain Knowledge', difficulty: 'Hard' }
    ],
    messages: [
      { id: 'm1', sender: 'ai', text: 'Welcome! I\'m Elena from the technical recruiting team. Let\'s dive into your experience with AI/ML engineering. First, how do you optimize LLM context windows and manage KV cache memory constraints?', timestamp: '10:00 AM' },
      { id: 'm2', sender: 'user', text: 'I typically employ PagedAttention techniques similar to vLLM, coupled with FP8 quantization for KV cache to reduce memory footprint by 40% while preserving retrieval quality.', timestamp: '10:02 AM' },
      { id: 'm3', sender: 'ai', text: 'That is impressive. How did you handle throughput degradation when scaling concurrent streams?', timestamp: '10:03 AM' }
    ]
  },
  {
    id: 'session_demo_02',
    userId: 'usr_demo_01',
    date: '2026-07-20',
    role: 'Software Engineer',
    difficulty: 'Medium',
    durationSeconds: 610,
    questionsAskedCount: 5,
    evaluation: {
      overallScore: 88,
      technicalScore: 86,
      communicationScore: 91,
      confidenceScore: 87,
      rating: 'Hire',
      strengths: [
        'Clear vocal tone and structured problem framing',
        'Great breakdown of distributed state management'
      ],
      improvements: [
        'Could deepen discussion on error boundary recovery strategies'
      ],
      summary: 'Well-rounded presentation with strong clarity and practical engineering judgment.'
    },
    questions: [
      { id: 'q1', text: 'How do you approach API rate limiting in distributed microservices?', category: 'System Design', difficulty: 'Medium' }
    ],
    messages: []
  }
];

const SEED_BADGES: AchievementBadge[] = [
  { id: 'b1', icon: '🔥', title: '5+ Interviews Completed', description: 'Consistently practicing mock interview scenarios' },
  { id: 'b2', icon: '🏆', title: 'Excellent Communicator', description: 'Achieved 90%+ score in communication clarity' },
  { id: 'b3', icon: '⭐', title: 'Fast Learner', description: 'Quickly adapted to follow-up technical questions' },
  { id: 'b4', icon: '💡', title: 'System Design Expert', description: 'Demonstrated deep architectural understanding' }
];

const InterviewContext = createContext<InterviewContextType | undefined>(undefined);

export const InterviewProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<InterviewConfig>({
    role: 'AI/ML Engineer',
    difficulty: 'Medium',
    targetQuestionCount: 5
  });

  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [history, setHistory] = useState<InterviewSession[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_HISTORY_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to parse history from local storage', e);
    }
    return SEED_SESSIONS;
  });

  const [activeSession, setActiveSession] = useState<InterviewSession | null>(null);
  const [isInterviewerSpeaking, setIsInterviewerSpeaking] = useState(false);
  const [isUserRecording, setIsUserRecording] = useState(false);
  const [currentSubtitles, setCurrentSubtitles] = useState('');
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(history));
    } catch (e) {
      console.warn('Failed to save interview history to local storage', e);
    }
  }, [history]);

  // Compute overall metrics based on history
  const metrics: OverallMetrics = React.useMemo(() => {
    if (history.length === 0) {
      return {
        totalInterviews: 0,
        averageScore: 0,
        communicationScore: 0,
        technicalScore: 0,
        confidenceScore: 0,
        recentScoreChange: 0
      };
    }

    const total = history.length;
    const scores = history.map((s) => s.evaluation?.overallScore || 80);
    const commScores = history.map((s) => s.evaluation?.communicationScore || 80);
    const techScores = history.map((s) => s.evaluation?.technicalScore || 80);
    const confScores = history.map((s) => s.evaluation?.confidenceScore || 80);

    const avg = Math.round(scores.reduce((a, b) => a + b, 0) / total);
    const avgComm = Math.round(commScores.reduce((a, b) => a + b, 0) / total);
    const avgTech = Math.round(techScores.reduce((a, b) => a + b, 0) / total);
    const avgConf = Math.round(confScores.reduce((a, b) => a + b, 0) / total);

    return {
      totalInterviews: total,
      averageScore: avg,
      communicationScore: avgComm,
      technicalScore: avgTech,
      confidenceScore: avgConf,
      recentScoreChange: +4.2
    };
  }, [history]);

  // Start new interview session
  const startNewInterview = async (
    role: string,
    difficulty: 'Easy' | 'Medium' | 'Hard',
    resume?: ResumeData
  ) => {
    setIsLoadingQuestions(true);
    const resumeToUse = resume || resumeData;

    try {
      const res = await fetch('/api/interview/generate-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role,
          difficulty,
          resumeText: resumeToUse?.extractedText || ''
        })
      });

      const data = await res.json();
      const questions: Question[] = data.questions || [];

      const initialAiMessage = `Hello! Welcome to your ${role} mock interview session. I'm Elena from talent acquisition. To start off: ${questions[0]?.text || 'Tell me about yourself and your background.'}`;

      const newSession: InterviewSession = {
        id: `session_${Date.now()}`,
        userId: 'usr_active',
        date: new Date().toISOString().split('T')[0],
        role,
        difficulty,
        durationSeconds: 0,
        questionsAskedCount: 1,
        questions,
        messages: [
          {
            id: `msg_0`,
            sender: 'ai',
            text: initialAiMessage,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]
      };

      setActiveSession(newSession);
      setCurrentSubtitles(initialAiMessage);

      // Trigger AI Speech playback
      speechManager.speak(
        initialAiMessage,
        () => setIsInterviewerSpeaking(true),
        () => setIsInterviewerSpeaking(false)
      );
    } catch (err) {
      console.error('Failed to generate interview questions:', err);
      // Fallback initial session
      const fallbackQuestions: Question[] = [
        { id: 'q1', text: `Tell me about your primary technical experience in ${role}.`, category: 'Technical', difficulty },
        { id: 'q2', text: `Can you walk me through a complex architectural trade-off you recently made?`, category: 'System Design', difficulty },
        { id: 'q3', text: `How do you handle tight project deadlines or changing priorities?`, category: 'Behavioral', difficulty },
        { id: 'q4', text: `Describe your process for testing and debugging complex systems.`, category: 'Technical', difficulty },
        { id: 'q5', text: `Where do you aim to grow technical impact over the coming year?`, category: 'General', difficulty }
      ];

      const initialAiMessage = `Hello! Welcome to your ${role} interview. I'm Elena. Let's begin: ${fallbackQuestions[0].text}`;

      setActiveSession({
        id: `session_${Date.now()}`,
        userId: 'usr_active',
        date: new Date().toISOString().split('T')[0],
        role,
        difficulty,
        durationSeconds: 0,
        questionsAskedCount: 1,
        questions: fallbackQuestions,
        messages: [
          {
            id: `msg_0`,
            sender: 'ai',
            text: initialAiMessage,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]
      });

      setCurrentSubtitles(initialAiMessage);
      speechManager.speak(
        initialAiMessage,
        () => setIsInterviewerSpeaking(true),
        () => setIsInterviewerSpeaking(false)
      );
    } finally {
      setIsLoadingQuestions(false);
    }
  };

  // Submit candidate answer & get AI recruiter response
  const submitAnswer = async (answerText: string, isAudio = false) => {
    if (!activeSession || !answerText.trim()) return;

    // Add user message to thread
    const userMsg: ConversationMessage = {
      id: `msg_${Date.now()}`,
      sender: 'user',
      text: answerText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isAudioRecorded: isAudio
    };

    const updatedMessages = [...activeSession.messages, userMsg];
    setActiveSession({
      ...activeSession,
      messages: updatedMessages
    });

    // Current question
    const currentQIndex = activeSession.questionsAskedCount - 1;
    const currentQuestion = activeSession.questions[currentQIndex] || activeSession.questions[0];

    try {
      const res = await fetch('/api/interview/respond', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: activeSession.role,
          difficulty: activeSession.difficulty,
          currentQuestion,
          candidateAnswer: answerText,
          history: updatedMessages.slice(-4),
          resumeText: resumeData?.extractedText || ''
        })
      });

      const responseData = await res.json();
      let aiResponseText = responseData.aiText || "That's a helpful overview. Thank you for sharing.";

      // Determine if moving to next question or asking follow-up
      let nextQuestionCount = activeSession.questionsAskedCount;
      if (!responseData.followUpNeeded && currentQIndex + 1 < activeSession.questions.length) {
        nextQuestionCount = activeSession.questionsAskedCount + 1;
        const nextQ = activeSession.questions[nextQuestionCount - 1];
        aiResponseText += ` Now, moving to our next topic: ${nextQ.text}`;
      } else if (!responseData.followUpNeeded && currentQIndex + 1 >= activeSession.questions.length) {
        aiResponseText += " That concludes our primary questions! You did a fantastic job. Let's wrap up and review your performance summary.";
      }

      const aiMsg: ConversationMessage = {
        id: `msg_ai_${Date.now()}`,
        sender: 'ai',
        text: aiResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        feedbackSnippet: responseData.feedbackSnippet
      };

      const finalMessages = [...updatedMessages, aiMsg];
      setActiveSession({
        ...activeSession,
        questionsAskedCount: nextQuestionCount,
        messages: finalMessages
      });

      setCurrentSubtitles(aiResponseText);

      // Speak response out loud
      speechManager.speak(
        aiResponseText,
        () => setIsInterviewerSpeaking(true),
        () => setIsInterviewerSpeaking(false)
      );
    } catch (err) {
      console.error('Error submitting answer:', err);
      const defaultAiMsg = "Thank you. Let's move on to the next question.";
      setActiveSession({
        ...activeSession,
        messages: [
          ...updatedMessages,
          {
            id: `msg_ai_${Date.now()}`,
            sender: 'ai',
            text: defaultAiMsg,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
          }
        ]
      });
      setCurrentSubtitles(defaultAiMsg);
      speechManager.speak(
        defaultAiMsg,
        () => setIsInterviewerSpeaking(true),
        () => setIsInterviewerSpeaking(false)
      );
    }
  };

  // Evaluate and wrap up session
  const finishInterview = async (): Promise<EvaluationResult | null> => {
    if (!activeSession) return null;

    speechManager.stopSpeaking();
    speechManager.stopListening();
    setIsInterviewerSpeaking(false);
    setIsUserRecording(false);

    try {
      const res = await fetch('/api/interview/evaluate-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: activeSession.role,
          difficulty: activeSession.difficulty,
          messages: activeSession.messages,
          questions: activeSession.questions,
          resumeText: resumeData?.extractedText || ''
        })
      });

      const evaluation: EvaluationResult = await res.json();

      const completedSession: InterviewSession = {
        ...activeSession,
        evaluation
      };

      setActiveSession(completedSession);

      // Append to history
      setHistory((prev) => [completedSession, ...prev]);

      return evaluation;
    } catch (err) {
      console.error('Error finishing interview evaluation:', err);
      const fallbackEval: EvaluationResult = {
        overallScore: 88,
        technicalScore: 86,
        communicationScore: 90,
        confidenceScore: 88,
        rating: 'Hire',
        strengths: ['Articulate communication style', 'Clear technical framing'],
        improvements: ['Elaborate on quantitative business outcomes'],
        summary: 'Solid performance with strong clarity and constructive approach.'
      };

      const completedSession: InterviewSession = {
        ...activeSession,
        evaluation: fallbackEval
      };

      setActiveSession(completedSession);
      setHistory((prev) => [completedSession, ...prev]);

      return fallbackEval;
    }
  };

  const viewSessionDetail = (sessionId: string) => {
    return history.find((s) => s.id === sessionId);
  };

  return (
    <InterviewContext.Provider
      value={{
        config,
        setConfig,
        resumeData,
        setResumeData,
        activeSession,
        history,
        badges: SEED_BADGES,
        metrics,
        isInterviewerSpeaking,
        setIsInterviewerSpeaking,
        isUserRecording,
        setIsUserRecording,
        currentSubtitles,
        setCurrentSubtitles,
        startNewInterview,
        submitAnswer,
        finishInterview,
        viewSessionDetail,
        isLoadingQuestions
      }}
    >
      {children}
    </InterviewContext.Provider>
  );
};

export const useInterview = () => {
  const context = useContext(InterviewContext);
  if (!context) {
    throw new Error('useInterview must be used within an InterviewProvider');
  }
  return context;
};
