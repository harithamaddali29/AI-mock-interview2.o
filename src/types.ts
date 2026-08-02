export type RoleCategory =
  | 'AI/ML Engineer'
  | 'Software Engineer'
  | 'Data Scientist'
  | 'Frontend Developer'
  | 'Backend Developer'
  | 'Product Manager'
  | 'Cyber Security'
  | 'Cloud Engineer'
  | 'Full Stack Engineer'
  | 'DevOps Engineer'
  | string;

export type InterviewDifficulty = 'Easy' | 'Medium' | 'Hard';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  avatarUrl?: string;
  targetRole: string;
  createdAt: string;
  rememberMe: boolean;
}

export interface ResumeData {
  fileName?: string;
  fileSize?: string;
  uploadedAt?: string;
  extractedText: string;
  skills: string[];
  experienceSummary?: string;
}

export interface InterviewConfig {
  role: string;
  difficulty: InterviewDifficulty;
  resume?: ResumeData;
  targetQuestionCount: number;
}

export interface Question {
  id: string;
  text: string;
  category: 'Behavioral' | 'Technical' | 'System Design' | 'Domain Knowledge' | 'Communication' | 'General';
  difficulty: InterviewDifficulty;
}

export interface ConversationMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  feedbackSnippet?: string;
  isAudioRecorded?: boolean;
}

export interface EvaluationResult {
  overallScore: number;
  technicalScore: number;
  communicationScore: number;
  confidenceScore: number;
  rating: 'Strong Hire' | 'Hire' | 'Leaning Hire' | 'Needs Improvement';
  strengths: string[];
  improvements: string[];
  summary: string;
}

export interface InterviewSession {
  id: string;
  userId: string;
  date: string;
  role: string;
  difficulty: InterviewDifficulty;
  durationSeconds: number;
  questionsAskedCount: number;
  evaluation?: EvaluationResult;
  messages: ConversationMessage[];
  questions: Question[];
}

export interface AchievementBadge {
  id: string;
  icon: string;
  title: string;
  description: string;
  earnedAt?: string;
}

export interface OverallMetrics {
  totalInterviews: number;
  averageScore: number;
  communicationScore: number;
  technicalScore: number;
  confidenceScore: number;
  recentScoreChange: number;
}
