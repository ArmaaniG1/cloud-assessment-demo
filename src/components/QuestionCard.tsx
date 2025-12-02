'use client';

import { Question } from '@/types/assessment';
import { useState } from 'react';

interface QuestionCardProps {
  question: Question;
  selectedAnswer: string | number | undefined;
  onAnswerSelect: (questionId: string, answer: string | number) => void;
}

export default function QuestionCard({ question, selectedAnswer, onAnswerSelect }: QuestionCardProps) {
  const handleAnswerChange = (answer: string | number) => {
    onAnswerSelect(question.id, answer);
  };

  const renderTrueFalseQuestion = () => (
    <div className="space-y-3">
      <div className="flex space-x-4">
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            name={`question-${question.id}`}
            value="true"
            checked={selectedAnswer === "true"}
            onChange={() => handleAnswerChange("true")}
            className="text-blue-600 focus:ring-blue-500"
          />
          <span className="text-gray-700">True</span>
        </label>
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="radio"
            name={`question-${question.id}`}
            value="false"
            checked={selectedAnswer === "false"}
            onChange={() => handleAnswerChange("false")}
            className="text-blue-600 focus:ring-blue-500"
          />
          <span className="text-gray-700">False</span>
        </label>
      </div>
    </div>
  );

  const renderMultipleChoiceQuestion = () => (
    <div className="space-y-3">
      {question.options?.map((option, index) => (
        <label key={index} className="flex items-start space-x-3 cursor-pointer p-3 rounded-md hover:bg-gray-50 transition-colors">
          <input
            type="radio"
            name={`question-${question.id}`}
            value={index}
            checked={selectedAnswer === index}
            onChange={() => handleAnswerChange(index)}
            className="mt-1 text-blue-600 focus:ring-blue-500"
          />
          <span className="text-gray-700 flex-1">{option}</span>
        </label>
      ))}
    </div>
  );

  const renderCodeAnalysisQuestion = () => (
    <div className="space-y-4">
      {question.codeSnippet && (
        <div className="bg-gray-900 text-gray-100 p-4 rounded-md overflow-x-auto">
          <pre className="text-sm">
            <code>{question.codeSnippet}</code>
          </pre>
        </div>
      )}
      <div className="space-y-3">
        {question.options?.map((option, index) => (
          <label key={index} className="flex items-start space-x-3 cursor-pointer p-3 rounded-md hover:bg-gray-50 transition-colors">
            <input
              type="radio"
              name={`question-${question.id}`}
              value={index}
              checked={selectedAnswer === index}
              onChange={() => handleAnswerChange(index)}
              className="mt-1 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-gray-700 flex-1">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );

  const renderImageBasedQuestion = () => (
    <div className="space-y-4">
      {question.imageUrl && (
        <div className="border rounded-md overflow-hidden">
          <img
            src={question.imageUrl}
            alt="Assessment question diagram"
            className="w-full h-64 object-cover bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center"
            onError={(e) => {
              // Replace with placeholder if image fails to load
              e.currentTarget.style.display = 'none';
              const placeholder = e.currentTarget.nextElementSibling as HTMLElement;
              if (placeholder) placeholder.style.display = 'flex';
            }}
          />
          <div 
            className="w-full h-64 bg-gradient-to-br from-blue-100 to-purple-100 hidden items-center justify-center text-gray-500"
            style={{ display: 'none' }}
          >
            <div className="text-center">
              <div className="text-4xl mb-2">📊</div>
              <div className="text-sm">CloudWatch Dashboard Screenshot</div>
              <div className="text-xs text-gray-400 mt-1">Mock performance metrics with response time spikes</div>
            </div>
          </div>
        </div>
      )}
      <div className="space-y-3">
        {question.options?.map((option, index) => (
          <label key={index} className="flex items-start space-x-3 cursor-pointer p-3 rounded-md hover:bg-gray-50 transition-colors">
            <input
              type="radio"
              name={`question-${question.id}`}
              value={index}
              checked={selectedAnswer === index}
              onChange={() => handleAnswerChange(index)}
              className="mt-1 text-blue-600 focus:ring-blue-500"
            />
            <span className="text-gray-700 flex-1">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );

  const renderQuestion = () => {
    switch (question.type) {
      case 'true-false':
        return renderTrueFalseQuestion();
      case 'multiple-choice':
        return renderMultipleChoiceQuestion();
      case 'code-analysis':
        return renderCodeAnalysisQuestion();
      case 'image-based':
        return renderImageBasedQuestion();
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
            {question.competency}
          </span>
          <span className="text-xs text-gray-500 capitalize">
            {question.type.replace('-', ' ')} Question
          </span>
        </div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          {question.question}
        </h2>
      </div>
      
      {renderQuestion()}
    </div>
  );
}