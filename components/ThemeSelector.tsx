import React from 'react';
import { Theme } from '../types';
import { ArrowLeft } from 'lucide-react';

interface ThemeSelectorProps {
  themes: Theme[];
  onSelect: (theme: Theme) => void;
  onBack: () => void;
  imagePreview?: string;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({ themes, onSelect, onBack, imagePreview }) => {
  return (
    <div className="w-full max-w-6xl animate-fade-in-up">
      <div className="flex items-center gap-4 mb-8">
        <button 
            onClick={onBack}
            className="p-3 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors text-white"
        >
            <ArrowLeft className="w-6 h-6" />
        </button>
        <h2 className="text-3xl font-bold brand-font">Select Your Era</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {themes.map((theme) => (
          <div 
            key={theme.id}
            onClick={() => onSelect(theme)}
            className="group relative cursor-pointer rounded-2xl overflow-hidden aspect-[3/4] border border-slate-700 hover:border-cyan-400 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)]"
          >
            {/* Background Image / Thumbnail */}
            <div className="absolute inset-0 bg-slate-800">
                <img 
                    src={theme.thumbnail} 
                    alt={theme.title} 
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                />
            </div>
            
            {/* Gradient Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-t ${theme.color} opacity-20 group-hover:opacity-40 transition-opacity mix-blend-overlay`}></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-xl font-bold text-white mb-2 tracking-wide brand-font">{theme.title}</h3>
              <p className="text-sm text-slate-300 line-clamp-2 group-hover:text-white transition-colors">
                {theme.description}
              </p>
              <div className="mt-4 w-full py-2 text-center rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold uppercase tracking-wider group-hover:bg-white group-hover:text-black transition-all">
                Select Theme
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Small preview of capture */}
      {imagePreview && (
        <div className="fixed bottom-4 right-4 w-24 h-16 rounded-lg border-2 border-slate-700 overflow-hidden shadow-lg opacity-50 hover:opacity-100 transition-opacity">
            <img src={imagePreview} className="w-full h-full object-cover" alt="Captured" />
        </div>
      )}
    </div>
  );
};