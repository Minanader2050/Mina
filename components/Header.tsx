
import React from 'react';
import { Language } from '../types';

interface HeaderProps {
  language: Language;
}

const Header: React.FC<HeaderProps> = ({ language }) => {
  const isArabic = language === Language.ARABIC;

  const handleSelectKey = async () => {
    if (window.aistudio && window.aistudio.openSelectKey) {
      await window.aistudio.openSelectKey();
    }
  };

  return (
    <header className={`py-6 px-8 flex justify-between items-center glass sticky top-0 z-50 ${isArabic ? 'arabic-text' : ''}`}>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center shadow-lg shadow-yellow-500/20">
          <i className="fa-solid fa-shirt text-black text-xl"></i>
        </div>
        <div className="flex flex-col">
          <h1 className="text-2xl font-black tracking-tighter text-white leading-none">
            STYLEK <span className="text-yellow-500">AI</span>
          </h1>
          <span className="text-[8px] font-bold text-gray-500 tracking-[0.2em] mt-1">BY MINA NADER</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button 
          onClick={handleSelectKey}
          className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all text-[10px] font-bold text-gray-400 hover:text-yellow-500"
        >
          <i className="fa-solid fa-key"></i>
          {isArabic ? 'تغيير مفتاح API' : 'CHANGE API KEY'}
        </button>
        <div className="hidden md:block px-4 py-1 rounded-full border border-yellow-500/30 text-yellow-500 text-[8px] font-black uppercase tracking-widest">
          V2.1
        </div>
      </div>
    </header>
  );
};

export default Header;
