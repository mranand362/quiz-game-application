// pages/Home.jsx

import { motion } from 'framer-motion';
import { Trophy, Zap, CheckSquare, Type, Clock } from 'lucide-react';

const Home = ({ onStart }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <div className="max-w-2xl w-full bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-8 md:p-12 text-center">
        <div className="inline-flex p-4 rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-500/20 mb-6">
          <Trophy className="w-14 h-14 text-yellow-400" />
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent mb-4">
          QuizCraft
        </h1>
        
        <p className="text-white/60 text-lg mb-8">
          Test your knowledge with 8 interactive questions across multiple formats
        </p>
        
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <span className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm text-white/80">
            <Zap className="w-4 h-4 text-yellow-400" /> Single Select
          </span>
          <span className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm text-white/80">
            <CheckSquare className="w-4 h-4 text-purple-400" /> Multi-Select
          </span>
          <span className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm text-white/80">
            <Type className="w-4 h-4 text-amber-400" /> Fill Blanks
          </span>
          <span className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm text-white/80">
            <Clock className="w-4 h-4 text-cyan-400" /> 30s Timer
          </span>
        </div>
        
        <button
          onClick={onStart}
          className="px-10 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold text-lg shadow-xl transition-all transform hover:scale-105"
        >
          Start Quiz →
        </button>
      </div>
    </motion.div>
  );
};

export default Home;