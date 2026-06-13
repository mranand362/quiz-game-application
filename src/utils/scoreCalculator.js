// utils/scoreCalculator.js
export const calculateScore = (answers, questions) => {
  let totalPoints = 0;
  let earnedPoints = 0;

  questions.forEach(question => {
    totalPoints += question.points;
    const userAnswer = answers[question.id];
    
    if (!userAnswer) return;
    
    let isCorrect = false;
    
    if (question.type === 'fill') {
      const normalizedUser = userAnswer[0]?.toLowerCase().trim();
      isCorrect = question.correct.some(corr => corr.toLowerCase().trim() === normalizedUser);
    } else if (question.type === 'multiple') {
      isCorrect = userAnswer.length === question.correct.length && 
                  userAnswer.every(ans => question.correct.includes(ans));
    } else {
      isCorrect = userAnswer[0] === question.correct[0];
    }
    
    if (isCorrect) earnedPoints += question.points;
  });

  return {
    earned: earnedPoints,
    total: totalPoints,
    percentage: Math.round((earnedPoints / totalPoints) * 100),
  };
};