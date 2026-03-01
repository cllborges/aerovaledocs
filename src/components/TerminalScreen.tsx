import React, { useState } from 'react';
import { Document, SECTORS, Sector } from '../data';

export default function TerminalScreen({ documents, onComplete }: { documents: Document[], onComplete: () => void }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const currentDoc = documents[currentIndex];

  const handleClassify = (sector: Sector) => {
    if (sector === currentDoc.type) {
      setErrorMsg(null);
      setScore(s => s + 100);
      if (currentIndex + 1 < documents.length) {
        setCurrentIndex(currentIndex + 1);
      } else {
        onComplete();
      }
    } else {
      const correctSector = SECTORS.find(s => s.id === currentDoc.type);
      setErrorMsg(`ERRO: Este documento pertence ao setor ${currentDoc.type}. Motivo: ${correctSector?.desc}`);
      setScore(s => Math.max(0, s - 50));
    }
  };

  return (
    <div className="relative z-10 flex flex-col h-full p-4 lg:p-8 gap-6 max-w-[1400px] mx-auto w-full">
      <header className="flex items-center justify-between border-b-2 border-primary/30 bg-surface-dark/80 px-6 py-4 rounded-lg box-glow backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-primary/20 rounded flex items-center justify-center border border-primary text-primary animate-pulse-fast">
            <span className="material-symbols-outlined text-[28px]">terminal</span>
          </div>
          <div>
            <h1 className="text-primary text-xl font-bold tracking-widest text-glow uppercase">Aerovale Terminal <span className="text-xs align-top opacity-70">v2.1</span></h1>
            <div className="flex items-center gap-2 text-xs text-primary/70 font-mono">
              <span className="w-2 h-2 rounded-full bg-primary animate-blink"></span>
              <span>SYSTEM ONLINE</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-primary/60 font-bold tracking-wider">SCORE</span>
            <span className="text-xl font-bold text-white font-mono tracking-widest text-glow">{score.toString().padStart(6, '0')}</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] text-primary/60 font-bold tracking-wider">PROGRESS</span>
            <span className="text-xl font-bold text-white font-mono tracking-widest text-glow">{currentIndex + 1}/{documents.length}</span>
          </div>
        </div>
      </header>

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 h-full min-h-0">
        <div className="lg:col-span-7 flex flex-col gap-4 min-h-0">
          <div className="flex-1 bg-terminal-black border-2 border-primary/50 rounded-lg p-6 relative overflow-hidden box-glow flex flex-col">
            <div className="flex justify-between items-center border-b border-primary/20 pb-2 mb-6">
              <span className="text-primary/60 font-mono text-sm tracking-widest">/// INCOMING_TRANSMISSION</span>
              <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded border border-primary/20">PRIORITY: HIGH</span>
            </div>
            
            <div className="flex-1 flex flex-col items-center justify-center gap-8 relative z-10">
              <div className="relative group">
                <div className="absolute -inset-4 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/10 transition-all duration-500"></div>
                <div className="w-48 h-48 border border-primary/30 bg-primary/5 rounded flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(rgba(6, 249, 249, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 249, 249, 0.1) 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                  <span className="material-symbols-outlined text-[80px] text-primary animate-pulse-fast drop-shadow-[0_0_15px_rgba(6,249,249,0.6)]">description</span>
                  <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary"></div>
                  <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-primary"></div>
                  <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-primary"></div>
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary"></div>
                </div>
              </div>

              <div className="w-full max-w-lg">
                <div className="font-mono text-lg text-primary leading-relaxed text-glow">
                  <span className="opacity-50 mr-2">&gt;</span>DOC #{currentDoc.id.toString().padStart(3, '0')}: {currentDoc.name.toUpperCase()}<br/>
                  <span className="opacity-50 mr-2">&gt;</span>STATUS: <span className="bg-primary text-black px-1">UNSORTED</span><span className="animate-blink inline-block w-2.5 h-5 bg-primary align-middle ml-1"></span>
                </div>
                {errorMsg && (
                  <div className="mt-4 p-3 bg-red-500/20 border border-red-500 text-red-400 font-mono text-sm">
                    {errorMsg}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col h-full min-h-0">
          <div className="bg-surface-dark border-2 border-primary/20 rounded-lg p-6 h-full flex flex-col gap-4 box-glow relative">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary text-lg">grid_view</span>
              <h2 className="text-primary font-bold tracking-widest uppercase text-sm">Target Sector</h2>
            </div>
            
            <div className="grid grid-rows-5 gap-3 flex-1">
              {SECTORS.map(sector => (
                <button 
                  key={sector.id}
                  onClick={() => handleClassify(sector.id)}
                  className="group relative overflow-hidden rounded border-2 border-primary/30 bg-background-dark hover:bg-primary hover:border-primary transition-all duration-100 active:scale-[0.98] flex items-center px-6"
                >
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary/50 group-hover:bg-black transition-colors"></div>
                  <div className="flex items-center justify-between w-full pl-4">
                    <div className="flex flex-col items-start">
                      <span className="text-2xl font-bold text-primary group-hover:text-black font-display tracking-tight text-glow group-hover:text-shadow-none">{sector.code}</span>
                      <span className="text-[10px] uppercase tracking-widest text-primary/60 group-hover:text-black/70">{sector.id}</span>
                    </div>
                    <span className="material-symbols-outlined text-primary/40 group-hover:text-black text-3xl">{sector.icon}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
