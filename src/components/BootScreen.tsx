import React from 'react';

export default function BootScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="relative flex flex-col h-full w-full justify-between p-8 md:p-12 border-[16px] border-[#1a1a1a] rounded-xl bg-background-dark overflow-hidden shadow-[inset_0_0_100px_rgba(0,0,0,0.9)]" onClick={onStart}>
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#06f9f9 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="relative z-10 w-full flex flex-col gap-4">
        <div className="w-full bg-primary/10 border-y border-primary/30 py-2 overflow-hidden relative">
          <div className="whitespace-nowrap animate-marquee text-primary font-bold tracking-widest text-sm md:text-base text-glow">
            TOP AGENT: J.DOE - 99999 PTS &nbsp;&nbsp;&gt;&gt;&nbsp;&nbsp; AGENT: K.LEE - 98500 PTS &nbsp;&nbsp;&gt;&gt;&nbsp;&nbsp; AGENT: M.SCOTT - 97200 PTS
          </div>
        </div>
        <div className="flex justify-between text-xs text-primary/60 font-mono px-2 uppercase tracking-wider">
          <span>VRAM: OK [32GB]</span>
          <span>SYS.TEMP: 34°C</span>
          <span>NET: CONNECTED</span>
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center flex-grow py-12 group cursor-pointer">
        <div className="relative mb-8 md:mb-12">
          <div className="absolute inset-0 border-2 border-primary/30 rounded-full scale-150 animate-pulse-fast"></div>
          <div className="absolute inset-0 border border-primary/10 rounded-full scale-[1.8]"></div>
          <span className="material-symbols-outlined text-[80px] md:text-[120px] text-primary animate-[spin_3s_linear_infinite] text-glow-strong filter drop-shadow-[0_0_15px_rgba(6,249,249,0.8)]">
            cyclone
          </span>
        </div>
        <div className="text-center space-y-2">
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-white text-glow-strong">
            AEROVALE <span className="text-primary inline-flex items-center align-middle mx-2 relative">DOCS</span>
          </h1>
          <div className="h-1 w-32 md:w-64 bg-primary mx-auto my-6 shadow-[0_0_10px_#06f9f9]"></div>
          <p className="text-primary/80 tracking-[0.3em] text-sm md:text-xl font-medium uppercase text-glow">
            Classification Protocol v2.0
          </p>
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 pb-8">
        <button className="group relative px-8 py-4 bg-transparent overflow-hidden transition-all duration-300 hover:scale-105 active:scale-95">
          <div className="absolute inset-0 border-2 border-primary opacity-50 box-glow rounded-sm"></div>
          <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary"></div>
          <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-primary"></div>
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-primary"></div>
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-primary"></div>
          <span className="relative z-10 text-lg md:text-2xl font-bold text-primary animate-pulse-fast tracking-widest text-glow uppercase">
            [ Insert Coin or Click to Start ]
          </span>
        </button>
        <div className="text-center space-y-1 opacity-50">
          <p className="text-[10px] md:text-xs text-slate-400 font-mono">
            © 2026 AEROVALE SYSTEMS // TERMINAL ID: 8X-99
          </p>
        </div>
      </div>
    </div>
  );
}
