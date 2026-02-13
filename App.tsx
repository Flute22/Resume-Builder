import React, { useState } from 'react';
import RoleSelection from './components/RoleSelection';
import Questionnaire from './components/Questionnaire';
import ResumePreview from './components/ResumePreview';
import { generateInterviewQuestions, draftResume } from './services/geminiService';
import { AppStep, QuestionAnswer } from './types';
import { FileText, Sparkles } from 'lucide-react';

function App() {
  const [step, setStep] = useState<AppStep>(AppStep.ROLE_INPUT);
  const [targetRole, setTargetRole] = useState('');
  const [questions, setQuestions] = useState<string[]>([]);
  const [resumeContent, setResumeContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRoleSubmit = async (role: string) => {
    setTargetRole(role);
    setIsLoading(true);
    try {
      const generatedQuestions = await generateInterviewQuestions(role);
      setQuestions(generatedQuestions);
      setStep(AppStep.ANALYSIS);
    } catch (error) {
      console.error(error);
      alert("Something went wrong generating questions. Please check your API Key configuration.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuestionnaireSubmit = async (qaList: QuestionAnswer[]) => {
    setIsLoading(true);
    try {
      const draft = await draftResume(targetRole, qaList);
      setResumeContent(draft);
      setStep(AppStep.REFINE);
    } catch (error) {
      console.error(error);
      alert("Failed to draft the resume.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRestart = () => {
    if (confirm("Are you sure you want to start over? All data will be lost.")) {
      setStep(AppStep.ROLE_INPUT);
      setTargetRole('');
      setQuestions([]);
      setResumeContent('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Navbar */}
      <header className="no-print bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => step !== AppStep.ROLE_INPUT && handleRestart()}>
            <div className="bg-primary-600 p-1.5 rounded-lg">
              <FileText className="text-white" size={20} />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800">Resume<span className="text-primary-600">Architect</span></span>
          </div>
          
          {step !== AppStep.ROLE_INPUT && (
             <button 
              onClick={handleRestart}
              className="text-sm text-slate-500 hover:text-red-600 font-medium transition-colors"
            >
              Start Over
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center relative w-full">
        {/* Background Decorations */}
        <div className="no-print absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-200/20 rounded-full blur-3xl -translate-y-1/2" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl translate-y-1/2" />
        </div>

        <div className="relative z-10 w-full h-full flex flex-col">
          {step === AppStep.ROLE_INPUT && (
            <RoleSelection onRoleSubmit={handleRoleSubmit} isLoading={isLoading} />
          )}

          {step === AppStep.ANALYSIS && (
            <Questionnaire 
              questions={questions} 
              targetRole={targetRole} 
              onSubmit={handleQuestionnaireSubmit}
              isLoading={isLoading}
            />
          )}

          {step === AppStep.REFINE && (
            <ResumePreview 
              resumeContent={resumeContent} 
              onUpdate={setResumeContent} 
            />
          )}
        </div>
      </main>

      {/* Loading Overlay (Global) */}
      {isLoading && step === AppStep.ANALYSIS && (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center animate-in fade-in duration-200">
           <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mb-4" />
           <p className="text-slate-600 font-medium animate-pulse flex items-center">
             <Sparkles className="mr-2 text-primary-500" size={20} />
             Drafting your masterpiece...
           </p>
        </div>
      )}
    </div>
  );
}

export default App;