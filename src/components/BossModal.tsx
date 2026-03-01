import React from 'react';
import { Document, Sector, SECTORS } from '../data';

export default function BossModal({ 
  doc, 
  wrongSector, 
  onAcknowledge 
}: { 
  doc: Document, 
  wrongSector: Sector, 
  onAcknowledge: () => void 
}) {
  const correctSector = SECTORS.find(s => s.id === doc.type);

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4 md:p-10 bg-black/80 backdrop-blur-sm animate-[flicker_0.15s_infinite]">
      <div className="w-full max-w-5xl bg-[#081212] border-4 border-primary shadow-[0_0_40px_rgba(6,249,249,0.3)] rounded-lg overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
        <div className="w-full md:w-1/2 bg-gradient-to-br from-[#0f2323] to-black relative flex flex-col justify-end overflow-hidden border-b-4 md:border-b-0 md:border-r-4 border-primary/30">
          <div className="relative z-10 w-full h-[300px] md:h-full flex items-end justify-center">
            <img alt="Executive" className="h-full object-cover object-top filter contrast-125 brightness-75 sepia-[.3] hue-rotate-[170deg] scale-110 translate-y-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUkQ5nKtSW9w8RXxZT9Fd72_deOQfeGTNFovMVXbk30vMP3v1ol3tBporx1K2XPEEDqdH5rthPjo2mFUW1QJi-0orQCtxTm0yHQ8Mp1lpnoqZN0jwEjFyZsZ47V16VgwDfAVk-YPTP26EIuaccnEFIuSDaqHYm2j39PX72xsprEFkTgTORktuULUzYneCwpukIVxBIFFNZVycm9lHW0vG5ZVwcsnygsRk549sI0_NRYfQZrSFGGVMVqqgmy8Muc1I7wGJ7ntuwPrRH"/>
            <div className="absolute inset-0 bg-gradient-to-t from-[#081212] via-transparent to-transparent"></div>
          </div>
          <div className="absolute bottom-4 left-4 bg-[#ff0033] text-black px-3 py-1 text-sm font-bold uppercase tracking-widest shadow-[4px_4px_0px_rgba(0,0,0,1)] rotate-[-2deg]">
            Director H. Ford
          </div>
        </div>
        <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-between bg-[#081212]">
          <div className="mb-6 border-b border-primary/30 pb-4">
            <div className="flex items-center gap-3 mb-1 text-[#ff0033]">
              <span className="material-symbols-outlined animate-pulse">warning</span>
              <span className="text-xs font-bold tracking-[0.2em] uppercase">Protocol Violation</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold uppercase leading-none tracking-tight text-white">
              ADVERTÊNCIA
            </h1>
          </div>
          <div className="relative bg-white text-black p-6 rounded-sm mb-8 shadow-[8px_8px_0px_#273a3a]">
            <p className="font-bold text-lg md:text-xl leading-snug uppercase font-display">
              "SETOR ERRADO, CADETE! {doc.name} pertence ao setor {doc.type}! Preste atenção no conteúdo!"
            </p>
          </div>
          <div className="flex-1 bg-black/40 border border-[#273a3a] p-4 rounded mb-8 font-mono text-sm space-y-3 relative overflow-hidden">
            <div className="flex justify-between items-start border-b border-[#273a3a] pb-2">
              <span className="text-slate-400">ITEM_ID:</span>
              <span className="text-primary">{doc.name}</span>
            </div>
            <div className="flex justify-between items-start">
              <span className="text-slate-400">TARGET_LOC:</span>
              <span className="text-[#ff0033] line-through decoration-2 decoration-[#ff0033]">{wrongSector}</span>
            </div>
            <div className="flex justify-between items-start">
              <span className="text-slate-400">CORRECT_LOC:</span>
              <span className="text-primary font-bold animate-pulse">{doc.type}</span>
            </div>
            <div className="mt-4 text-xs text-slate-500 italic">
              &gt;&gt; REASON: {correctSector?.desc}
            </div>
          </div>
          <button onClick={onAcknowledge} className="group w-full relative overflow-hidden bg-transparent hover:bg-[#ff0033]/10 border-2 border-[#ff0033] text-[#ff0033] hover:text-white transition-colors duration-200 h-14 rounded uppercase font-bold tracking-widest text-lg flex items-center justify-center gap-3 shadow-[0_0_15px_rgba(255,0,51,0.2)] hover:shadow-[0_0_25px_rgba(255,0,51,0.6)]">
            <span className="absolute inset-0 w-full h-full bg-[#ff0033] opacity-0 group-hover:opacity-100 transition-opacity duration-200"></span>
            <span className="relative z-10 flex items-center gap-2 animate-pulse-fast">
              <span className="material-symbols-outlined text-2xl">restart_alt</span>
              ACKNOWLEDGE & RETRY
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
