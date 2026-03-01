import React, { useState } from 'react';
import { Document, SECTORS, Sector } from '../data';

export default function FloorScreen({ 
  documents, 
  onComplete, 
  onError,
  lives
}: { 
  documents: Document[], 
  onComplete: () => void,
  onError: (doc: Document, wrongSector: Sector) => void,
  lives: number
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentDoc = documents[currentIndex];

  const handleDeliver = (sector: Sector) => {
    if (sector === currentDoc.type) {
      if (currentIndex + 1 < documents.length) {
        setCurrentIndex(currentIndex + 1);
      } else {
        onComplete();
      }
    } else {
      onError(currentDoc, sector);
    }
  };

  return (
    <div className="flex-1 flex overflow-hidden relative z-10 w-full h-full">
      <aside className="w-80 flex-none bg-surface-dark border-r border-[#273a3a] flex flex-col p-4 gap-4 overflow-y-auto">
        <div className="bg-[#0a1515] border-2 border-primary rounded p-4 shadow-[0_0_15px_rgba(6,249,249,0.1)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-1">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
          </div>
          <h3 className="text-[#9bbbbb] text-xs font-bold uppercase mb-3 tracking-widest border-b border-[#273a3a] pb-2">Priority Delivery</h3>
          <div className="flex items-start gap-4 mb-4">
            <div className="w-16 h-16 bg-[#1f3535] border border-[#273a3a] flex items-center justify-center rounded shrink-0">
              <span className="material-symbols-outlined text-primary text-4xl">folder_zip</span>
            </div>
            <div>
              <div className="text-white font-bold text-sm leading-tight mb-1">{currentDoc.name}</div>
              <div className="text-[#587a7a] text-xs font-mono">ID: #DOC-{currentDoc.id.toString().padStart(4, '0')}</div>
            </div>
          </div>
          <div className="bg-[#1f3535] p-2 rounded border border-dashed border-[#273a3a]">
            <div className="text-xs text-[#9bbbbb] mb-1">ROUTING INSTRUCTION:</div>
            <div className="text-primary font-mono text-sm leading-none animate-pulse">&gt;&gt; DELIVER TO CORRECT SECTOR</div>
          </div>
        </div>

        <div className="bg-[#1f3535] border border-[#273a3a] rounded p-3 mt-auto">
          <div className="flex items-center justify-between text-xs text-[#9bbbbb] mb-2">
            <span>LIVES</span>
            <div className="flex gap-1">
              {[...Array(4)].map((_, i) => (
                <span key={i} className={`material-symbols-outlined text-sm ${i < lives ? 'text-red-500' : 'text-[#273a3a]'}`}>favorite</span>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between text-xs text-[#9bbbbb]">
            <span>PROGRESS</span>
            <span className="font-mono text-white">{currentIndex + 1} / {documents.length}</span>
          </div>
        </div>
      </aside>

      <div className="flex-1 bg-[#0a1515] relative overflow-hidden flex items-center justify-center" style={{ backgroundImage: 'linear-gradient(to right, #1f3535 1px, transparent 1px), linear-gradient(to bottom, #1f3535 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
        <div className="relative w-full max-w-[1000px] aspect-[4/3] bg-[#0a1010] shadow-2xl border-4 border-[#1f3535] rounded-lg overflow-hidden pixelated">
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #162b2b 25%, transparent 25%, transparent 75%, #162b2b 75%, #162b2b), repeating-linear-gradient(45deg, #162b2b 25%, #0f2323 25%, #0f2323 75%, #162b2b 75%, #162b2b)', backgroundPosition: '0 0, 10px 10px', backgroundSize: '20px 20px' }}></div>
          
          <div className="absolute top-1/2 left-0 right-0 h-24 -translate-y-1/2 bg-[#142020] border-y-2 border-[#273a3a]"></div>
          <div className="absolute top-0 bottom-0 left-1/2 w-24 -translate-x-1/2 bg-[#142020] border-x-2 border-[#273a3a]"></div>

          {/* ADM */}
          <div onClick={() => handleDeliver('Administrativo')} className="absolute top-8 left-8 w-[35%] h-[35%] bg-[#111c1c] border-2 border-[#273a3a] rounded hover:border-primary hover:shadow-[inset_0_0_20px_rgba(6,249,249,0.2)] transition-all duration-300 cursor-pointer flex flex-col items-center justify-center">
            <div className="absolute top-2 left-3 text-[#587a7a] font-mono text-xl tracking-widest">[ADM]</div>
            <div className="flex gap-4 opacity-60">
              <span className="material-symbols-outlined text-[#3d5c5c] text-5xl">desk</span>
              <span className="material-symbols-outlined text-[#3d5c5c] text-5xl">coffee_maker</span>
            </div>
          </div>

          {/* CONT */}
          <div onClick={() => handleDeliver('Contábil')} className="absolute top-8 right-8 w-[35%] h-[35%] bg-[#111c1c] border-2 border-[#273a3a] rounded hover:border-primary hover:shadow-[inset_0_0_20px_rgba(6,249,249,0.2)] transition-all duration-300 cursor-pointer flex flex-col items-center justify-center">
            <div className="absolute top-2 right-3 text-[#587a7a] font-mono text-xl tracking-widest">[CONT]</div>
            <div className="flex gap-4 opacity-60">
              <span className="material-symbols-outlined text-[#8a7a28] text-5xl">calculate</span>
              <span className="material-symbols-outlined text-[#8a7a28] text-5xl">stacked_bar_chart</span>
            </div>
          </div>

          {/* TEC */}
          <div onClick={() => handleDeliver('Técnico')} className="absolute bottom-8 left-8 w-[35%] h-[35%] bg-[#111c1c] border-2 border-[#273a3a] rounded hover:border-primary hover:shadow-[inset_0_0_20px_rgba(6,249,249,0.2)] transition-all duration-300 cursor-pointer flex flex-col items-center justify-center">
            <div className="absolute bottom-2 left-3 text-[#587a7a] font-mono text-xl tracking-widest">[TEC]</div>
            <div className="flex gap-4 opacity-60">
              <span className="material-symbols-outlined text-primary text-5xl">precision_manufacturing</span>
              <span className="material-symbols-outlined text-primary text-5xl">terminal</span>
            </div>
          </div>

          {/* JUR */}
          <div onClick={() => handleDeliver('Jurídico')} className="absolute bottom-8 right-8 w-[35%] h-[35%] bg-[#111c1c] border-2 border-[#273a3a] rounded hover:border-primary hover:shadow-[inset_0_0_20px_rgba(6,249,249,0.2)] transition-all duration-300 cursor-pointer flex flex-col items-center justify-center">
            <div className="absolute bottom-2 right-3 text-[#587a7a] font-mono text-xl tracking-widest">[JUR]</div>
            <div className="flex gap-4 opacity-60">
              <span className="material-symbols-outlined text-[#7a3e3e] text-5xl">gavel</span>
              <span className="material-symbols-outlined text-[#7a3e3e] text-5xl">library_books</span>
            </div>
          </div>

          {/* PES */}
          <div onClick={() => handleDeliver('Pessoal')} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[22%] h-[22%] bg-[#162424] border-2 border-[#3d5c5c] rounded-lg z-10 flex flex-col items-center justify-center shadow-2xl hover:border-primary hover:shadow-[inset_0_0_20px_rgba(6,249,249,0.2)] cursor-pointer transition-all">
            <div className="text-[#587a7a] font-mono text-lg mb-1">[PES]</div>
            <span className="material-symbols-outlined text-[#587a7a] text-4xl">badge</span>
          </div>

        </div>
      </div>
    </div>
  );
}
