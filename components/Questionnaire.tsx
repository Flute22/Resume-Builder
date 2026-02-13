import React, { useState } from 'react';
import { Send, CheckCircle2, ChevronRight, ChevronLeft } from 'lucide-react';
import { QuestionAnswer } from '../types';

interface QuestionnaireProps {
  questions: string[];
  targetRole: string;
  onSubmit: (answers: QuestionAnswer[]) => void;
  isLoading: boolean;
}

const Questionnaire: React.FC<QuestionnaireProps> = ({ questions, targetRole, onSubmit, isLoading }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>(new Array(questions.length).fill(''));

  const handleAnswerChange = (text: string) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = text;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleComplete = () => {
    const qaList: QuestionAnswer[] = questions.map((q, i) => ({
      question: q,
      answer: answers[i]
    }));
    onSubmit(qaList);
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;
  const currentAnswer = answers[currentIndex];

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8 animate-in fade-in zoom-in-95 duration-500">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Analyzing Profile</h2>
        <p className="text-slate-500">
          Targeting: <span className="font-semibold text-primary-600">{targetRole}</span>
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-200 h-2 rounded-full mb-8 overflow-hidden">
        <div 
          className="bg-primary-600 h-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden flex flex-col min-h-[400px]">
        <div className="p-8 flex-grow">
          <span className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-2 block">
            Question {currentIndex + 1} of {questions.length}
          </span>
          <h3 className="text-xl font-medium text-slate-800 mb-6">
            {questions[currentIndex]}
          </h3>
          
          <textarea
            value={currentAnswer}
            onChange={(e) => handleAnswerChange(e.target.value)}
            placeholder="Type your answer here... Be specific about tools, metrics, and your role."
            className="w-full h-48 p-4 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-50 outline-none resize-none text-slate-700 bg-slate-50"
            autoFocus
          />
          
          <div className="mt-4 flex justify-between items-center text-sm text-slate-400">
            <span>Minimum 20 characters recommended</span>
            <span>{currentAnswer.length} chars</span>
          </div>
        </div>

        {/* Footer Controls */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="flex items-center px-4 py-2 text-slate-600 hover:text-slate-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors font-medium"
          >
            <ChevronLeft size={18} className="mr-1" /> Back
          </button>

          {currentIndex === questions.length - 1 ? (
            <button
              onClick={handleComplete}
              disabled={isLoading || currentAnswer.length < 5}
              className="flex items-center bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:shadow-none"
            >
              {isLoading ? (
                <>Building Resume...</>
              ) : (
                <>Generate Draft <CheckCircle2 size={18} className="ml-2" /></>
              )}
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={currentAnswer.length < 5}
              className="flex items-center bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:shadow-none"
            >
              Next <ChevronRight size={18} className="ml-2" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Questionnaire;