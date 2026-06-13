// pages/Result.jsx

import { motion } from 'framer-motion';
import { Trophy, Star, Award, RefreshCw, CheckCircle, XCircle } from 'lucide-react';
import { questions } from '../data/questions';

const Result = ({ score, answers, onRestart }) => {
  const getGrade = () => {
    if (score.percentage >= 90) return { text: 'Excellent!', icon: <Trophy className="w-12 h-12 text-yellow-400" />, color: 'from-yellow-500 to-amber-600' };
    if (score.percentage >= 70) return { text: 'Great Job!', icon: <Star className="w-12 h-12 text-blue-400" />, color: 'from-blue-500 to-cyan-600' };
    if (score.percentage >= 50) return { text: 'Good Effort!', icon: <Award className="w-12 h-12 text-purple-400" />, color: 'from-purple-500 to-pink-600' };
    return { text: 'Keep Learning!', icon: <RefreshCw className="w-12 h-12 text-orange-400" />, color: 'from-orange-500 to-red-600' };
  };

  const grade = getGrade();

  const checkIfCorrect = (question, userAnswer) => {
    if (!userAnswer) return false;
    if (question.type === 'fill') {
      const normalized = userAnswer[0]?.toLowerCase().trim();
      return question.correct.some(c => c.toLowerCase().trim() === normalized);
    }
    if (question.type === 'multiple') {
      return userAnswer.length === question.correct.length &&
             userAnswer.every(a => question.correct.includes(a));
    }
    return userAnswer[0] === question.correct[0];
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <div className="max-w-4xl w-full bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-6 md:p-8">
        <div className="text-center">
          <div className={`inline-flex p-4 rounded-full bg-gradient-to-r ${grade.color} mb-6`}>
            {grade.icon}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Quiz Completed!</h2>
          <p className="text-white/60 mb-8">{grade.text}</p>

          {/* Score circle */}
          <div className="relative inline-block mb-8">
            <svg className="w-36 h-36 transform -rotate-90">
              <circle cx="72" cy="72" r="64" stroke="rgba(255,255,255,0.1)" strokeWidth="10" fill="none" />
              <circle
                cx="72" cy="72" r="64"
                stroke="url(#grad)"
                strokeWidth="10"
                fill="none"
                strokeDasharray="402.1"
                strokeDashoffset={402.1 * (1 - score.percentage / 100)}
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#06B6D4" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-white">{score.percentage}%</span>
              <span className="text-white/50 text-xs">Score</span>
            </div>
          </div>

          {/* Score stats */}
          <div className="grid grid-cols-2 gap-4 mb-8 max-w-sm mx-auto">
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-2xl font-bold text-white">{score.earned}</p>
              <p className="text-white/40 text-sm">Points Earned</p>
            </div>
            <div className="bg-white/5 rounded-xl p-4">
              <p className="text-2xl font-bold text-white">{score.total - score.earned}</p>
              <p className="text-white/40 text-sm">Points Lost</p>
            </div>
          </div>

          {/* Detailed answers */}
          <div className="mb-8 max-h-80 overflow-y-auto custom-scroll">
            <h3 className="text-left text-white font-semibold mb-4">Question Review</h3>
            <div className="space-y-3">
              {questions.map((q, idx) => {
                const userAns = answers[q.id];
                const isCorrect = checkIfCorrect(q, userAns);
                return (
                  <div key={q.id} className={`p-4 rounded-xl text-left ${isCorrect ? 'bg-green-500/10 border border-green-500/20' : 'bg-red-500/10 border border-red-500/20'}`}>
                    <div className="flex items-start gap-2">
                      {isCorrect ? <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" /> : <XCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />}
                      <div>
                        <p className="text-white/90 text-sm font-medium">{idx + 1}. {q.text}</p>
                        <p className="text-white/40 text-xs mt-1">{q.explanation}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={onRestart}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold transition-all transform hover:scale-105"
          >
            <RefreshCw className="w-4 h-4" /> Play Again
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Result;