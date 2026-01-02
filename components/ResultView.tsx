import React, { useState } from 'react';
import { Theme } from '../types';
import { Download, RefreshCw, QrCode, Share2, X } from 'lucide-react';
import QRCode from 'react-qr-code';

interface ResultViewProps {
  imageUrl: string;
  onRetake: () => void;
  theme: Theme | null;
}

export const ResultView: React.FC<ResultViewProps> = ({ imageUrl, onRetake, theme }) => {
  const [showQR, setShowQR] = useState(false);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `chronolens-${theme?.id || 'generated'}-${Date.now()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full h-full flex flex-col lg:flex-row gap-8 items-center justify-center animate-fade-in p-4">
      
      {/* Main Image Display */}
      <div className="relative w-full max-w-4xl rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-slate-800 bg-slate-900 group">
        <img 
          src={imageUrl} 
          alt="Generated Masterpiece" 
          className="w-full h-auto max-h-[75vh] object-contain mx-auto"
        />
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full text-xs font-mono border border-white/10 text-cyan-400">
          8K AI GENERATED
        </div>
      </div>

      {/* Controls Sidebar */}
      <div className="flex flex-col gap-4 w-full max-w-sm">
        <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-800 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-white mb-2">{theme?.title}</h3>
            <p className="text-sm text-slate-400 mb-6">Your transformation is complete. The image has been rendered with high-fidelity texture mapping.</p>
            
            <div className="flex flex-col gap-3">
                <button 
                    onClick={handleDownload}
                    className="flex items-center justify-center gap-3 w-full py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-bold transition-all hover:shadow-[0_0_20px_rgba(8,145,178,0.4)]"
                >
                    <Download className="w-5 h-5" />
                    Download 8K Image
                </button>

                <button 
                    onClick={() => setShowQR(true)}
                    className="flex items-center justify-center gap-3 w-full py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-semibold transition-all border border-slate-700"
                >
                    <QrCode className="w-5 h-5" />
                    Get on Mobile
                </button>

                <button 
                    onClick={onRetake}
                    className="flex items-center justify-center gap-3 w-full py-4 bg-transparent hover:bg-white/5 text-slate-400 hover:text-white rounded-xl font-semibold transition-all border border-dashed border-slate-700 hover:border-slate-500 mt-2"
                >
                    <RefreshCw className="w-5 h-5" />
                    Take Another Photo
                </button>
            </div>
        </div>
      </div>

      {/* QR Code Modal */}
      {showQR && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 animate-fade-in">
            <div className="relative bg-white text-black p-8 rounded-3xl max-w-sm w-full text-center shadow-2xl">
                <button 
                    onClick={() => setShowQR(false)}
                    className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                    <X className="w-6 h-6" />
                </button>

                <h3 className="text-2xl font-bold mb-2">Scan to Save</h3>
                <p className="text-gray-500 mb-6 text-sm">
                   Scan this code to "simulate" a transfer. <br/>
                   <span className="text-xs italic text-gray-400">(Note: In a full production app, this would link to a cloud URL. For this demo, please use the Download button.)</span>
                </p>

                <div className="bg-white p-4 rounded-xl border-4 border-black mx-auto inline-block">
                    <QRCode 
                        value={imageUrl.length > 2000 ? "Image too large for QR in demo mode. Please use download." : imageUrl} 
                        size={200}
                        style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                        viewBox={`0 0 256 256`}
                    />
                </div>
                 
                 <div className="mt-6">
                    <button 
                        onClick={() => setShowQR(false)}
                        className="w-full py-3 bg-black text-white rounded-xl font-bold"
                    >
                        Close
                    </button>
                 </div>
            </div>
        </div>
      )}
    </div>
  );
};