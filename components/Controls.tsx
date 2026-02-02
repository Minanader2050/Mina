
import React from 'react';
import { Gender, Language, Mode, translations } from '../types';

interface ControlsProps {
  gender: Gender;
  setGender: (g: Gender) => void;
  language: Language;
  setLanguage: (l: Language) => void;
  mode: Mode;
  setMode: (m: Mode) => void;
}

const Controls: React.FC<ControlsProps> = ({ gender, setGender, language, setLanguage, mode, setMode }) => {
  const t = translations[language];
  const isArabic = language === Language.ARABIC;

  return (
    <div className={`flex flex-wrap gap-4 p-4 glass rounded-2xl mb-8 ${isArabic ? 'arabic-text' : ''}`}>
      {/* Gender Selection */}
      <div className="flex-1 min-w-[200px]">
        <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">{t.labels.gender}</label>
        <div className="flex gap-2 p-1 bg-black/40 rounded-xl">
          {Object.values(Gender).map((g) => (
            <button
              key={g}
              onClick={() => setGender(g)}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                gender === g ? 'bg-yellow-500 text-black' : 'hover:bg-white/5 text-gray-400'
              }`}
            >
              {t.genders[g]}
            </button>
          ))}
        </div>
      </div>

      {/* Language Selection */}
      <div className="flex-1 min-w-[200px]">
        <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">{t.labels.language}</label>
        <div className="flex gap-2 p-1 bg-black/40 rounded-xl">
          {Object.values(Language).map((l) => (
            <button
              key={l}
              onClick={() => setLanguage(l)}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                language === l ? 'bg-yellow-500 text-black' : 'hover:bg-white/5 text-gray-400'
              }`}
            >
              {l === Language.ARABIC ? 'العربية' : 'English'}
            </button>
          ))}
        </div>
      </div>

      {/* Mode Selection */}
      <div className="flex-1 min-w-[200px]">
        <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">{t.labels.mode}</label>
        <div className="flex gap-2 p-1 bg-black/40 rounded-xl">
          {Object.values(Mode).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                mode === m ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20' : 'hover:bg-white/5 text-gray-400'
              }`}
            >
              {t.modes[m]}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Controls;
