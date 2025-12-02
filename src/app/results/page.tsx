'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { AssessmentResult } from '@/types/assessment';
import { demoAssessment, learningRecommendations } from '@/data/assessment';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function ResultsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [results, setResults] = useState<AssessmentResult | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth');
      return;
    }

    const savedResults = localStorage.getItem('assessmentResult');
    if (savedResults) {
      setResults(JSON.parse(savedResults));
    } else {
      router.push('/assessment');
    }
  }, [user, loading, router]);

  if (loading || !results) {
    return <div className="min-h-screen flex items-center justify-center">Loading results...</div>;
  }

  const competencyData = Object.entries(results.competencyScores).map(([competency, scores]) => ({
    name: competency.replace(' & ', ' &\n'),
    percentage: Math.round(scores.percentage),
    correct: scores.correct,
    total: scores.total
  }));

  const overallScoreData = [
    { name: 'Correct', value: results.answers.filter(a => a.isCorrect).length, color: '#10B981' },
    { name: 'Incorrect', value: results.answers.filter(a => !a.isCorrect).length, color: '#EF4444' }
  ];

  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBadgeColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-green-100 text-green-800';
    if (percentage >= 60) return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  const weakCompetencies = Object.entries(results.competencyScores)
    .filter(([_, scores]) => scores.percentage < 80)
    .map(([competency, _]) => competency);

  const recommendedResources = learningRecommendations.filter(rec => 
    weakCompetencies.includes(rec.competency)
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Assessment Results</h1>
          <p className="text-gray-600">Cloud Computing Fundamentals Assessment</p>
        </div>

        {/* Overall Score */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="text-center">
            <div className={`text-6xl font-bold mb-2 ${getScoreColor(results.score)}`}>
              {Math.round(results.score)}%
            </div>
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getScoreBadgeColor(results.score)}`}>
              {results.answers.filter(a => a.isCorrect).length} out of {results.answers.length} correct
            </div>
            <div className="mt-4 flex justify-center">
              <div className="w-64 h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={overallScoreData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {overallScoreData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Competency Breakdown */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Performance by Competency</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={competencyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fontSize: 12 }}
                    interval={0}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis domain={[0, 100]} />
                  <Tooltip 
                    formatter={(value, name) => [`${value}%`, 'Score']}
                    labelFormatter={(label) => label.replace('\n', ' ')}
                  />
                  <Bar 
                    dataKey="percentage" 
                    fill="#3B82F6"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Detailed Breakdown */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Detailed Breakdown</h2>
            <div className="space-y-4">
              {competencyData.map((competency, index) => (
                <div key={index} className="border-b border-gray-100 pb-3 last:border-b-0">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-medium text-gray-900 text-sm">
                      {competency.name.replace('\n', ' ')}
                    </h3>
                    <span className={`font-semibold ${getScoreColor(competency.percentage)}`}>
                      {competency.percentage}%
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>{competency.correct} of {competency.total} correct</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${competency.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Learning Recommendations */}
        {recommendedResources.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Personalized Learning Recommendations
            </h2>
            <p className="text-gray-600 mb-6">
              Based on your assessment results, here are some resources to help you improve in areas that need attention:
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {recommendedResources.map((resource, index) => (
                <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-gray-900 text-sm">{resource.resourceTitle}</h3>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                      {resource.type}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{resource.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-gray-500">{resource.competency}</span>
                    <a
                      href={resource.resourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition-colors"
                    >
                      View Resource
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="mt-8 text-center space-x-4">
          <button
            onClick={() => router.push('/assessment')}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition duration-200"
          >
            Retake Assessment
          </button>
          <button
            onClick={() => window.print()}
            className="px-6 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-md transition duration-200"
          >
            Print Results
          </button>
        </div>
      </div>
    </div>
  );
}