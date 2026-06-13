// hooks/useQuiz.js
import { useState, useCallback } from 'react';
import { questions } from '../data/questions';
import { calculateScore } from '../utils/scoreCalculator';

export const useQuiz = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isComplete, setIsComplete] = useState(false);
  const [score, setScore] = useState(null);

  const totalQuestions = questions.length;
  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === totalQuestions - 1;

  const submitAnswer = useCallback((questionId, answer) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  }, []);

  const nextQuestion = useCallback(() => {
    if (isLastQuestion) {
      const finalScore = calculateScore(answers, questions);
      setScore(finalScore);
      setIsComplete(true);
    } else {
      setCurrentIndex(prev => prev + 1);
    }
  }, [isLastQuestion, answers, questions]);

  const prevQuestion = useCallback(() => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  }, [currentIndex]);

  const resetQuiz = useCallback(() => {
    setCurrentIndex(0);
    setAnswers({});
    setIsComplete(false);
    setScore(null);
  }, []);

  return {
    currentIndex,
    currentQuestion,
    answers,
    totalQuestions,
    isComplete,
    score,
    isLastQuestion,
    submitAnswer,
    nextQuestion,
    prevQuestion,
    resetQuiz,
  };
};