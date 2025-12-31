
import React from 'react';
import { Scenario, TouchType } from '../types';

interface ScenarioModalProps {
  scenario: Scenario & { icon: string; role: string };
  onChoice: (isCorrect: boolean, feedback: string) => void;
  feedback: { text: string; isCorrect: boolean } | null;
  onClose: () => void;
}

const ScenarioModal: React.FC<ScenarioModalProps> = ({ scenario, onChoice, feedback, onClose }) => {
  return (
    <div className="absolute inset-0 bg-sky-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in zoom-in duration-300">
      <div className="bg-white rounded-[2.5rem] p-6 md:p-10 max-w-2xl w-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-8 border-sky-400 relative overflow-hidden">
        {/* Slime decorative elements */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-sky-100 rounded-full opacity-40 blur-2xl"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-sky-50 rounded-full opacity-40 blur-2xl"></div>
        
        {!feedback ? (
          <div className="relative z-10">
            <div className="flex items-center gap-6 mb-8">
              <div 
                className="w-20 h-20 md:w-24 md:h-24 rounded-3xl flex items-center justify-center text-white text-4xl shadow-lg transform rotate-3"
                style={{ backgroundColor: scenario.npcColor }}
              >
                <i className={`fas ${scenario.icon}`}></i>
              </div>
              <div>
                <span className="text-sky-500 font-bold tracking-widest text-sm uppercase">{scenario.role}</span>
                <h2 className="text-3xl md:text-4xl font-black text-sky-900 leading-tight">{scenario.npcName}</h2>
              </div>
            </div>

            <div className="bg-sky-50 p-6 md:p-8 rounded-[2rem] border-4 border-white shadow-inner mb-8">
              <p className="text-xl md:text-2xl text-slate-700 leading-relaxed font-medium italic">
                "{scenario.description}"
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {scenario.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => onChoice(opt.type === TouchType.SAFE, opt.feedback)}
                  className={`py-5 px-6 rounded-2xl text-xl font-extrabold transition-all transform active:scale-95 shadow-lg border-b-8 text-white
                    ${idx === 0 
                      ? 'bg-emerald-500 border-emerald-700 hover:bg-emerald-600' 
                      : 'bg-rose-500 border-rose-700 hover:bg-rose-600'}
                  `}
                >
                  <div className="flex items-center justify-center gap-3">
                    <i className={`fas ${idx === 0 ? 'fa-thumbs-up' : 'fa-hand-paper'}`}></i>
                    {opt.label}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-4 relative z-10 animate-in zoom-in duration-300">
            <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center text-white text-5xl mb-6 shadow-xl
              ${feedback.isCorrect ? 'bg-emerald-500 animate-bounce' : 'bg-rose-500 animate-pulse'}
            `}>
              <i className={`fas ${feedback.isCorrect ? 'fa-star' : 'fa-exclamation-triangle'}`}></i>
            </div>
            
            <h3 className={`text-4xl font-black mb-4 uppercase tracking-tight ${feedback.isCorrect ? 'text-emerald-600' : 'text-rose-600'}`}>
              {feedback.isCorrect ? 'Great Job!' : 'Safety First!'}
            </h3>
            
            <div className="bg-slate-50 p-6 rounded-3xl mb-10 border-2 border-slate-100 shadow-inner">
              <p className="text-xl md:text-2xl text-slate-800 font-medium leading-relaxed">
                {feedback.text}
              </p>
            </div>

            <button
              onClick={onClose}
              className="bg-sky-600 hover:bg-sky-700 text-white font-black py-4 px-16 rounded-full text-2xl transition-all transform active:scale-90 shadow-[0_8px_0_rgb(7,89,133)] border-sky-800"
            >
              GOT IT!
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScenarioModal;
