import React, { useState } from 'react';
import { ArrowRight, Briefcase } from 'lucide-react';

interface RoleSelectionProps {
  onRoleSubmit: (role: string) => void;
  isLoading: boolean;
}

const RoleSelection: React.FC<RoleSelectionProps> = ({ onRoleSubmit, isLoading }) => {
  const [role, setRole] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (role.trim()) {
      onRoleSubmit(role.trim());
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] w-full max-w-2xl mx-auto px-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 w-full text-center">
        <div className="w-16 h-16 bg-primary-50 text-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <Briefcase size={32} />
        </div>
        
        <h1 className="text-3xl font-bold text-slate-800 mb-3">
          Resume Architect AI
        </h1>
        <p className="text-slate-600 mb-8 text-lg">
          I'm your Senior Career Consultant. Tell me, what role are you aiming for?
        </p>

        <form onSubmit={handleSubmit} className="relative w-full max-w-md mx-auto">
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="e.g. Software Engineer, Marketing Associate..."
            className="w-full px-6 py-4 rounded-xl border-2 border-slate-200 focus:border-primary-500 focus:ring-4 focus:ring-primary-50 outline-none text-lg transition-all"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!role.trim() || isLoading}
            className="absolute right-2 top-2 bottom-2 bg-primary-600 hover:bg-primary-700 text-white px-4 rounded-lg flex items-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <ArrowRight size={20} />
            )}
          </button>
        </form>
        
        <p className="mt-6 text-sm text-slate-400">
          Tailored for fresh graduates and entry-level professionals.
        </p>
      </div>
    </div>
  );
};

export default RoleSelection;