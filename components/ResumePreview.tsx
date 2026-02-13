import React, { useState, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { Download, Edit2, RefreshCw, Check, Printer } from 'lucide-react';
import { refineResume } from '../services/geminiService';

interface ResumePreviewProps {
  resumeContent: string;
  onUpdate: (newContent: string) => void;
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ resumeContent, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [refineInstruction, setRefineInstruction] = useState('');
  const [showRefineInput, setShowRefineInput] = useState(false);
  const [editedContent, setEditedContent] = useState(resumeContent);
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleSaveEdit = () => {
    onUpdate(editedContent);
    setIsEditing(false);
  };

  const handleRefine = async () => {
    if (!refineInstruction.trim()) return;
    setIsRefining(true);
    try {
      const refined = await refineResume(resumeContent, refineInstruction);
      onUpdate(refined);
      setEditedContent(refined);
      setRefineInstruction('');
      setShowRefineInput(false);
    } catch (e) {
      alert("Failed to refine. Please try again.");
    } finally {
      setIsRefining(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-4 lg:p-8">
      {/* Toolbar - Hidden when printing */}
      <div className="no-print mb-6 bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-wrap gap-4 justify-between items-center sticky top-4 z-10">
        <h2 className="text-xl font-bold text-slate-800">Resume Draft</h2>
        
        <div className="flex flex-wrap gap-2">
           <button
            onClick={() => setShowRefineInput(!showRefineInput)}
            className="flex items-center px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          >
            <RefreshCw size={16} className="mr-2" />
            Refine with AI
          </button>
          
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors ${isEditing ? 'bg-green-100 text-green-800' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
          >
            {isEditing ? (
              <span className="flex items-center" onClick={handleSaveEdit}>
                <Check size={16} className="mr-2" /> Done Editing
              </span>
            ) : (
              <span className="flex items-center">
                 <Edit2 size={16} className="mr-2" /> Manual Edit
              </span>
            )}
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center px-4 py-2 text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition-colors shadow-sm"
          >
            <Printer size={16} className="mr-2" />
            Print / Save as PDF
          </button>
        </div>
      </div>

      {/* AI Refine Input */}
      {showRefineInput && (
        <div className="no-print mb-6 bg-primary-50 p-6 rounded-xl border border-primary-100 animate-in slide-in-from-top-2">
          <label className="block text-sm font-semibold text-primary-900 mb-2">
            How should I improve this resume?
          </label>
          <div className="flex gap-2">
            <input 
              type="text" 
              value={refineInstruction}
              onChange={(e) => setRefineInstruction(e.target.value)}
              placeholder="e.g., 'Make the summary more concise', 'Emphasize my Python skills', 'Fix the formatting'"
              className="flex-grow px-4 py-2 rounded-lg border border-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
              onKeyDown={(e) => e.key === 'Enter' && handleRefine()}
            />
            <button 
              onClick={handleRefine}
              disabled={isRefining || !refineInstruction}
              className="bg-primary-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isRefining ? 'Refining...' : 'Apply'}
            </button>
          </div>
        </div>
      )}

      {/* Resume Content */}
      <div 
        ref={printRef}
        className="bg-white shadow-xl rounded-none sm:rounded-sm min-h-[1100px] w-full max-w-[850px] mx-auto p-[40px] sm:p-[60px] print-only text-slate-900"
      >
        {isEditing ? (
          <textarea
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
            className="w-full h-[1000px] p-4 font-mono text-sm border-2 border-slate-200 rounded-lg focus:border-primary-500 outline-none"
          />
        ) : (
          <div className="prose prose-slate max-w-none prose-headings:font-bold prose-h1:text-3xl prose-h1:border-b-2 prose-h1:border-slate-800 prose-h1:pb-2 prose-h1:mb-4 prose-h2:text-xl prose-h2:uppercase prose-h2:tracking-wider prose-h2:border-b prose-h2:border-slate-300 prose-h2:pb-1 prose-h2:mt-6 prose-h2:mb-3 prose-p:my-2 prose-ul:my-2 prose-li:my-1 prose-li:marker:text-slate-500">
            <ReactMarkdown>{resumeContent}</ReactMarkdown>
          </div>
        )}
      </div>
      
      <div className="no-print mt-12 text-center text-slate-400 text-sm pb-8">
        <p>ResumeArchitect AI &copy; 2024</p>
      </div>
    </div>
  );
};

export default ResumePreview;