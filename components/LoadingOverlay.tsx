import React from 'react';
import { Theme } from '../types';
import { Sparkles } from 'lucide-react';

interface LoadingOverlayProps {
  theme: Theme | null;
  message?: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ theme, message }) => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md animate-fade-in">
      <div className="relative">
        <div className="w-32 h-32 rounded-full border-t-4 border-r-4 border-cyan-500 animate-spin blur-sm"></div>
        <div className="absolute inset-0 w-32 h-32 rounded-full border-t-4 border-r-4 border-cyan-400 animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles className="w-10 h-10 text-cyan-300 animate-pulse" />
        </div>
      </div>
      
      <h2 className="mt-8 text-3xl font-bold text-white brand-font tracking-widest animate-pulse">
        PROCESSING
      </h2>
      
      <p className="mt-4 text-xl text-cyan-400 font-semibold text-center animate-bounce">
        {message || 'Initializing AI...'}
      </p>
      
      <p className="mt-2 text-slate-500 max-w-md text-center px-4 text-sm">
        Theme: {theme?.title}
      </p>

      <div className="mt-8 w-64 h-1 bg-slate-800 rounded-full overflow-hidden">
        <div className="h-full bg-cyan-500 animate-[loading_2s_ease-in-out_infinite] w-full origin-left transform scale-x-0"></div>
      </div>
      
      <style>{`
        @keyframes loading {
            0% { transform: scaleX(0); transform-origin: left; }
            50% { transform: scaleX(1); transform-origin: left; }
            51% { transform: scaleX(1); transform-origin: right; }
            100% { transform: scaleX(0); transform-origin: right; }
        }
      `}</style>
    </div>
  );
};