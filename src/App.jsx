// App.jsx
import { useState } from 'react';
import { QuizProvider } from './context/QuizContext';
import Home from './pages/Home';
import Quiz from './pages/Quiz';
import Result from './pages/Result';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [quizResult, setQuizResult] = useState(null);

  const navigateTo = (page, data = null) => {
    setCurrentPage(page);
    if (data) setQuizResult(data);
  };

  return (
    <QuizProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {currentPage === 'home' && <Home onStart={() => navigateTo('quiz')} />}
        {currentPage === 'quiz' && (
          <Quiz onComplete={(score, answers) => navigateTo('result', { score, answers })} />
        )}
        {currentPage === 'result' && (
          <Result
            score={quizResult?.score}
            answers={quizResult?.answers}
            onRestart={() => navigateTo('home')}
          />
        )}
      </div>
    </QuizProvider>
  );
}

export default App;