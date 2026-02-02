
import React from 'react';
import { AnalysisResult, Language } from '../types';

interface AnalysisDisplayProps {
  result: AnalysisResult;
  language: Language;
}

const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ result, language }) => {
  const isArabic = language === Language.ARABIC;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert(isArabic ? 'تم النسخ!' : 'Copied!');
  };

  return (
    <div className={`space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700 ${isArabic ? 'arabic-text' : ''}`}>
      {/* Image Analysis Section */}
      <section className="relative overflow-hidden">
        <h3 className="text-yellow-500 font-bold flex items-center gap-2 mb-4 text-lg">
          <i className="fa-solid fa-wand-magic-sparkles"></i>
          {isArabic ? 'رؤية ستايلك' : 'Stylek Vision'}
        </h3>
        <div className="glass p-6 rounded-3xl border-r-4 border-yellow-500 shadow-xl bg-gradient-to-br from-white/[0.05] to-transparent">
          <p className="text-gray-200 leading-relaxed text-lg">
            {result.imageAnalysis}
          </p>
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Style Suggestions */}
        <section>
          <h3 className="text-yellow-500 font-bold flex items-center gap-2 mb-4">
            <i className="fa-solid fa-lightbulb"></i>
            {isArabic ? 'نصائح التنسيق' : 'Styling Tips'}
          </h3>
          <ul className="space-y-4">
            {result.styleSuggestions.map((suggestion, idx) => (
              <li key={idx} className="group flex items-start gap-4 text-gray-300 glass p-4 rounded-2xl hover:bg-yellow-500/10 hover:translate-x-1 transition-all">
                <span className="mt-2 flex-shrink-0 w-2 h-2 rounded-full bg-yellow-500 group-hover:scale-150 transition-transform"></span>
                <span className="text-sm font-medium">{suggestion}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Outfit Components */}
        <section>
          <h3 className="text-yellow-500 font-bold flex items-center gap-2 mb-4">
            <i className="fa-solid fa-layer-group"></i>
            {isArabic ? 'تركيبة الطقم' : 'Outfit Builder'}
          </h3>
          <div className="glass p-6 rounded-3xl space-y-6">
            <div>
              <span className="text-[10px] text-yellow-500/50 font-bold uppercase tracking-widest block mb-2">{isArabic ? 'قطع الملابس' : 'Clothing'}</span>
              <div className="flex flex-wrap gap-2">
                {result.outfitComponents.clothing.map((item, idx) => (
                  <span key={idx} className="px-4 py-1.5 bg-black/40 border border-white/10 rounded-full text-xs text-gray-300 hover:border-yellow-500/50 transition-colors">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] text-yellow-500/50 font-bold uppercase tracking-widest block mb-1">{isArabic ? 'الحذاء' : 'Footwear'}</span>
                <p className="text-sm text-gray-200 font-semibold">{result.outfitComponents.footwear}</p>
              </div>
              <div>
                <span className="text-[10px] text-yellow-500/50 font-bold uppercase tracking-widest block mb-1">{isArabic ? 'إكسسوارات' : 'Accessories'}</span>
                <p className="text-sm text-gray-200">{result.outfitComponents.accessories.join(', ')}</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Color Palette */}
      <section>
        <h3 className="text-yellow-500 font-bold flex items-center gap-2 mb-6">
          <i className="fa-solid fa-droplet"></i>
          {isArabic ? 'درجات الألوان' : 'Color Story'}
        </h3>
        <div className="flex flex-wrap gap-8 justify-center md:justify-start">
          {result.colorPalette.map((color, idx) => (
            <div key={idx} className="flex flex-col items-center gap-3 group">
              <div 
                onClick={() => copyToClipboard(color.hex)}
                className="w-20 h-20 rounded-full shadow-2xl group-hover:scale-110 transition-transform cursor-pointer border-4 border-white/5 flex items-center justify-center relative overflow-hidden"
                style={{ backgroundColor: color.hex }}
              >
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <i className="fa-solid fa-copy text-white"></i>
                </div>
              </div>
              <div className="text-center">
                <span className="text-xs font-bold text-gray-300 block">{color.name}</span>
                <span className="text-[10px] text-gray-500 font-mono tracking-tighter uppercase">{color.hex}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Design Notes (Professional Input) */}
      {result.designNotes && (
        <section className="mt-12">
          <h3 className="text-yellow-500 font-bold flex items-center gap-2 mb-4">
            <i className="fa-solid fa-pen-ruler"></i>
            {isArabic ? 'ملاحظات التصميم الاحترافية' : 'Designer Technical Notes'}
          </h3>
          <div className="p-8 glass rounded-[2rem] border border-yellow-500/10 bg-gradient-to-tr from-yellow-500/[0.02] to-transparent relative">
            <i className="fa-solid fa-quote-right absolute top-6 left-6 text-4xl text-yellow-500/5"></i>
            <p className="text-gray-300 italic text-lg leading-loose relative z-10">
              {result.designNotes}
            </p>
          </div>
        </section>
      )}
    </div>
  );
};

export default AnalysisDisplay;
