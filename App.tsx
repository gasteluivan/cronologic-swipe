import React, { useState, useCallback } from 'react';
import { CameraView } from './components/CameraView';
import { ThemeSelector } from './components/ThemeSelector';
import { ResultView } from './components/ResultView';
import { LoadingOverlay } from './components/LoadingOverlay';
import { AppState, Theme, CapturedImage } from './types';
import { THEMES } from './constants';
import { generateTransformedImage, analyzeGroupStructure } from './services/geminiService';
import { Wand2 } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('camera');
  const [capturedImage, setCapturedImage] = useState<CapturedImage | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<Theme | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [processingStatus, setProcessingStatus] = useState<string>('');

  const handleCapture = useCallback((imageSrc: string) => {
    setCapturedImage({ src: imageSrc });
    setAppState('theme-selection');
  }, []);

  const handleThemeSelect = useCallback(async (theme: Theme) => {
    if (!capturedImage) return;
    
    setSelectedTheme(theme);
    setAppState('processing');
    setError(null);

    try {
      // Step 1: Analyze Image
      setProcessingStatus('Scanning faces & demographics...');
      const analysis = await analyzeGroupStructure(capturedImage.src);
      
      // Step 2: Generate Image
      setProcessingStatus('Generating 8K hyper-realistic scene...');
      const result = await generateTransformedImage(capturedImage.src, theme, analysis);
      
      if (result) {
        setGeneratedImage(result);
        setAppState('result');
      } else {
        setError('Failed to generate image. Please try again.');
        setAppState('theme-selection');
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
      setAppState('theme-selection');
    } finally {
      setProcessingStatus('');
    }
  }, [capturedImage]);

  const handleRetake = useCallback(() => {
    setAppState('camera');
    setCapturedImage(null);
    setGeneratedImage(null);
    setSelectedTheme(null);
    setError(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-white p-4 overflow-hidden">
      
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-10 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-2">
          <Wand2 className="w-8 h-8 text-cyan-400" />
          <h1 className="text-2xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
            CHRONOLENS
          </h1>
        </div>
        <div className="text-sm text-slate-400 hidden sm:block">
          AI Powered Studio
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-6xl flex-1 flex flex-col items-center justify-center mt-16 mb-8">
        
        {appState === 'camera' && (
          <CameraView onCapture={handleCapture} />
        )}

        {appState === 'theme-selection' && (
          <ThemeSelector 
            themes={THEMES} 
            onSelect={handleThemeSelect} 
            onBack={handleRetake} 
            imagePreview={capturedImage?.src}
          />
        )}

        {appState === 'processing' && (
          <LoadingOverlay theme={selectedTheme} message={processingStatus} />
        )}

        {appState === 'result' && generatedImage && (
          <ResultView 
            imageUrl={generatedImage} 
            onRetake={handleRetake}
            theme={selectedTheme}
          />
        )}

        {error && (
          <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 bg-red-500/90 text-white px-6 py-3 rounded-lg shadow-xl backdrop-blur-sm z-50 flex items-center gap-2">
             <span>⚠️ {error}</span>
             <button onClick={() => setError(null)} className="ml-2 underline">Dismiss</button>
          </div>
        )}

      </main>
      
      {/* Footer */}
      <footer className="text-center text-slate-600 text-xs pb-4">
        Powered by Google Gemini Nano Banana • 8K Ultra-Realistic Engine
      </footer>

    </div>
  );
};

export default App;