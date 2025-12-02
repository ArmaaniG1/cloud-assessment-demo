export interface Question {
  id: string;
  type: 'true-false' | 'multiple-choice' | 'code-analysis' | 'image-based';
  competency: string;
  question: string;
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  imageUrl?: string;
  codeSnippet?: string;
}

export interface Assessment {
  id: string;
  title: string;
  description: string;
  questions: Question[];
}

export interface UserAnswer {
  questionId: string;
  answer: string | number;
  isCorrect: boolean;
  competency: string;
}

export interface AssessmentResult {
  userId: string;
  assessmentId: string;
  answers: UserAnswer[];
  score: number;
  competencyScores: Record<string, { correct: number; total: number; percentage: number }>;
  completedAt: Date;
}

export interface LearningRecommendation {
  competency: string;
  resourceTitle: string;
  resourceUrl: string;
  description: string;
  type: 'article' | 'video' | 'course' | 'documentation';
}

export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: Date;
}