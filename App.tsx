
import React, { useState, useRef, useEffect } from 'react';
import Header from './components/Header';
import Controls from './components/Controls';
import AnalysisDisplay from './components/AnalysisDisplay';
import { Gender, Language, Mode, AnalysisResult, FashionStyle, translations } from './types';
import { analyzeFashionImage, generateFashionDesign } from './services/geminiService';

const App: React.FC = () => {
  const [gender, setGender] = useState<Gender>(Gender.UNISEX);
  const [language, setLanguage] = useState<Language>(Language.ARABIC);
  const [mode, setMode] = useState<Mode>(Mode.STYLIST);
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<FashionStyle>(FashionStyle.CASUAL);
  const [refinementText, setRefinementText] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraRef = useRef<HTMLVideoElement>(null);
  const [showCamera, setShowCamera] = useState(false);

  const t = translations[language];
  const isArabic = language === Language.ARABIC;

  useEffect(() => {
    return () => {
      if (cameraRef.current && cameraRef.current.srcObject) {
        const stream = cameraRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleQuotaError = async () => {
    const message = isArabic 
      ? "انتهت حدود الاستخدام المجاني (Quota). يرجى اختيار مفتاح API مدعوم بخطة دفع لتجنب التوقف." 
      : "Quota exceeded. Please select an API key from a billing-enabled project to continue.";
    
    if (confirm(message)) {
      if (window.aistudio && window.aistudio.openSelectKey) {
        await window.aistudio.openSelectKey();
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setAnalysisResult(null);
        setGeneratedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const startCamera = async () => {
    setShowCamera(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (cameraRef.current) cameraRef.current.srcObject = stream;
    } catch (err) {
      setShowCamera(false);
    }
  };

  const capturePhoto = () => {
    if (cameraRef.current) {
      const video = cameraRef.current;
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        setImage(canvas.toDataURL('image/jpeg', 0.8));
        const stream = video.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        setShowCamera(false);
        setAnalysisResult(null);
        setGeneratedImage(null);
      }
    }
  };

  const runAnalysis = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    try {
      const result = await analyzeFashionImage(image.split(',')[1], gender, language, mode);
      setAnalysisResult(result);
    } catch (err: any) {
      if (err.message?.includes('quota') || err.message?.includes('429')) {
        await handleQuotaError();
      } else {
        alert(isArabic ? "حدث خطأ في التحليل" : "Analysis failed");
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const runGeneration = async (isRefining = false) => {
    if (!image) return;
    setIsGenerating(true);
    try {
      const source = image.split(',')[1];
      const result = await generateFashionDesign(source, selectedStyle, gender, isRefining ? refinementText : undefined);
      setGeneratedImage(result);
      if (isRefining) setRefinementText('');
    } catch (err: any) {
      if (err.message?.includes('quota') || err.message?.includes('429')) {
        await handleQuotaError();
      } else {
        alert(isArabic ? "فشل التوليد" : "Generation failed");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = `stylek-design-mina-nader-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`min-h-screen pb-20 selection:bg-yellow-500/30 relative overflow-x-hidden ${isArabic ? 'arabic-text' : ''}`}>
      {/* Background Watermark */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-[0.03] select-none flex items-center justify-center">
        <div className="text-[20vw] font-black rotate-[-30deg] whitespace-nowrap">MINA NADER</div>
      </div>

      <Header language={language} />
      
      <main className="max-w-6xl mx-auto px-6 pt-8 relative z-10">
        <Controls 
          gender={gender} setGender={setGender} 
          language={language} setLanguage={setLanguage} 
          mode={mode} setMode={setMode} 
        />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8 lg:sticky lg:top-32">
            <div className="glass rounded-[2.5rem] overflow-hidden min-h-[500px] flex flex-col relative border border-white/5 shadow-2xl">
              {showCamera ? (
                <div className="flex-1 relative bg-black">
                  <video ref={cameraRef} autoPlay playsInline className="w-full h-full object-cover" />
                  <div className="absolute bottom-10 left-0 right-0 flex justify-center gap-6">
                    <button onClick={capturePhoto} className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-black border-[6px] border-white/20 active:scale-90 shadow-2xl">
                      <i className="fa-solid fa-camera text-3xl"></i>
                    </button>
                    <button onClick={() => setShowCamera(false)} className="w-14 h-14 bg-red-500 rounded-full flex items-center justify-center text-white"><i className="fa-solid fa-xmark"></i></button>
                  </div>
                </div>
              ) : image ? (
                <div className="flex-1 relative group bg-black/40">
                  <img src={image} className="w-full h-full object-contain" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                    <button onClick={() => setImage(null)} className="w-16 h-16 bg-red-500 rounded-full text-white shadow-2xl hover:scale-110 transition-transform"><i className="fa-solid fa-trash-can text-xl"></i></button>
                  </div>
                </div>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center p-12 text-center space-y-8">
                  <div className="w-32 h-32 rounded-full bg-yellow-500/5 flex items-center justify-center border-2 border-dashed border-yellow-500/20 animate-pulse">
                    <i className="fa-solid fa-cloud-arrow-up text-5xl text-yellow-500/30"></i>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-black text-white">{t.placeholders.inputTitle}</h3>
                    <p className="text-gray-400 max-w-xs text-sm leading-relaxed">{t.placeholders.inputDesc}</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 w-full px-10">
                    <button onClick={startCamera} className="flex-1 py-4 bg-white text-black font-black rounded-2xl hover:bg-yellow-500 transition-all shadow-xl"><i className="fa-solid fa-camera mr-2"></i> {t.buttons.camera}</button>
                    <button onClick={() => fileInputRef.current?.click()} className="flex-1 py-4 glass text-white font-black rounded-2xl border border-white/10"><i className="fa-solid fa-upload mr-2"></i> {t.buttons.upload}</button>
                  </div>
                  <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*" />
                </div>
              )}
            </div>

            {image && !showCamera && (
              <div className="space-y-4">
                <div className="flex gap-4">
                  <button onClick={runAnalysis} disabled={isAnalyzing || isGenerating} className="flex-[1.5] py-5 bg-yellow-500 text-black font-black rounded-[1.5rem] hover:bg-yellow-400 transition-all disabled:opacity-50">
                    {isAnalyzing ? <i className="fa-solid fa-spinner fa-spin"></i> : t.buttons.analyze}
                  </button>
                  <button onClick={() => runGeneration(false)} disabled={isGenerating || isAnalyzing} className="flex-1 py-5 glass text-white font-black rounded-[1.5rem] border border-yellow-500/30">
                    {isGenerating ? <i className="fa-solid fa-spinner fa-spin"></i> : t.buttons.create}
                  </button>
                </div>

                <div className="glass p-5 rounded-[2rem] border border-white/5">
                  <label className="block text-[10px] font-black text-yellow-500/50 mb-4 uppercase tracking-[0.2em]">{t.labels.transformation}</label>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {Object.values(FashionStyle).map((style) => (
                      <button key={style} onClick={() => setSelectedStyle(style)} className={`py-2 text-[9px] font-black rounded-xl border transition-all ${selectedStyle === style ? 'bg-yellow-500 border-yellow-500 text-black' : 'border-white/5 text-gray-500'}`}>
                        {t.styles[style].toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="min-h-[600px]">
            {isAnalyzing || isGenerating ? (
              <div className="flex flex-col items-center justify-center py-32 space-y-8">
                <div className="relative w-24 h-24 border-t-4 border-yellow-500 rounded-full animate-spin"></div>
                <div className="text-center space-y-2">
                  <h4 className="text-2xl font-black text-white">{isAnalyzing ? t.status.vibe : t.status.masterpiece}</h4>
                </div>
              </div>
            ) : !analysisResult && !generatedImage ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-16 glass rounded-[3rem] border-2 border-dashed border-white/5 opacity-40">
                <i className="fa-solid fa-crown text-8xl text-white/5 mb-8"></i>
                <p className="text-gray-400 font-medium">{isArabic ? 'النتائج هتظهر هنا' : 'Results will appear here'}</p>
              </div>
            ) : (
              <div className="space-y-12">
                {generatedImage && (
                  <section className="animate-in fade-in slide-in-from-top-4 duration-1000">
                    <div className="glass rounded-[3rem] overflow-hidden border border-white/5 relative aspect-[4/5] shadow-2xl group mb-6">
                      <img src={generatedImage} className="w-full h-full object-cover" />
                      
                      {/* Image Overlay Watermark */}
                      <div className="absolute top-6 left-6 pointer-events-none select-none">
                        <span className="text-[10px] font-black text-white/20 tracking-[0.5em] uppercase drop-shadow-lg">MINA NADER</span>
                      </div>

                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent flex items-end justify-between p-10">
                         <div className="flex-1">
                            <span className="bg-yellow-500 text-black text-[10px] font-black px-3 py-1 rounded-full mb-3 inline-block uppercase tracking-widest">{t.styles[selectedStyle]}</span>
                            <h5 className="text-white text-2xl font-black">Stylek Masterpiece</h5>
                         </div>
                         <button 
                          onClick={downloadImage}
                          className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-white hover:bg-yellow-500 hover:text-black transition-all shadow-xl"
                          title={t.buttons.download}
                         >
                            <i className="fa-solid fa-download text-xl"></i>
                         </button>
                      </div>
                    </div>

                    <div className="glass p-8 rounded-[2.5rem] border-2 border-yellow-500/20 shadow-xl bg-gradient-to-br from-yellow-500/[0.05] to-transparent">
                      <label className="block text-sm font-black text-yellow-500 mb-4 uppercase tracking-widest flex items-center gap-2">
                        <i className="fa-solid fa-comments"></i>
                        {t.labels.refine}
                      </label>
                      <div className="flex flex-col gap-4">
                        <textarea 
                          rows={2}
                          value={refinementText} 
                          onChange={(e) => setRefinementText(e.target.value)}
                          placeholder={t.placeholders.refineHint}
                          className={`w-full bg-black/40 border-2 border-white/5 rounded-2xl p-4 text-sm text-white focus:outline-none focus:border-yellow-500 transition-all resize-none ${isArabic ? 'text-right' : ''}`}
                        />
                        <button 
                          onClick={() => runGeneration(true)}
                          disabled={!refinementText.trim() || isGenerating}
                          className="w-full py-4 bg-white text-black font-black rounded-2xl hover:bg-yellow-500 transition-all disabled:opacity-30 shadow-lg flex items-center justify-center gap-2"
                        >
                          <i className="fa-solid fa-wand-magic-sparkles"></i>
                          {t.buttons.refineBtn}
                        </button>
                      </div>
                    </div>
                  </section>
                )}
                
                {analysisResult && <AnalysisDisplay result={analysisResult} language={language} />}
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="mt-32 py-16 glass border-t border-white/5 relative z-10">
        <div className="max-w-6xl mx-auto px-8 text-center space-y-6">
          <div className="flex items-center justify-center gap-4">
            <div className="w-10 h-10 bg-yellow-500 rounded-xl flex items-center justify-center text-black shadow-xl"><i className="fa-solid fa-shirt"></i></div>
            <span className="font-black text-xl text-white uppercase tracking-tighter">STYLEK <span className="text-yellow-500">AI</span></span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <p className="text-gray-400 text-xs font-bold uppercase tracking-[0.2em]">Designed & Developed by</p>
            <h4 className="text-white text-lg font-black tracking-widest uppercase bg-white/5 px-6 py-2 rounded-full border border-white/10">MINA NADER</h4>
          </div>
          <p className="text-gray-600 text-[10px] uppercase tracking-[0.3em] pt-4">© 2025 All Rights Reserved</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
