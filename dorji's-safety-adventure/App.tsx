
import React, { useState, useEffect, useCallback, useRef } from 'react';
import GameCanvas from './components/GameCanvas';
import UIOverlay from './components/UIOverlay';
import ScenarioModal from './components/ScenarioModal';
import RotationOverlay from './components/RotationOverlay';
import { Scenario, NPC } from './types';
import { SCENARIOS } from './constants';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'paused' | 'scenario' | 'gameover' | 'win'>('start');
  const [currentScenario, setCurrentScenario] = useState<Scenario | null>(null);
  const [activeNpcId, setActiveNpcId] = useState<string | null>(null);
  const [integrity, setIntegrity] = useState(100);
  const [score, setScore] = useState(0);
  const [isLandscape, setIsLandscape] = useState(true);
  const [feedback, setFeedback] = useState<{ text: string; isCorrect: boolean } | null>(null);

  // Check orientation
  useEffect(() => {
    const checkOrientation = () => {
      setIsLandscape(window.innerWidth > window.innerHeight);
    };
    checkOrientation();
    window.addEventListener('resize', checkOrientation);
    return () => window.removeEventListener('resize', checkOrientation);
  }, []);

  const handleScenarioTrigger = useCallback((npc: NPC) => {
    const scenario = SCENARIOS.find(s => s.id === npc.scenarioId);
    if (scenario && !npc.interacted) {
      setCurrentScenario(scenario);
      setActiveNpcId(npc.id);
      setGameState('scenario');
    }
  }, []);

  const handleScenarioChoice = (isCorrect: boolean, feedbackText: string) => {
    setFeedback({ text: feedbackText, isCorrect });
    if (isCorrect) {
      setScore(s => s + 20);
      setIntegrity(i => Math.min(100, i + 10));
    } else {
      setIntegrity(i => Math.max(0, i - 20));
    }
  };

  const closeScenario = () => {
    setGameState('playing');
    setCurrentScenario(null);
    setFeedback(null);
    if (integrity <= 0) {
      setGameState('gameover');
    } else if (score >= 100) {
      setGameState('win');
    }
  };

  const restartGame = () => {
    setGameState('playing');
    setIntegrity(100);
    setScore(0);
    setCurrentScenario(null);
    setActiveNpcId(null);
  };

  return (
    <div className="relative w-full h-screen bg-sky-900 overflow-hidden select-none">
      {!isLandscape && <RotationOverlay />}

      <GameCanvas 
        gameState={gameState} 
        onScenarioTrigger={handleScenarioTrigger}
        activeNpcId={activeNpcId}
        integrity={integrity}
        setIntegrity={setIntegrity}
      />

      <UIOverlay 
        integrity={integrity} 
        score={score} 
        gameState={gameState} 
        onStart={() => setGameState('playing')}
      />

      {gameState === 'scenario' && currentScenario && (
        <ScenarioModal 
          scenario={currentScenario} 
          onChoice={handleScenarioChoice}
          feedback={feedback}
          onClose={closeScenario}
        />
      )}

      {(gameState === 'gameover' || gameState === 'win') && (
        <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-50 text-white text-center p-6">
          <div className="bg-white rounded-3xl p-8 max-w-md text-sky-900">
            <h2 className="text-4xl font-bold mb-4">
              {gameState === 'win' ? 'Tashi Delek!' : 'Try Again!'}
            </h2>
            <p className="text-xl mb-6">
              {gameState === 'win' 
                ? 'You learned all about body safety! Dorji is glowing with integrity.' 
                : 'Body safety is important. Remember to listen to Warning Signs!'}
            </p>
            <button 
              onClick={restartGame}
              className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-4 px-8 rounded-full text-2xl transition-transform active:scale-95 shadow-lg"
            >
              Play Again
            </button>
          </div>
        </div>
      )}

      {gameState === 'start' && (
        <div className="absolute inset-0 bg-sky-600 flex items-center justify-center z-40 text-white p-6">
          <div className="text-center max-w-2xl">
            <h1 className="text-5xl font-black mb-4 tracking-tight">DORJI'S SAFETY ADVENTURE</h1>
            <div className="bg-white/20 p-6 rounded-2xl mb-8">
              <p className="text-xl leading-relaxed">
                Help Dorji the Slime navigate the islands of Bhutan! <br/>
                Meet friends and learn about <b>Safe Touches</b> vs <b>Warning Signs</b>.
              </p>
            </div>
            <button 
              onClick={() => setGameState('playing')}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-black py-5 px-12 rounded-full text-3xl transition-all shadow-[0_8px_0_rgb(5,150,105)] active:translate-y-2 active:shadow-none"
            >
              START ADVENTURE
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
