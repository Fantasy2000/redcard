
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ChevronLeft, RefreshCw, Palette, Image as ImageIcon, Type, X, Plus, Wand2, Download, Sparkles, Shuffle, ArrowUp, Edit } from 'lucide-react';
import { Template, GeneratedContent } from '../types';
import { generateCardContent } from '../services/geminiService';
import { PRESET_STYLES, PALETTES, FONTS, FORMATS } from '../constants';

// --- COMPONENT ---

interface EditorViewProps {
  template: Template;
  onBack: () => void;
  initialPrompt?: string;
  initialImage?: string;
  initialFormatId?: string; // New prop
}

const EditorView: React.FC<EditorViewProps> = ({ template, onBack, initialPrompt = '', initialImage, initialFormatId }) => {
  // Config
  const [selectedStyle, setSelectedStyle] = useState(PRESET_STYLES[0]);
  const [aspectRatio, setAspectRatio] = useState(() => {
     const found = FORMATS.find(f => f.id === initialFormatId);
     return found ? { width: found.ratio.w, height: found.ratio.h, label: found.label } : { width: 600, height: 800, label: '3:4' };
  });

  // State
  const [prompt, setPrompt] = useState(initialPrompt);
  const [currentImage, setCurrentImage] = useState<string | undefined>(initialImage);
  const [results, setResults] = useState<GeneratedContent[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // UI Toggles
  const [activeMenu, setActiveMenu] = useState<'none' | 'style' | 'text' | 'color'>('none');
  const [refineText, setRefineText] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initial Generation
  useEffect(() => {
    if ((initialPrompt || initialImage) && results.length === 0 && !isGenerating) {
        handleGenerate(initialPrompt || (initialImage ? "Design a card" : "Creative card"), "", false, initialImage);
    }
  }, []);

  const handleGenerate = async (basePrompt: string, modifiers: string = "", replaceCurrent: boolean = false, imgOverride?: string) => {
    setIsGenerating(true);
    const imgToUse = imgOverride || currentImage;
    
    // Clean prompt construction
    const promptText = `${basePrompt}${modifiers ? `\n(Refinement: ${modifiers})` : ''}`;
    
    // Combine template category and selected style for rich style context
    const combinedStyle = `${template.category} - ${selectedStyle.label}`;

    try {
      const newContent = await generateCardContent(
          promptText, 
          combinedStyle, 
          { width: aspectRatio.width, height: aspectRatio.height }, 
          imgToUse
      );
      
      // Post-processing for image injection if needed
      let processedSvg = newContent.svgCode;
      if (imgToUse) {
          processedSvg = processedSvg.replace(/___USER_IMAGE___/g, imgToUse);
      }
      newContent.svgCode = processedSvg;

      setResults(prev => replaceCurrent ? prev.map((item, i) => i === activeIndex ? newContent : item) : [...prev, newContent]);
      if (!replaceCurrent && results.length > 0) setActiveIndex(results.length); // We'll update the index after render
      
      // If results was empty, the new index is 0, which is default. 
      // If results had items, we need to point to the new one.
      // Since `setResults` is async, we can't rely on `results.length` immediately reflecting the *new* state,
      // but we can rely on `results.length` being the index of the *appended* item.
      if (!replaceCurrent) setActiveIndex(results.length);

      // Close menus on generate
      if(activeMenu !== 'none') setActiveMenu('none');
      setRefineText('');
    } catch (e) {
      console.error(e);
      alert("生成失败，请重试");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRandomize = () => {
      const randomStyle = PRESET_STYLES[Math.floor(Math.random() * PRESET_STYLES.length)];
      setSelectedStyle(randomStyle);
      handleGenerate(prompt, `Randomize Style: ${randomStyle.label}`, true);
  };

  const handleDownload = () => {
    if (!activeResult) return;
    const svgBlob = new Blob([activeResult.svgCode], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    
    const link = document.createElement("a");
    link.href = url;
    link.download = `rednote-card-${Date.now()}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const activeResult = results[activeIndex];

  // Helper: Generate dynamic background URL from SVG or Image
  const backgroundUrl = useMemo(() => {
      if (activeResult?.svgCode) {
          try {
             const encoded = btoa(unescape(encodeURIComponent(activeResult.svgCode)));
             return `data:image/svg+xml;base64,${encoded}`;
          } catch (e) { return null; }
      }
      if (currentImage) return currentImage;
      return null;
  }, [activeResult, currentImage]);

  return (
    <div className="flex flex-col h-full bg-[#050505] text-white relative w-full font-sans overflow-hidden selection:bg-rednote/30">
      
      {/* --- 1. DYNAMIC IMMERSIVE BACKGROUND --- */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
          <div className={`absolute inset-0 transition-opacity duration-1000 ${backgroundUrl ? 'opacity-100' : 'opacity-0'}`}>
              {backgroundUrl && (
                  <img 
                    src={backgroundUrl} 
                    className="w-full h-full object-cover blur-[80px] scale-125 brightness-[0.6] saturate-150" 
                    alt="bg"
                  />
              )}
          </div>
          <div className={`absolute inset-0 bg-gradient-to-br ${selectedStyle.color} blur-[100px] opacity-30 scale-125 transition-opacity duration-1000 ${!backgroundUrl ? 'opacity-100' : 'opacity-0'}`}></div>
          <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
          <div className="absolute inset-0 opacity-[0.04]" style={{backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")`}}></div>
      </div>

      {/* --- 2. TOP BAR --- */}
      <div className="flex items-center justify-between px-6 pt-safe pt-6 pb-2 z-20 relative">
        <button 
            onClick={onBack} 
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/5 transition-all active:scale-95 shadow-lg group"
        >
            <ChevronLeft size={20} className="text-white/80 group-hover:text-white" />
        </button>
        <div className="h-8 px-4 rounded-full bg-black/20 backdrop-blur-md border border-white/5 shadow-inner flex items-center space-x-2">
             <div className="w-2 h-2 rounded-full bg-rednote animate-pulse"></div>
             <span className="text-xs font-bold tracking-widest text-white/90 uppercase">AI Studio</span>
        </div>
        <button 
            onClick={handleDownload}
            className="w-10 h-10 rounded-full bg-gradient-to-tr from-rednote to-pink-600 flex items-center justify-center shadow-lg shadow-red-500/30 transition-all hover:scale-105 active:scale-95 group"
        >
             <Download size={18} className="text-white" />
        </button>
      </div>

      {/* --- 3. MAIN CANVAS --- */}
      <div className="flex-1 flex flex-col items-center justify-center relative z-10 perspective-[2000px] pb-40">
          <div 
             className="relative transition-all duration-700 ease-out transform will-change-transform"
             style={{ 
                width: aspectRatio.width > aspectRatio.height ? '90%' : 'auto',
                height: aspectRatio.width > aspectRatio.height ? 'auto' : '55%',
                aspectRatio: `${aspectRatio.width}/${aspectRatio.height}`,
                maxWidth: '100%',
                transform: isGenerating ? 'scale(0.98)' : 'scale(1)',
             }}
          >
              {/* Glow Behind */}
              <div className="absolute inset-0 -z-10 bg-white/10 blur-3xl rounded-full scale-90 opacity-50"></div>

              {/* The Card */}
              <div className="w-full h-full rounded-[20px] overflow-hidden shadow-[0_30px_60px_-12px_rgba(0,0,0,0.6)] ring-1 ring-white/10 bg-gray-900/40 backdrop-blur-sm relative group">
                  {activeResult ? (
                     <div className="w-full h-full" dangerouslySetInnerHTML={{ __html: activeResult.svgCode }} />
                  ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-white/30 bg-white/5 border border-dashed border-white/10 m-0">
                          <Wand2 size={32} className="mb-3 opacity-40" />
                          <span className="text-[10px] font-medium tracking-[0.2em] uppercase opacity-60">Ready to Create</span>
                      </div>
                  )}
                  {isGenerating && (
                      <div className="absolute inset-0 z-20 bg-black/30 backdrop-blur-md flex flex-col items-center justify-center">
                          <Sparkles size={24} className="text-white animate-pulse" />
                      </div>
                  )}
              </div>
          </div>
      </div>

      {/* --- 4. FLOATING INTERACTION ZONE --- */}
      <div className="absolute bottom-0 left-0 right-0 z-30 flex flex-col items-center pb-safe">
          
          {/* A. MENUS (Slide Up Panels) */}
          <div className={`w-full max-w-md px-4 mb-4 transition-all duration-300 ${activeMenu !== 'none' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none h-0'}`}>
              
              {/* Style Slider */}
              {activeMenu === 'style' && (
                  <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-3 overflow-x-auto no-scrollbar flex space-x-3">
                      {PRESET_STYLES.map(s => (
                          <button 
                            key={s.id}
                            onClick={() => { setSelectedStyle(s); handleGenerate(prompt, `Change Style to: ${s.label}`, true); }}
                            className={`flex-shrink-0 flex flex-col items-center space-y-2 p-2 rounded-xl transition-all w-16 ${selectedStyle.id === s.id ? 'bg-white/10 ring-1 ring-white/30' : 'opacity-60 hover:opacity-100'}`}
                          >
                              <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${s.color} shadow-sm`}></div>
                              <span className="text-[10px] text-white/90 whitespace-nowrap">{s.label}</span>
                          </button>
                      ))}
                  </div>
              )}

              {/* Color Swatches */}
              {activeMenu === 'color' && (
                  <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex justify-between">
                      {PALETTES.map(p => (
                          <button 
                            key={p.id}
                            onClick={() => handleGenerate(prompt, `Use color palette: ${p.colors.join(', ')}`, true)}
                            className="w-8 h-8 rounded-full border border-white/10 hover:scale-110 transition-transform"
                            style={{ background: `linear-gradient(135deg, ${p.colors[0]}, ${p.colors[1]})` }}
                          />
                      ))}
                  </div>
              )}

              {/* Text Options */}
              {activeMenu === 'text' && (
                  <div className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-4 grid grid-cols-2 gap-3">
                      <button 
                         onClick={() => handleGenerate(prompt, "Rewrite the copy/title to be more catchy", true)}
                         className="flex items-center justify-center space-x-2 bg-white/5 hover:bg-white/10 py-3 rounded-xl border border-white/5"
                      >
                          <Edit size={16} />
                          <span className="text-xs font-bold">优化文案</span>
                      </button>
                      {FONTS.map(f => (
                          <button 
                             key={f.id}
                             onClick={() => handleGenerate(prompt, `Change font to ${f.label}`, true)}
                             className="text-xs text-white/70 hover:text-white bg-white/5 hover:bg-white/10 py-3 rounded-xl"
                          >
                              {f.label}
                          </button>
                      ))}
                  </div>
              )}
          </div>

          {/* B. ACTION BUTTONS ROW */}
          <div className="flex items-center justify-center space-x-4 mb-4">
              <ActionButton 
                  icon={<Shuffle size={20} />} 
                  label="随机" 
                  onClick={handleRandomize}
              />
              <ActionButton 
                  icon={<Wand2 size={20} />} 
                  label="风格" 
                  isActive={activeMenu === 'style'}
                  onClick={() => setActiveMenu(activeMenu === 'style' ? 'none' : 'style')}
              />
              <ActionButton 
                  icon={<Type size={20} />} 
                  label="文案" 
                  isActive={activeMenu === 'text'}
                  onClick={() => setActiveMenu(activeMenu === 'text' ? 'none' : 'text')}
              />
              <ActionButton 
                  icon={<Palette size={20} />} 
                  label="配色" 
                  isActive={activeMenu === 'color'}
                  onClick={() => setActiveMenu(activeMenu === 'color' ? 'none' : 'color')}
              />
              <ActionButton 
                  icon={<ImageIcon size={20} />} 
                  label="换图" 
                  onClick={() => fileInputRef.current?.click()}
              />
              {/* Hidden Input */}
              <input type="file" ref={fileInputRef} className="hidden" onChange={(e) => {
                  const file = e.target.files?.[0];
                  if(file) {
                      const reader = new FileReader();
                      reader.onloadend = () => handleGenerate(prompt, "Use new uploaded image", true, reader.result as string);
                      reader.readAsDataURL(file);
                  }
              }} />
          </div>

          {/* C. BOTTOM REFINEMENT CAPSULE */}
          <div className="w-full max-w-md px-4 mb-6">
              <div className="relative bg-[#1a1a1a] rounded-full border border-white/10 shadow-2xl flex items-center p-1.5 pl-4 transition-all focus-within:ring-1 focus-within:ring-white/20 focus-within:bg-[#222]">
                  <Sparkles size={16} className="text-rednote mr-3 animate-pulse" />
                  <input 
                    value={refineText}
                    onChange={(e) => setRefineText(e.target.value)}
                    onKeyDown={(e) => { if(e.key === 'Enter') handleGenerate(prompt, refineText, true); }}
                    placeholder="输入指令微调 (如: 标题大一点)..."
                    className="flex-1 bg-transparent text-sm text-white placeholder-white/30 focus:outline-none h-10"
                  />
                  <button 
                    onClick={() => handleGenerate(prompt, refineText, true)}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors ml-2"
                  >
                      <ArrowUp size={18} />
                  </button>
              </div>
          </div>

      </div>
    </div>
  );
};

// --- SUB-COMPONENTS ---

const ActionButton: React.FC<{ icon: React.ReactNode, label: string, onClick: () => void, isActive?: boolean }> = ({ icon, label, onClick, isActive }) => (
    <div className="flex flex-col items-center space-y-1.5 group">
        <button 
            onClick={onClick} 
            className={`
                w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg
                ${isActive ? 'bg-white text-black scale-110 ring-4 ring-white/10' : 'bg-black/40 backdrop-blur-md text-white border border-white/10 hover:bg-white/20'}
            `}
        >
            {icon}
        </button>
        <span className={`text-[10px] font-medium transition-colors ${isActive ? 'text-white' : 'text-white/50 group-hover:text-white/80'}`}>
            {label}
        </span>
    </div>
);

export default EditorView;
