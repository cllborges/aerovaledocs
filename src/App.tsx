import React, { useState } from 'react';
import BootScreen from './components/BootScreen';
import TerminalScreen from './components/TerminalScreen';
import FloorScreen from './components/FloorScreen';
import BossModal from './components/BossModal';
import GameOverScreen from './components/GameOverScreen';
import VictoryScreen from './components/VictoryScreen';
import { DOCUMENTS, Document, Sector } from './data';

type GameState = 'boot' | 'terminal' | 'floor' | 'gameover' | 'victory';

const shuffle = (array: any[]) => {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>('boot');
  const [lives, setLives] = useState(4);
  const [bossModalData, setBossModalData] = useState<{ doc: Document, wrongSector: Sector } | null>(null);
  const [shuffledDocs, setShuffledDocs] = useState<Document[]>([]);

  const handleStart = () => {
    setShuffledDocs(shuffle(DOCUMENTS));
    setGameState('terminal');
    setLives(4);
  };

  const handleTerminalComplete = () => {
    setGameState('floor');
  };

  const handleFloorError = (doc: Document, wrongSector: Sector) => {
    setBossModalData({ doc, wrongSector });
  };

  const handleAcknowledgeError = () => {
    setBossModalData(null);
    const newLives = lives - 1;
    setLives(newLives);
    if (newLives <= 0) {
      setGameState('gameover');
    }
  };

  const handleFloorComplete = () => {
    setGameState('victory');
  };

  return (
    <div className="h-full w-full relative">
      <div className="absolute inset-0 z-50 pointer-events-none" style={{ background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 2px, 3px 100%', mixBlendMode: 'overlay', opacity: 0.4 }}></div>
      
      {gameState === 'boot' && <BootScreen onStart={handleStart} />}
      {gameState === 'terminal' && <TerminalScreen documents={shuffledDocs} onComplete={handleTerminalComplete} />}
      {gameState === 'floor' && (
        <>
          <FloorScreen 
            documents={shuffledDocs} 
            onComplete={handleFloorComplete} 
            onError={handleFloorError} 
            lives={lives} 
          />
          {bossModalData && (
            <BossModal 
              doc={bossModalData.doc} 
              wrongSector={bossModalData.wrongSector} 
              onAcknowledge={handleAcknowledgeError} 
            />
          )}
        </>
      )}
      {gameState === 'gameover' && <GameOverScreen onRestart={handleStart} />}
      {gameState === 'victory' && <VictoryScreen onRestart={handleStart} />}
    </div>
  );
}
