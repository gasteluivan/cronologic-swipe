import React, { useRef, useCallback, useState } from 'react';
import Webcam from 'react-webcam';
import { Camera, Users } from 'lucide-react';

interface CameraViewProps {
  onCapture: (imageSrc: string) => void;
}

export const CameraView: React.FC<CameraViewProps> = ({ onCapture }) => {
  const webcamRef = useRef<Webcam>(null);
  const [isReady, setIsReady] = useState(false);

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc) {
      onCapture(imageSrc);
    }
  }, [webcamRef, onCapture]);

  const videoConstraints = {
    width: 1920,
    height: 1080,
    facingMode: "user"
  };

  return (
    <div className="flex flex-col items-center w-full max-w-4xl animate-fade-in">
      <div className="relative w-full aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800 group">
        
        {/* Loading State */}
        {!isReady && (
          <div className="absolute inset-0 flex items-center justify-center text-slate-500">
            <Camera className="w-12 h-12 animate-pulse" />
          </div>
        )}

        <Webcam
          audio={false}
          ref={webcamRef}
          screenshotFormat="image/jpeg"
          videoConstraints={videoConstraints}
          onUserMedia={() => setIsReady(true)}
          className={`w-full h-full object-cover transition-opacity duration-700 ${isReady ? 'opacity-100' : 'opacity-0'}`}
          mirrored={true}
        />
        
        {/* Overlay Grid for Composition */}
        <div className="absolute inset-0 pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity">
            <div className="w-full h-full border-2 border-white/10 grid grid-cols-3 grid-rows-3">
                <div className="border-r border-white/10"></div>
                <div className="border-r border-white/10"></div>
                <div></div>
                <div className="border-r border-white/10 border-t border-white/10"></div>
                <div className="border-r border-white/10 border-t border-white/10"></div>
                <div className="border-t border-white/10"></div>
                <div className="border-r border-white/10 border-t border-white/10"></div>
                <div className="border-r border-white/10 border-t border-white/10"></div>
                <div className="border-t border-white/10"></div>
            </div>
        </div>

        {/* Capture Button Overlay */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center z-20">
             <button
                onClick={capture}
                disabled={!isReady}
                className="group relative flex items-center justify-center"
             >
                <div className="w-20 h-20 rounded-full border-4 border-white/30 group-hover:border-white/80 transition-all duration-300"></div>
                <div className="absolute w-16 h-16 bg-white rounded-full group-hover:scale-90 transition-transform duration-200"></div>
                <Camera className="absolute w-8 h-8 text-slate-900 z-10" />
             </button>
        </div>
      </div>
      
      <div className="mt-6 text-center">
        <h2 className="text-2xl font-bold mb-2">Take a Group Photo</h2>
        <p className="text-slate-400 max-w-md mx-auto">
          Gather everyone in the frame. The AI will detect all faces and transform them.
          <br/>
          <span className="text-xs flex items-center justify-center gap-1 mt-2 text-cyan-500">
            <Users size={12} /> Supports any number of people
          </span>
        </p>
      </div>
    </div>
  );
};