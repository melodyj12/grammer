/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  RotateCcw, 
  BookOpen, 
  Trophy, 
  Filter,
  Info,
  ArrowRight
} from 'lucide-react';
import { Difficulty, GrammarCategory, Question, UserAnswer } from './types';
import { QUESTIONS, ENCOURAGEMENT_MESSAGES } from './constants';

export default function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'All'>('All');
  const [selectedCategory, setSelectedCategory] = useState<GrammarCategory | 'All'>('All');
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  // Filter questions based on selection
  const filteredQuestions = useMemo(() => {
    return QUESTIONS.filter(q => {
      const diffMatch = selectedDifficulty === 'All' || q.difficulty === selectedDifficulty;
      const catMatch = selectedCategory === 'All' || q.category === selectedCategory;
      return diffMatch && catMatch;
    });
  }, [selectedDifficulty, selectedCategory]);

  const currentQuestion = filteredQuestions[currentQuestionIndex];

  const handleOptionSelect = (option: string) => {
    if (isSubmitted) return;
    
    const newAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedOption: option,
      isCorrect: option === currentQuestion.correctAnswer
    };

    const existingIndex = userAnswers.findIndex(a => a.questionId === currentQuestion.id);
    if (existingIndex > -1) {
      const updated = [...userAnswers];
      updated[existingIndex] = newAnswer;
      setUserAnswers(updated);
    } else {
      setUserAnswers([...userAnswers, newAnswer]);
    }
  };

  const handleSubmit = () => {
    if (!currentAnswer) return;
    setIsSubmitted(true);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setIsSubmitted(false);
      setShowExplanation(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleReset = () => {
    setCurrentQuestionIndex(0);
    setUserAnswers([]);
    setIsSubmitted(false);
    setShowExplanation(false);
    setIsFinished(false);
  };

  const currentAnswer = userAnswers.find(a => a.questionId === currentQuestion?.id);
  const score = userAnswers.filter(a => a.isCorrect).length;

  const getEncouragement = () => {
    const ratio = score / filteredQuestions.length;
    if (ratio === 1) return ENCOURAGEMENT_MESSAGES.perfect[Math.floor(Math.random() * ENCOURAGEMENT_MESSAGES.perfect.length)];
    if (ratio >= 0.7) return ENCOURAGEMENT_MESSAGES.good[Math.floor(Math.random() * ENCOURAGEMENT_MESSAGES.good.length)];
    return ENCOURAGEMENT_MESSAGES.keepTrying[Math.floor(Math.random() * ENCOURAGEMENT_MESSAGES.keepTrying.length)];
  };

  if (filteredQuestions.length === 0) {
    return (
      <div className="min-h-screen bg-[#F5F5F0] flex flex-col items-center justify-center p-6 font-serif">
        <div className="bg-white p-8 rounded-3xl shadow-sm text-center max-w-md">
          <Info className="w-12 h-12 text-stone-400 mx-auto mb-4" />
          <h2 className="text-2xl font-medium text-stone-800 mb-2">没有找到匹配的题目</h2>
          <p className="text-stone-500 mb-6">尝试更换筛选条件或重置过滤器。</p>
          <button 
            onClick={() => { setSelectedDifficulty('All'); setSelectedCategory('All'); }}
            className="bg-[#5A5A40] text-white px-6 py-2 rounded-full hover:bg-[#4A4A30] transition-colors"
          >
            重置筛选
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-stone-800 font-sans p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold text-[#5A5A40] flex items-center gap-2">
              <BookOpen className="w-8 h-8" />
              语法大师 <span className="text-sm font-sans font-normal text-stone-400 align-middle ml-2">Grammar Master</span>
            </h1>
            <p className="text-stone-500 mt-1">情境化语法填空互动练习</p>
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-stone-200">
              <Filter className="w-4 h-4 text-stone-400" />
              <select 
                value={selectedDifficulty} 
                onChange={(e) => { setSelectedDifficulty(e.target.value as any); setCurrentQuestionIndex(0); setUserAnswers([]); setIsSubmitted(false); setIsFinished(false); }}
                className="text-sm bg-transparent outline-none cursor-pointer"
              >
                <option value="All">所有难度</option>
                {Object.values(Difficulty).map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-stone-200">
              <select 
                value={selectedCategory} 
                onChange={(e) => { setSelectedCategory(e.target.value as any); setCurrentQuestionIndex(0); setUserAnswers([]); setIsSubmitted(false); setIsFinished(false); }}
                className="text-sm bg-transparent outline-none cursor-pointer"
              >
                <option value="All">所有分类</option>
                {Object.values(GrammarCategory).map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
        </header>

        {/* Progress Bar */}
        {!isFinished && (
          <div className="mb-8">
            <div className="flex justify-between text-xs text-stone-400 mb-2 uppercase tracking-wider font-semibold">
              <span>进度: {currentQuestionIndex + 1} / {filteredQuestions.length}</span>
              <span>得分: {score}</span>
            </div>
            <div className="h-1.5 w-full bg-stone-200 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-[#5A5A40]"
                initial={{ width: 0 }}
                animate={{ width: `${((currentQuestionIndex + 1) / filteredQuestions.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        <AnimatePresence mode="wait">
          {!isFinished ? (
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Question Card */}
              <div className="bg-white rounded-[32px] p-8 md:p-12 shadow-sm border border-stone-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 px-6 py-2 bg-[#F5F5F0] rounded-bl-2xl text-[10px] uppercase font-bold tracking-widest text-stone-400">
                  {currentQuestion.category} · {currentQuestion.difficulty}
                </div>

                <div className="mb-12">
                  <h2 className="text-2xl md:text-4xl font-serif leading-relaxed text-stone-800">
                    {currentQuestion.sentence.split('______').map((part, i, arr) => (
                      <React.Fragment key={i}>
                        {part}
                        {i < arr.length - 1 && (
                          <span className={`inline-block min-w-[120px] border-b-2 mx-2 text-center transition-all duration-300 ${
                            isSubmitted 
                              ? (currentAnswer?.isCorrect ? 'text-emerald-600 border-emerald-600' : 'text-rose-600 border-rose-600')
                              : 'text-[#5A5A40] border-stone-300'
                          }`}>
                            {currentAnswer?.selectedOption || '______'}
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentQuestion.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleOptionSelect(option)}
                      disabled={isSubmitted}
                      className={`
                        group relative flex items-center justify-between p-4 rounded-2xl border-2 transition-all duration-200
                        ${currentAnswer?.selectedOption === option 
                          ? 'border-[#5A5A40] bg-[#5A5A40]/5' 
                          : 'border-stone-100 hover:border-stone-300 bg-stone-50/50'}
                        ${isSubmitted && option === currentQuestion.correctAnswer && 'border-emerald-500 bg-emerald-50'}
                        ${isSubmitted && currentAnswer?.selectedOption === option && !currentAnswer.isCorrect && 'border-rose-500 bg-rose-50'}
                        ${isSubmitted && option !== currentQuestion.correctAnswer && currentAnswer?.selectedOption !== option && 'opacity-50'}
                      `}
                    >
                      <span className="text-lg font-medium">{option}</span>
                      {isSubmitted && option === currentQuestion.correctAnswer && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                      {isSubmitted && currentAnswer?.selectedOption === option && !currentAnswer.isCorrect && <XCircle className="w-5 h-5 text-rose-600" />}
                    </button>
                  ))}
                </div>

                <div className="mt-12 flex justify-end gap-4">
                  {!isSubmitted ? (
                    <button
                      onClick={handleSubmit}
                      disabled={!currentAnswer}
                      className={`
                        px-8 py-3 rounded-full font-semibold transition-all
                        ${currentAnswer 
                          ? 'bg-[#5A5A40] text-white shadow-lg shadow-[#5A5A40]/20 hover:scale-105 active:scale-95' 
                          : 'bg-stone-200 text-stone-400 cursor-not-allowed'}
                      `}
                    >
                      提交答案
                    </button>
                  ) : (
                    <button
                      onClick={handleNext}
                      className="bg-[#5A5A40] text-white px-8 py-3 rounded-full font-semibold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-[#5A5A40]/20"
                    >
                      {currentQuestionIndex === filteredQuestions.length - 1 ? '查看结果' : '下一题'}
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Explanation Card */}
              <AnimatePresence>
                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className={`p-8 rounded-[32px] border-2 ${currentAnswer?.isCorrect ? 'bg-emerald-50/50 border-emerald-100' : 'bg-rose-50/50 border-rose-100'}`}>
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-2xl ${currentAnswer?.isCorrect ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                          {currentAnswer?.isCorrect ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
                        </div>
                        <div className="flex-1">
                          <h3 className={`text-xl font-serif font-bold mb-4 ${currentAnswer?.isCorrect ? 'text-emerald-800' : 'text-rose-800'}`}>
                            {currentAnswer?.isCorrect ? '回答正确！' : '需要注意哦！'}
                          </h3>
                          
                          <div className="space-y-6 text-stone-700">
                            <section>
                              <h4 className="text-xs uppercase tracking-widest font-bold text-stone-400 mb-2">语法规则</h4>
                              <p className="leading-relaxed">{currentQuestion.explanation.rule}</p>
                            </section>
                            
                            <section>
                              <h4 className="text-xs uppercase tracking-widest font-bold text-stone-400 mb-2">例句展示</h4>
                              <p className="italic font-serif text-lg">"{currentQuestion.explanation.example}"</p>
                            </section>

                            <section>
                              <h4 className="text-xs uppercase tracking-widest font-bold text-stone-400 mb-2">常见错误辨析</h4>
                              <p className="text-sm bg-white/50 p-4 rounded-xl border border-stone-100">
                                {currentQuestion.explanation.commonError}
                              </p>
                            </section>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            /* Final Score Board */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-[40px] p-12 text-center shadow-xl border border-stone-100"
            >
              <div className="w-24 h-24 bg-[#F5F5F0] rounded-full flex items-center justify-center mx-auto mb-8">
                <Trophy className="w-12 h-12 text-[#5A5A40]" />
              </div>
              
              <h2 className="text-4xl font-serif font-bold text-stone-800 mb-4">练习完成！</h2>
              <div className="text-6xl font-serif font-black text-[#5A5A40] mb-6">
                {score} <span className="text-2xl text-stone-300 font-normal">/ {filteredQuestions.length}</span>
              </div>
              
              <p className="text-xl text-stone-600 mb-12 max-w-md mx-auto leading-relaxed">
                {getEncouragement()}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                <div className="p-6 rounded-3xl bg-stone-50 border border-stone-100 text-left">
                  <h4 className="text-xs uppercase tracking-widest font-bold text-stone-400 mb-3">复习建议</h4>
                  <ul className="space-y-2 text-sm text-stone-600">
                    <li className="flex items-center gap-2">
                      <ArrowRight className="w-3 h-3 text-[#5A5A40]" />
                      重点复习：{Array.from(new Set(userAnswers.filter(a => !a.isCorrect).map(a => QUESTIONS.find(q => q.id === a.questionId)?.category))).join('、') || '全部掌握！'}
                    </li>
                    <li className="flex items-center gap-2">
                      <ArrowRight className="w-3 h-3 text-[#5A5A40]" />
                      建议每天练习 10 分钟以保持语感。
                    </li>
                  </ul>
                </div>
                <div className="p-6 rounded-3xl bg-stone-50 border border-stone-100 text-left">
                  <h4 className="text-xs uppercase tracking-widest font-bold text-stone-400 mb-3">相关资源</h4>
                  <div className="space-y-3">
                    <a href="#" className="block text-[#5A5A40] hover:underline text-sm font-medium">《初级语法进阶指南》</a>
                    <a href="#" className="block text-[#5A5A40] hover:underline text-sm font-medium">常用非谓语动词表</a>
                  </div>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="inline-flex items-center gap-2 bg-[#5A5A40] text-white px-10 py-4 rounded-full font-bold hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#5A5A40]/20"
              >
                <RotateCcw className="w-5 h-5" />
                重新开始
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Info */}
        <footer className="mt-12 text-center text-stone-400 text-sm">
          <p>© 2024 Grammar Master · 助力每一位学习者掌握地道英语</p>
        </footer>
      </div>
    </div>
  );
}
