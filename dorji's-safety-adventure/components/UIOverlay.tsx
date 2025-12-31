
import React from 'react';

interface UIOverlayProps {
  integrity: number;
  score: number;
  gameState: string;
  onStart: () => void;
}

const UIOverlay: React.FC<UIOverlayProps> = ({ integrity, score, gameState, onStart }) => {
  const handleTouchStart = (key: 'left' | 'right' | 'jump', e: React.TouchEvent) => {
    e.preventDefault();
    if ((window as any).setTouchInput) (window as any).setTouchInput(key, true);
  };

  const handleTouchEnd = (key: 'left' | 'right' | 'jump', e: React.TouchEvent) => {
    e.preventDefault();
    if ((window as any).setTouchInput) (window as any).setTouchInput(key, false);
  };

  if (gameState === 'start') return null;

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4 md:p-8">
      {/* HUD Top */}
      <div className="flex justify-between items-start">
        <div className="bg-white/95 p-3 md:p-4 rounded-3xl shadow-2xl w-48 md:w-72 border-4 border-sky-500">
          <div className="flex justify-between items-center mb-2 px-1">
            <div className="flex items-center gap-2">
              <i className="fas fa-heart text-rose-500 text-lg animate-pulse"></i>
              <span className="font-black text-sky-900 text-xs md:text-sm uppercase tracking-wider">Integrity</span>
            </div>
            <span className="font-black text-sky-600 text-sm">{integrity}%</span>
          </div>
          <div className="h-4 w-full bg-slate-200 rounded-full overflow-hidden p-1 shadow-inner">
            <div 
              className={`h-full rounded-full transition-all duration-700 ${integrity > 50 ? 'bg-gradient-to-r from-emerald-400 to-emerald-600' : 'bg-gradient-to-r from-rose-400 to-rose-600'}`}
              style={{ width: `${integrity}%` }}
            />
          </div>
        </div>

        <div className="bg-white/95 p-3 md:p-4 rounded-3xl shadow-2xl border-4 border-yellow-400">
          <div className="flex items-center gap-3 px-2">
            <i className="fas fa-sun text-yellow-500 text-2xl animate-spin-slow"></i>
            <span className="font-black text-sky-900 text-2xl md:text-4xl tracking-tighter">{score}</span>
          </div>
        </div>
      </div>

      {/* Mobile Controls */}
      <div className="flex justify-between items-end pointer-events-auto pb-4">
        <div className="flex gap-4">
          <button 
            onTouchStart={(e) => handleTouchStart('left', e)}
            onTouchEnd={(e) => handleTouchEnd('left', e)}
            className="w-20 h-20 md:w-28 md:h-28 bg-sky-500/90 rounded-3xl border-b-[10px] border-sky-800 active:translate-y-2 active:border-b-0 flex items-center justify-center text-white text-4xl shadow-2xl transition-all"
          >
            <i className="fas fa-chevron-left"></i>
          </button>
          <button 
            onTouchStart={(e) => handleTouchStart('right', e)}
            onTouchEnd={(e) => handleTouchEnd('right', e)}
            className="w-20 h-20 md:w-28 md:h-28 bg-sky-500/90 rounded-3xl border-b-[10px] border-sky-800 active:translate-y-2 active:border-b-0 flex items-center justify-center text-white text-4xl shadow-2xl transition-all"
          >
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>

        <button 
          onTouchStart={(e) => handleTouchStart('jump', e)}
          onTouchEnd={(e) => handleTouchEnd('jump', e)}
          className="w-28 h-28 md:w-36 md:h-36 bg-orange-500/90 rounded-full border-b-[12px] border-orange-800 active:translate-y-2 active:border-b-0 flex items-center justify-center text-white text-2xl md:text-3xl font-black shadow-2xl transition-all uppercase tracking-tighter"
        >
          Jump
        </button>
      </div>
    </div>
  );
};

export default UIOverlay;
