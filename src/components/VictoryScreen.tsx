import React from 'react';

export default function VictoryScreen({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="relative flex h-full w-full flex-col z-10 animate-[flicker_0.15s_infinite]">
      <div className="flex h-full grow flex-col items-center justify-center p-4 md:p-8">
        <div className="flex flex-col max-w-[800px] w-full bg-surface-dark border-2 border-primary box-glow rounded-sm relative overflow-hidden">
          <div className="flex flex-col items-center pt-8 pb-4 border-b border-primary/30 bg-primary/5">
            <span className="material-symbols-outlined text-primary text-5xl mb-2 animate-[pulse_3s_cubic-bezier(0.4,0,0.6,1)_infinite]">military_tech</span>
            <h1 className="text-primary text-glow tracking-widest text-[32px] md:text-[40px] font-bold leading-tight text-center uppercase">
              Parabéns!
            </h1>
            <p className="text-slate-400 text-sm md:text-base tracking-widest mt-2 uppercase text-center px-4">
              AeroVale Classification Protocol: <span className="text-white font-bold">MASTERED</span>
            </p>
          </div>
          <div className="flex flex-col md:flex-row p-6 gap-8 items-center justify-center min-h-[400px]">
            <div className="flex flex-col items-center justify-center flex-1 w-full">
              <div className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center animate-[float_3s_ease-in-out_infinite]">
                <div className="absolute inset-0 bg-primary/10 rounded-full blur-2xl"></div>
                <div className="w-full h-full bg-contain bg-center bg-no-repeat z-10 drop-shadow-[0_0_15px_rgba(6,249,249,0.5)]" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBlNV0QS0MQtiMPOwm0DItasOtEgYMoartVZid3HHPK6WzB45PB_PlaDCqN3dIFu8EGwjSfK4qlcGTa77SlBmuVjq0fXOzPZ37127iKptSH05jtbG1R4S0wCvDuG0uz0mqfD7itBbWHbSGm-mbH_azIU0cgQWARqQQSMNBL3DeBY3yfAk7aLnLr4dxnjUYuNNtmM7BKrt5XJA-GjEhtpVFyTMK7b1DsnVp6KUaVl2c35DL-5axL02oxmfLvV-qIEuk5NOaTA0e1Mq2b')" }}></div>
              </div>
              <div className="mt-6 text-center">
                <h2 className="text-2xl font-bold text-white tracking-wide">RANK: S-CLASS</h2>
                <p className="text-primary/70 text-sm mt-1">TOP 1% OF AGENTS</p>
              </div>
            </div>
          </div>
          <div className="p-6 bg-black/20 border-t border-primary/20 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button onClick={onRestart} className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-primary/50 text-primary font-bold text-lg uppercase tracking-widest hover:bg-primary/10 hover:border-primary hover:text-white transition-all duration-200 rounded-sm flex items-center justify-center gap-2">
              <span className="material-symbols-outlined">replay</span>
              Restart System
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
