import React from 'react';

export default function GameOverScreen({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="relative flex flex-col h-full w-full bg-[#050505] overflow-hidden animate-[flicker_0.15s_infinite]">
      <div className="flex-1 flex items-center justify-center p-4 md:p-8 relative">
        <div className="relative z-10 w-full max-w-3xl border-2 border-[#FF0033] bg-[#050505] shadow-[0_0_50px_-10px_rgba(255,0,51,0.5)] p-1">
          <div className="border border-[#FF0033]/50 p-6 md:p-12 flex flex-col gap-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-[#FF0033] animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-[#FF0033] animate-pulse"></div>
            <div className="flex flex-col gap-4 text-center">
              <div className="inline-flex justify-center mb-2">
                <span className="material-symbols-outlined text-[#FF0033] text-6xl md:text-8xl animate-pulse-fast">gpp_bad</span>
              </div>
              <h1 className="font-arcade text-3xl md:text-5xl text-[#FF0033] leading-tight tracking-tighter">
                GAME OVER
              </h1>
              <p className="font-mono text-xl md:text-2xl text-white mt-2 border-l-4 border-[#FF0033] pl-4 bg-[#FF0033]/10 py-2 inline-block mx-auto">
                CRITICAL_ERROR: TOO MANY MISTAKES
              </p>
            </div>
            <div className="bg-black/80 border border-primary/30 p-4 font-mono text-lg md:text-xl text-primary/90 shadow-inner min-h-[160px] flex flex-col gap-2 relative">
              <div className="flex justify-between border-b border-primary/20 pb-2 mb-2">
                <span>&gt; DIAGNOSTIC_TOOL_V1.0</span>
                <span className="animate-pulse">_</span>
              </div>
              <div className="space-y-1">
                <p className="text-[#FF0033]">&gt; FATAL_EXCEPTION_OCCURRED</p>
                <p>&gt; USER_LIVES: <span className="text-white">0</span></p>
                <p>&gt; DOCS_LOST: <span className="text-white">UNRECOVERABLE</span></p>
                <p className="mt-4 animate-pulse">&gt; WAITING_FOR_MANUAL_RESET...</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-6 mt-4">
              <button onClick={onRestart} className="group relative px-8 py-4 bg-[#FF0033] hover:bg-red-600 transition-colors duration-100 border-2 border-transparent hover:border-white shadow-[0_0_20px_rgba(255,0,51,0.6)] active:scale-95">
                <span className="relative flex items-center gap-3 font-mono text-white text-sm md:text-base uppercase tracking-widest font-bold">
                  <span className="material-symbols-outlined text-xl">restart_alt</span>
                  Initialize Reboot Sequence
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
