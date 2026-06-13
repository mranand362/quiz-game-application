// pages/Quiz.jsx
import  { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock, CheckCircle, XCircle } from 'lucide-react';
import { questions } from '../data/questions';
import { calculateScore } from '../utils/scoreCalculator';

const Quiz = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(30);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackType, setFeedbackType] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [fillInput, setFillInput] = useState('');

  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const isLastQuestion = currentIndex === totalQuestions - 1;
  const userAnswer = answers[currentQuestion?.id];

  // Timer effect
  useEffect(() => {
    if (showFeedback) return;
    if (timeLeft <= 0) {
      handleAutoNext();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft, showFeedback]);

  // Reset timer on question change
  useEffect(() => {
    setTimeLeft(30);
    setFillInput('');
    setShowFeedback(false);
  }, [currentIndex]);

  const checkAnswer = (question, answer) => {
    if (!answer) return false;
    if (question.type === 'fill') {
      const normalized = answer[0]?.toLowerCase().trim();
      return question.correct.some(c => c.toLowerCase().trim() === normalized);
    }
    if (question.type === 'multiple') {
      return answer.length === question.correct.length &&
             answer.every(a => question.correct.includes(a));
    }
    return answer[0] === question.correct[0];
  };

  const showAnswerFeedback = (isCorrect, explanation) => {
    setFeedbackType(isCorrect ? 'correct' : 'incorrect');
    setFeedbackMessage(explanation);
    setShowFeedback(true);
    setTimeout(() => {
      setShowFeedback(false);
    }, 2000);
  };

  const handleAnswer = (answerValue) => {
    if (showFeedback) return;
    
    let newAnswer;
    if (currentQuestion.type === 'single') {
      newAnswer = [answerValue];
    } else if (currentQuestion.type === 'multiple') {
      const current = answers[currentQuestion.id] || [];
      newAnswer = current.includes(answerValue)
        ? current.filter(v => v !== answerValue)
        : [...current, answerValue];
    } else {
      newAnswer = [fillInput.trim()];
    }
    
    const newAnswers = { ...answers, [currentQuestion.id]: newAnswer };
    setAnswers(newAnswers);
    
    if (currentQuestion.type !== 'fill') {
      const isCorrect = checkAnswer(currentQuestion, newAnswer);
      showAnswerFeedback(isCorrect, currentQuestion.explanation);
    }
  };

  const handleFillSubmit = () => {
    if (!fillInput.trim() || showFeedback) return;
    const isCorrect = checkAnswer(currentQuestion, [fillInput.trim()]);
    const newAnswers = { ...answers, [currentQuestion.id]: [fillInput.trim()] };
    setAnswers(newAnswers);
    showAnswerFeedback(isCorrect, currentQuestion.explanation);
  };

  const handleAutoNext = () => {
    if (!answers[currentQuestion.id] && currentQuestion.type !== 'fill') {
      // Auto-save empty answer on timeout
      const newAnswers = { ...answers, [currentQuestion.id]: [] };
      setAnswers(newAnswers);
    }
    handleNextQuestion();
  };

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      const finalScore = calculateScore(answers, questions);
      onComplete(finalScore, answers);
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const renderSingleSelect = () => (
    <div className="space-y-3">
      {currentQuestion.options.map((opt, idx) => {
        const isSelected = userAnswer?.[0] === idx;
        return (
          <button
            key={idx}
            onClick={() => handleAnswer(idx)}
            className={`w-full text-left p-4 rounded-xl transition-all flex items-center gap-3 ${
              isSelected
                ? 'bg-gradient-to-r from-indigo-500/30 to-purple-500/30 border-2 border-indigo-400'
                : 'bg-white/5 border border-white/10 hover:bg-white/10'
            }`}
          >
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
              isSelected ? 'border-indigo-400 bg-indigo-400' : 'border-white/30'
            }`}>
              {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
            </div>
            <span className="text-white/90">{opt}</span>
          </button>
        );
      })}
    </div>
  );

  const renderMultiSelect = () => (
    <div className="space-y-3">
      {currentQuestion.options.map((opt, idx) => {
        const isSelected = userAnswer?.includes(idx);
        return (
          <button
            key={idx}
            onClick={() => handleAnswer(idx)}
            className={`w-full text-left p-4 rounded-xl transition-all flex items-center gap-3 ${
              isSelected
                ? 'bg-gradient-to-r from-emerald-500/30 to-teal-500/30 border-2 border-emerald-400'
                : 'bg-white/5 border border-white/10 hover:bg-white/10'
            }`}
          >
            {isSelected ? (
              <CheckCircle className="w-5 h-5 text-emerald-400" />
            ) : (
              <div className="w-5 h-5 rounded border-2 border-white/30" />
            )}
            <span className="text-white/90">{opt}</span>
          </button>
        );
      })}
      <p className="text-xs text-white/40 mt-2">Select all that apply</p>
    </div>
  );

  const renderFillBlank = () => (
    <div className="space-y-4">
      <input
        type="text"
        value={fillInput}
        onChange={(e) => setFillInput(e.target.value)}
        onKeyPress={(e) => e.key === 'Enter' && handleFillSubmit()}
        placeholder={currentQuestion.placeholder || "Type your answer..."}
        className="w-full bg-white/5 border border-white/20 rounded-xl px-5 py-4 text-white placeholder-white/30 focus:outline-none focus:border-indigo-400 transition-all"
      />
      <button
        onClick={handleFillSubmit}
        disabled={!fillInput.trim()}
        className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 py-3 rounded-xl font-semibold text-white transition-all"
      >
        Submit Answer →
      </button>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-6 md:p-8">
        {/* Header with progress and timer */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2 text-white/60">
            <span className="text-sm">Question {currentIndex + 1} of {totalQuestions}</span>
            <div className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / totalQuestions) * 100}%` }}
              />
            </div>
          </div>
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${
            timeLeft <= 10 ? 'bg-red-500/20 text-red-400' : 'bg-white/10 text-white/80'
          }`}>
            <Clock className="w-4 h-4" />
            <span className="font-mono font-bold">{timeLeft}s</span>
          </div>
        </div>

        {/* Question */}
        <div className="mb-8">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
              {currentIndex + 1}
            </div>
            <h2 className="text-xl md:text-2xl font-semibold text-white leading-relaxed">
              {currentQuestion.text}
            </h2>
          </div>
          {currentQuestion.type === 'multiple' && (
            <div className="mt-2 ml-11">
              <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-1 rounded-full">Multiple Select</span>
            </div>
          )}
          {currentQuestion.type === 'fill' && (
            <div className="mt-2 ml-11">
              <span className="text-xs bg-amber-500/20 text-amber-300 px-2 py-1 rounded-full">Fill in the Blank</span>
            </div>
          )}
        </div>

        {/* Answer options */}
        {currentQuestion.type === 'single' && renderSingleSelect()}
        {currentQuestion.type === 'multiple' && renderMultiSelect()}
        {currentQuestion.type === 'fill' && renderFillBlank()}

        {/* Navigation buttons */}
        {currentQuestion.type !== 'fill' && (
          <div className="flex justify-between mt-8 gap-3">
            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="px-6 py-2.5 rounded-xl border border-white/20 text-white/70 hover:bg-white/10 disabled:opacity-30 transition-all"
            >
              <ChevronLeft className="inline w-4 h-4 mr-1" /> Previous
            </button>
            <button
              onClick={handleNextQuestion}
              disabled={!userAnswer && userAnswer !== undefined}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 disabled:opacity-40 transition-all text-white font-medium"
            >
              {isLastQuestion ? 'Finish Quiz' : 'Next Question'} <ChevronRight className="inline w-4 h-4 ml-1" />
            </button>
          </div>
        )}
      </div>

      {/* Feedback overlay */}
      <AnimatePresence>
        {showFeedback && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed inset-0 flex items-center justify-center z-50 bg-black/60 backdrop-blur-sm"
          >
            <div className="bg-slate-800 rounded-2xl p-6 max-w-sm w-full mx-4 text-center border border-white/20">
              {feedbackType === 'correct' ? (
                <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-3" />
              ) : (
                <XCircle className="w-16 h-16 text-red-400 mx-auto mb-3" />
              )}
              <h3 className={`text-xl font-bold mb-2 ${feedbackType === 'correct' ? 'text-green-400' : 'text-red-400'}`}>
                {feedbackType === 'correct' ? 'Correct!' : 'Incorrect!'}
              </h3>
              <p className="text-white/70 text-sm">{feedbackMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Quiz;