// context/QuizContext.jsx
import  { createContext, useContext, useReducer } from 'react';

const QuizContext = createContext();

const initialState = {
  currentIndex: 0,
  answers: {},
  quizCompleted: false,
  score: null,
};

function quizReducer(state, action) {
  switch (action.type) {
    case 'SET_ANSWER':
      return {
        ...state,
        answers: { ...state.answers, [action.payload.questionId]: action.payload.answer },
      };
    case 'NEXT_QUESTION':
      return { ...state, currentIndex: state.currentIndex + 1 };
    case 'PREV_QUESTION':
      return { ...state, currentIndex: state.currentIndex - 1 };
    case 'COMPLETE_QUIZ':
      return { ...state, quizCompleted: true, score: action.payload.score };
    case 'RESET_QUIZ':
      return initialState;
    default:
      return state;
  }
}

export const QuizProvider = ({ children }) => {
  const [state, dispatch] = useReducer(quizReducer, initialState);

  return (
    <QuizContext.Provider value={{ state, dispatch }}>
      {children}
    </QuizContext.Provider>
  );
};

export const useQuizContext = () => {
  const context = useContext(QuizContext);
  if (!context) throw new Error('useQuizContext must be used within QuizProvider');
  return context;
};