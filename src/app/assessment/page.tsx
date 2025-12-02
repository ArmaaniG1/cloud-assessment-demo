'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { demoAssessment } from '@/data/assessment';
import { Question, UserAnswer, AssessmentResult } from '@/types/assessment';
import QuestionCard from '@/components/QuestionCard';
import ProgressBar from '@/components/ProgressBar';

export default function AssessmentPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth');
    }
  }, [user, loading, router]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return null;
  }

  const currentQuestion = demoAssessment.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / demoAssessment.questions.length) * 100;
  const isLastQuestion = currentQuestionIndex === demoAssessment.questions.length - 1;
  const canProceed = answers[currentQuestion.id] !== undefined;

  const handleAnswerSelect = (questionId: string, answer: string | number) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < demoAssessment.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const calculateResults = (): AssessmentResult => {
    const userAnswers: UserAnswer[] = demoAssessment.questions.map(question => {
      const userAnswer = answers[question.id];
      const isCorrect = userAnswer === question.correctAnswer;
      
      return {
        questionId: question.id,
        answer: userAnswer,
        isCorrect,
        competency: question.competency
      };
    });

    const score = (userAnswers.filter(a => a.isCorrect).length / userAnswers.length) * 100;
    
    // Calculate competency scores
    const competencyScores: Record<string, { correct: number; total: number; percentage: number }> = {};
    
    userAnswers.forEach(answer => {
      if (!competencyScores[answer.competency]) {
        competencyScores[answer.competency] = { correct: 0, total: 0, percentage: 0 };
      }
      competencyScores[answer.competency].total += 1;
      if (answer.isCorrect) {
        competencyScores[answer.competency].correct += 1;
      }
    });

    // Calculate percentages
    Object.keys(competencyScores).forEach(competency => {
      const { correct, total } = competencyScores[competency];
      competencyScores[competency].percentage = (correct / total) * 100;
    });

    return {
      userId: user.id,
      assessmentId: demoAssessment.id,
      answers: userAnswers,
      score,
      competencyScores,
      completedAt: new Date()
    };
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      const results = calculateResults();
      // Store results in localStorage for demo purposes
      localStorage.setItem('assessmentResult', JSON.stringify(results));
      router.push('/results');
    } catch (error) {
      console.error('Failed to submit assessment:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl font-bold text-gray-900">{demoAssessment.title}</h1>
            <div className="text-sm text-gray-600">
              Question {currentQuestionIndex + 1} of {demoAssessment.questions.length}
            </div>
          </div>
          <ProgressBar progress={progress} />
        </div>

        {/* Question */}
        <QuestionCard
          question={currentQuestion}
          selectedAnswer={answers[currentQuestion.id]}
          onAnswerSelect={handleAnswerSelect}
        />

        {/* Navigation */}
        <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
          <div className="flex justify-between items-center">
            <button
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ← Previous
            </button>

            <div className="text-sm text-gray-500">
              {Object.keys(answers).length} of {demoAssessment.questions.length} answered
            </div>

            {isLastQuestion ? (
              <button
                onClick={handleSubmit}
                disabled={!canProceed || isSubmitting}
                className="px-6 py-2 bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white rounded-md transition duration-200"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Assessment'}
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={!canProceed}
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-md transition duration-200"
              >
                Next →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}