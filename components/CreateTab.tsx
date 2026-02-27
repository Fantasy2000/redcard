
import React, { useState, useRef } from 'react';
import { TEMPLATES, FORMATS } from '../constants';
import { Template } from '../types';
import { Sparkles, ArrowRight, Camera, Wand2, Star, Zap, Image as ImageIcon, Type, Layout, X, Ratio, Check } from 'lucide-react';

interface CreateTabProps {
  onSelectTemplate: (template: Template) => void;
  onQuickGenerate: (prompt: string, image?: string, formatId?: string) => void;
}

const CreateTab: React.FC<CreateTabProps> = ({ onSelectTemplate, onQuickGenerate }) => {
  const [prompt, setPrompt] = useState('');
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedFormat, setSelectedFormat] = useState(FORMATS[0]);
  const [isFormatMenuOpen, setIsFormatMenuOpen] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleEnhance = () => {
    if (!prompt) return;
    setIsEnhancing(true);
    setTimeout(() => {
        setPrompt((prev) => prev + "，大师级构图，8k分辨率，柔和光影，极简主义风格");
        setIsEnhancing(false);
    }, 800);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
              setSelectedImage(reader.result as string);
          };
          reader.readAsDataURL(file);
      }
  };

  const clearImage = () => {
      setSelectedImage(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const getIcon = (name: string, className: string) => {
    switch (name) {
      case 'Type': return <Type className={className} />;
      case 'Image': return <ImageIcon className={className} />;
      case 'Layout': return <Layout className={className} />;
      case 'Camera': return <Camera className={className} />;
      default: return <Zap className={className} />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-white relative w-full overflow-hidden font-sans">
      
      {/* --- Dynamic Background Elements --- */}
      <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-gradient-to-br from-red-100 to-pink-100 rounded-full blur-[80px] opacity-60 animate-float-fast pointer-events-none"></div>
      <div className="absolute bottom-[10%] left-[-50px] w-72 h-72 bg-gradient-to-tr from-blue-50 to-purple-50 rounded-full blur-[80px] opacity-60 animate-float pointer-events-none"></div>

      {/* Main Scroll Content */}
      <div className="flex-1 overflow-y-auto px-4 md:px-6 pb-32 no-scrollbar relative z-10">
        <div className="max-w-4xl mx-auto pt-10 md:pt-16">
            
            {/* --- HERO SECTION --- */}
            <div className="flex flex-col items-center text-center mb-8 relative">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-gray-900 leading-tight">
                   免费生成<span className="text-rednote mx-2 relative inline-block">
                       爆款
                       <svg className="absolute w-full h-2 bottom-0 left-0 text-rednote opacity-20" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none"/></svg>
                   </span>图文
                </h1>
                
                {/* Input Area */}
                <div className="w-full bg-white border border-gray-100 rounded-[32px] p-2 shadow-2xl shadow-gray-200/50 relative group transition-all hover:border-rednote/20 z-20">
                    <div className="relative p-4 md:p-6">
                        <textarea 
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="输入你的创意: “周末去海边野餐的胶片感照片”、“适合打工人的极简语录”..."
                            className="w-full h-28 md:h-36 bg-transparent text-gray-800 text-lg placeholder-gray-300 font-medium resize-none focus:outline-none"
                        />
                        
                        {/* Image Preview Overlay */}
                        {selectedImage && (
                            <div className="absolute top-4 right-4 w-20 h-20 md:w-24 md:h-24 rounded-xl border-2 border-white shadow-lg overflow-hidden group/img">
                                <img src={selectedImage} alt="Selected" className="w-full h-full object-cover" />
                                <button 
                                    onClick={clearImage}
                                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity"
                                >
                                    <X className="w-6 h-6 text-white" />
                                </button>
                            </div>
                        )}
                        
                        {/* Format Selection Trigger */}
                        <div className="absolute bottom-4 right-4">
                            <button 
                                onClick={() => setIsFormatMenuOpen(!isFormatMenuOpen)}
                                className="flex items-center space-x-2 bg-gray-50 hover:bg-gray-100 px-3 py-1.5 rounded-full border border-gray-200 text-xs font-bold text-gray-600 transition-colors"
                            >
                                <Ratio className="w-3.5 h-3.5" />
                                <span>{selectedFormat.label}</span>
                            </button>
                        </div>
                    </div>

                    {/* Format Selection Modal (Popover) */}
                    {isFormatMenuOpen && (
                        <div className="absolute top-[105%] left-0 right-0 bg-white rounded-3xl p-4 shadow-2xl border border-gray-100 z-50 animate-slide-up">
                            <div className="flex items-center justify-between mb-3 px-1">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">选择发布平台 (Format)</span>
                                <button onClick={() => setIsFormatMenuOpen(false)}><X className="w-4 h-4 text-gray-400" /></button>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {FORMATS.map(f => (
                                    <button 
                                        key={f.id}
                                        onClick={() => { setSelectedFormat(f); setIsFormatMenuOpen(false); }}
                                        className={`relative h-24 rounded-2xl overflow-hidden group transition-all duration-300 ${selectedFormat.id === f.id ? 'ring-2 ring-offset-2 ring-rednote scale-[1.02]' : 'hover:scale-[1.02]'}`}
                                    >
                                        <div className={`absolute inset-0 bg-gradient-to-br ${f.color} opacity-90 transition-opacity`}></div>
                                        <div className="absolute inset-0 p-3 flex flex-col justify-between text-white">
                                            <div className="flex justify-between items-start">
                                                <div className="bg-white/20 p-1.5 rounded-lg backdrop-blur-sm">
                                                    {/* Ideally Dynamic Icon */}
                                                    <Layout className="w-4 h-4" /> 
                                                </div>
                                                {selectedFormat.id === f.id && <div className="bg-white text-rednote rounded-full p-0.5"><Check className="w-3 h-3" strokeWidth={4}/></div>}
                                            </div>
                                            <div>
                                                <div className="font-bold text-sm">{f.label}</div>
                                                <div className="text-[10px] opacity-80">{f.subLabel}</div>
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    {/* Toolbar */}
                    <div className="bg-gray-50/80 rounded-[24px] p-2 flex items-center justify-between relative z-10">
                        <div className="flex space-x-2 pl-2">
                            <input 
                                type="file" 
                                ref={fileInputRef} 
                                onChange={handleImageUpload} 
                                accept="image/*" 
                                className="hidden" 
                            />
                            <button 
                                onClick={() => fileInputRef.current?.click()}
                                className={`p-3 rounded-full border transition-all ${selectedImage ? 'bg-rednote text-white border-rednote' : 'bg-white border-gray-100 text-gray-500 hover:text-black hover:border-gray-300'}`}
                                title="上传图片"
                            >
                                <Camera className="w-5 h-5" />
                            </button>
                            <button 
                                onClick={handleEnhance}
                                disabled={isEnhancing}
                                className={`flex items-center space-x-2 px-4 py-3 rounded-full border transition-all ${isEnhancing ? 'bg-yellow-50 border-yellow-200 text-yellow-600' : 'bg-white border-gray-100 text-gray-500 hover:text-yellow-600 hover:border-yellow-200'}`}
                            >
                                <Star className={`w-4 h-4 ${isEnhancing ? 'fill-yellow-500 animate-spin' : 'fill-transparent'}`} />
                                <span className="text-sm font-bold hidden md:inline">AI 润色</span>
                            </button>
                        </div>

                        {/* GENERATE BUTTON (Logo Style) */}
                        <button 
                            onClick={() => onQuickGenerate(prompt, selectedImage || undefined, selectedFormat.id)}
                            disabled={!prompt.trim() && !selectedImage}
                            className={`h-12 md:h-14 px-1 rounded-full transition-all transform active:scale-95 flex items-center
                                ${prompt.trim() || selectedImage
                                    ? 'bg-black text-white pr-6 hover:shadow-lg hover:-translate-y-1' 
                                    : 'bg-gray-100 text-gray-400 pr-6 cursor-not-allowed'}
                            `}
                        >
                            <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center mr-3 border-2 border-transparent">
                                <div className="w-5 h-5 md:w-6 md:h-6 rounded-full orb-logo"></div>
                            </div>
                            <span className="font-bold text-sm md:text-base tracking-wide">生成笔记</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* --- TEMPLATES SECTION --- */}
            <div className="flex items-center space-x-3 mb-6 px-2">
                <div className="w-1.5 h-6 bg-rednote rounded-full"></div>
                <h2 className="text-xl font-bold text-gray-900">创意模版</h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {TEMPLATES.map((template) => (
                    <div 
                        key={template.id} 
                        onClick={() => onSelectTemplate(template)}
                        className="group relative cursor-pointer"
                    >
                        <div className="aspect-[3/4] rounded-2xl overflow-hidden relative border border-gray-100 bg-white transition-all duration-300 group-hover:scale-[1.02] group-hover:shadow-xl group-hover:border-rednote/10">
                            {/* Template Preview (Cover Style) */}
                            <div className={`absolute inset-0 ${template.previewColor} opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                            <div className="absolute inset-0 opacity-[0.05]" style={{backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '16px 16px'}}></div>
                            
                            {/* Content */}
                            <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-3 group-hover:-translate-y-2 transition-transform duration-300">
                                    {getIcon(template.icon, "w-6 h-6 text-gray-800")}
                                </div>
                                <h3 className="font-bold text-gray-900">{template.name}</h3>
                                <div className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0">
                                    <span className="text-xs font-bold text-rednote bg-rednote/5 px-2 py-1 rounded-full">点击使用</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

        </div>
      </div>
    </div>
  );
};

export default CreateTab;
