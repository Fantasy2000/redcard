
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Search, X, Copy, Bookmark, ArrowRight, ChevronLeft, ChevronRight, Heart, Share2, Sparkles, MoreHorizontal, Terminal } from 'lucide-react';
import { MOCK_POSTS, BANNERS } from '../constants';
import { Post, Banner } from '../types';

const HomeTab: React.FC = () => {
  const [selectedPostIndex, setSelectedPostIndex] = useState<number | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
        searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleNext = useCallback(() => {
    if (selectedPostIndex === null) return;
    setSelectedPostIndex((prev) => (prev !== null && prev < MOCK_POSTS.length - 1 ? prev + 1 : 0));
  }, [selectedPostIndex]);

  const handlePrev = useCallback(() => {
    if (selectedPostIndex === null) return;
    setSelectedPostIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : MOCK_POSTS.length - 1));
  }, [selectedPostIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPostIndex === null) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') setSelectedPostIndex(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPostIndex, handleNext, handlePrev]);

  return (
    <div className="flex flex-col h-full bg-white relative w-full font-sans">
      
      {/* --- HEADER: Logo + Search --- */}
      <div className="sticky top-0 z-30 px-5 py-4 bg-white/90 backdrop-blur-md flex items-center justify-between border-b border-gray-50/50">
        <div className="flex items-center space-x-3 select-none cursor-pointer" onClick={() => {}}>
             <div className="w-8 h-8 rounded-full orb-logo animate-pulse-soft"></div>
             <span className="text-xl font-extrabold tracking-tight text-black">RedNote</span>
        </div>

        <button 
            onClick={() => setIsSearchOpen(true)}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
        >
            <Search className="w-6 h-6 text-gray-800" strokeWidth={2.5} />
        </button>
      </div>

      {/* --- SEARCH OVERLAY --- */}
      {isSearchOpen && (
          <div className="absolute inset-0 z-50 bg-white p-6 animate-fade-in flex flex-col">
              <div className="flex items-center space-x-3 mb-8">
                  <div className="flex-1 relative bg-gray-100 rounded-full">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input 
                        ref={searchInputRef}
                        type="text" 
                        placeholder="搜索灵感..." 
                        className="w-full bg-transparent py-3 pl-12 pr-4 text-base focus:outline-none"
                      />
                  </div>
                  <button onClick={() => setIsSearchOpen(false)} className="text-gray-900 font-bold px-2">取消</button>
              </div>
              <div className="space-y-4">
                  <h3 className="text-sm font-bold text-gray-400">热门创意</h3>
                  <div className="flex flex-wrap gap-3">
                      {['极简排版', '日系滤镜', '标题生成', '节日海报', 'OOTD', '探店'].map(tag => (
                          <span key={tag} className="px-4 py-2 bg-gray-50 rounded-full text-sm text-gray-600 font-medium cursor-pointer hover:bg-rednote/10 hover:text-rednote transition-colors">
                              {tag}
                          </span>
                      ))}
                  </div>
              </div>
          </div>
      )}

      {/* --- CONTENT AREA --- */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-32">
        <div className="max-w-6xl mx-auto px-4 pt-4">
            
            <CreativeCarousel banners={BANNERS} />

            {/* SPACER (Removed Tabs) */}
            <div className="h-6"></div>

            <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4 pb-10">
                {MOCK_POSTS.map((post, idx) => (
                    <div key={post.id} className="break-inside-avoid">
                        <MarketCard post={post} onClick={() => setSelectedPostIndex(idx)} index={idx} />
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* --- IMMERSIVE DETAIL MODAL --- */}
      {selectedPostIndex !== null && (
          <PostDetailModal 
            post={MOCK_POSTS[selectedPostIndex]} 
            onClose={() => setSelectedPostIndex(null)}
            onNext={handleNext}
            onPrev={handlePrev}
          />
      )}
    </div>
  );
};

// --- SUB-COMPONENTS ---

const CreativeCarousel: React.FC<{ banners: Banner[] }> = ({ banners }) => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => setIndex((i) => (i + 1) % banners.length), 4000);
        return () => clearInterval(timer);
    }, [banners.length]);

    return (
        <div className="relative w-full h-56 md:h-80 rounded-2xl overflow-hidden bg-gray-100 shadow-sm group">
            {banners.map((b, i) => (
                <div 
                    key={b.id}
                    className={`absolute inset-0 transition-all duration-700 ease-in-out ${i === index ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
                >
                    <img src={b.imageUrl} className="w-full h-full object-cover" alt="" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6 md:p-10">
                        <h2 className="text-white text-2xl md:text-4xl font-bold mb-1 translate-y-0 transition-transform">{b.title}</h2>
                        <p className="text-white/80 text-sm md:text-base">{b.subtitle}</p>
                    </div>
                </div>
            ))}
            <div className="absolute bottom-4 right-4 flex space-x-1.5">
                {banners.map((_, i) => (
                    <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? 'w-6 bg-white' : 'w-1.5 bg-white/50'}`} />
                ))}
            </div>
        </div>
    );
};

const MarketCard: React.FC<{ post: Post; onClick: () => void; index: number }> = ({ post, onClick, index }) => (
    <div 
        onClick={onClick}
        className="group cursor-pointer animate-slide-up bg-white mb-4"
        style={{ animationDelay: `${index * 50}ms` }}
    >
        <div className="relative rounded-xl overflow-hidden mb-2 bg-gray-100">
            <img src={post.imageUrl} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
        </div>
        <h3 className="font-bold text-[14px] leading-snug text-gray-900 line-clamp-2 mb-1 group-hover:text-rednote transition-colors">
            {post.title}
        </h3>
        <div className="flex items-center justify-between mt-1.5">
            <div className="flex items-center space-x-1.5">
                <div className="w-4 h-4 rounded-full bg-gray-200 overflow-hidden">
                    <img src={`https://picsum.photos/50/50?random=${post.id}9`} className="w-full h-full object-cover" />
                </div>
                <span className="text-[11px] text-gray-500">{post.author}</span>
            </div>
            <Heart className="w-3.5 h-3.5 text-gray-300" />
        </div>
    </div>
);

// --- NEW IMMERSIVE PARALLAX MODAL ---
const PostDetailModal: React.FC<{ post: Post; onClose: () => void; onNext: () => void; onPrev: () => void }> = ({ post, onClose, onNext, onPrev }) => {
    // Prevent body scroll
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = 'auto'; };
    }, []);

    // Scroll Interaction Logic (Mobile)
    const [scrollProgress, setScrollProgress] = useState(0);
    const handleMobileScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const scrollTop = e.currentTarget.scrollTop;
        // Calculate progress 0 to 1 based on first 300px scroll
        const progress = Math.min(scrollTop / 300, 1);
        setScrollProgress(progress);
    };

    const [isCopied, setIsCopied] = useState(false);
    const handleCopy = () => {
        if (post.prompt) {
            navigator.clipboard.writeText(post.prompt);
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex justify-center animate-fade-in bg-black">
            
            {/* Desktop: Navigation Arrows */}
            <button onClick={(e) => { e.stopPropagation(); onPrev(); }} className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-[60] text-white/50 hover:text-white transition-colors bg-black/20 p-3 rounded-full backdrop-blur-md group">
                <ChevronLeft className="w-8 h-8 group-hover:-translate-x-1 transition-transform" />
            </button>
            <button onClick={(e) => { e.stopPropagation(); onNext(); }} className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-[60] text-white/50 hover:text-white transition-colors bg-black/20 p-3 rounded-full backdrop-blur-md group">
                <ChevronRight className="w-8 h-8 group-hover:translate-x-1 transition-transform" />
            </button>
            
            {/* Close Button: Hidden on mobile (use back arrow), Visible on desktop */}
            <button onClick={onClose} className="hidden md:flex fixed top-6 right-6 z-[70] text-white hover:text-gray-200 bg-white/10 hover:bg-white/20 p-2 rounded-full backdrop-blur-xl transition-all border border-white/10">
                 <X className="w-6 h-6" />
            </button>

            {/* --- DESKTOP LAYOUT (Split View) --- */}
            <div className="hidden md:flex w-full h-full items-center justify-center p-8" onClick={onClose}>
                <div 
                    className="relative w-[1100px] h-[90vh] bg-white rounded-3xl shadow-2xl flex overflow-hidden animate-pop"
                    onClick={(e) => e.stopPropagation()} 
                >
                     {/* Left: Image */}
                     <div className="w-[60%] h-full bg-black relative group overflow-hidden">
                        <img src={post.imageUrl} className="w-full h-full object-cover opacity-95 group-hover:scale-105 transition-transform duration-1000 ease-out" alt="detail" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-50"></div>
                     </div>

                     {/* Right: Info */}
                     <div className="w-[40%] h-full flex flex-col bg-white relative">
                        <div className="px-8 py-6 flex items-center justify-between border-b border-gray-50">
                            <div className="flex items-center space-x-3">
                                <img src={`https://picsum.photos/50/50?random=${post.id}9`} className="w-10 h-10 rounded-full border border-gray-100" />
                                <div>
                                    <h4 className="font-bold text-sm text-gray-900">{post.author}</h4>
                                    <p className="text-xs text-gray-400">已关注</p>
                                </div>
                            </div>
                            <button className="text-gray-400 hover:text-gray-900"><MoreHorizontal className="w-5 h-5" /></button>
                        </div>

                        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6 no-scrollbar">
                            <h1 className="text-2xl font-bold text-gray-900 leading-snug">{post.title}</h1>
                            
                            {/* Desktop Prompt Card (Light Theme) */}
                            <div className="bg-gray-50 border border-gray-100 p-5 rounded-2xl relative overflow-hidden group hover:border-rednote/20 transition-colors">
                                <div className="flex items-center justify-between mb-3 border-b border-gray-200 pb-2">
                                    <div className="flex items-center space-x-2">
                                        <Terminal className="w-4 h-4 text-rednote" />
                                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">AI Prompt</span>
                                    </div>
                                    <button onClick={handleCopy} className="text-gray-400 hover:text-rednote transition-colors flex items-center space-x-1">
                                        {isCopied ? <span className="text-xs font-bold text-green-500">已复制</span> : <Copy className="w-4 h-4" />}
                                    </button>
                                </div>
                                <div className="max-h-80 overflow-y-auto no-scrollbar">
                                    <p className="text-sm text-gray-700 font-mono leading-relaxed selection:bg-rednote/20 selection:text-rednote">
                                        {post.prompt}
                                    </p>
                                </div>
                            </div>

                            <div className="text-xs text-gray-300 pt-4">发布于 {post.publishDate}</div>
                        </div>

                        <div className="p-6 border-t border-gray-50 flex items-center justify-between bg-white">
                             <div className="flex space-x-4">
                                <button className="flex flex-col items-center space-y-1 text-gray-400 hover:text-rednote transition-colors">
                                    <Heart className="w-6 h-6" />
                                    <span className="text-[10px] font-bold">1.2k</span>
                                </button>
                                <button className="flex flex-col items-center space-y-1 text-gray-400 hover:text-yellow-500 transition-colors">
                                    <Bookmark className="w-6 h-6" />
                                    <span className="text-[10px] font-bold">542</span>
                                </button>
                             </div>
                             <button className="bg-rednote text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-red-500/20 hover:scale-105 transition-transform flex items-center space-x-2">
                                <span>使用模版</span>
                                <ArrowRight className="w-4 h-4" />
                             </button>
                        </div>
                     </div>
                </div>
            </div>

            {/* --- MOBILE LAYOUT (Interactive Parallax) --- */}
            <div 
                className="md:hidden w-full h-full overflow-y-auto no-scrollbar relative perspective-1px"
                onScroll={handleMobileScroll}
            >
                {/* 1. Dynamic Background Image Layer */}
                <div 
                    className="fixed top-0 left-0 w-full h-[60vh] z-0 will-change-transform"
                    style={{ 
                        transform: `scale(${1 + scrollProgress * 0.1}) translateY(-${scrollProgress * 40}px)`,
                        filter: `blur(${scrollProgress * 12}px) brightness(${1 - scrollProgress * 0.4})`
                    }}
                >
                    <img src={post.imageUrl} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80"></div>
                </div>

                {/* 2. Dynamic Top Nav */}
                <div 
                    className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-4 transition-all duration-300 ${scrollProgress > 0.8 ? 'bg-white/90 backdrop-blur-md shadow-sm' : ''}`}
                >
                    <button onClick={onClose} className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${scrollProgress > 0.8 ? 'bg-gray-100 text-black' : 'bg-black/20 backdrop-blur-md text-white'}`}>
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                    {scrollProgress > 0.8 && <span className="text-sm font-bold text-gray-900 animate-fade-in">{post.author}</span>}
                    <div className="flex space-x-3">
                         <button className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${scrollProgress > 0.8 ? 'bg-gray-100 text-black' : 'bg-black/20 backdrop-blur-md text-white'}`}>
                            <Share2 className="w-4 h-4" />
                         </button>
                    </div>
                </div>

                {/* 3. Spacer to push content down (Adjusted for nice initial reveal) */}
                <div className="h-[55vh] w-full pointer-events-none"></div>

                {/* 4. Sliding Content Sheet (Interactive) */}
                <div 
                    className="relative z-10 bg-white min-h-[70vh] rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.15)] pb-32 animate-slide-up"
                    style={{ transform: `translateY(${Math.max(0, -scrollProgress * 20)}px)` }} // Slight upward pull feel
                >
                    <div className="w-full flex justify-center pt-3 pb-1 cursor-grab active:cursor-grabbing">
                        <div className="w-12 h-1.5 bg-gray-200 rounded-full"></div>
                    </div>
                    
                    <div className="px-6 mt-4 space-y-6">
                        {/* Title & Author */}
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">{post.title}</h1>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                    <img src={`https://picsum.photos/50/50?random=${post.id}9`} className="w-10 h-10 rounded-full border border-gray-100" />
                                    <div>
                                        <div className="font-bold text-sm text-gray-900">{post.author}</div>
                                        <div className="text-[10px] text-gray-500">{post.publishDate}</div>
                                    </div>
                                </div>
                                <button className="bg-black text-white px-5 py-2 text-xs font-bold rounded-full shadow-lg shadow-black/20 transform active:scale-95 transition-transform">关注</button>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="h-px bg-gray-100 w-full"></div>

                        {/* Mobile Prompt Card (Light Elegant Theme) */}
                        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 shadow-sm relative overflow-hidden group">
                             {/* Header */}
                             <div className="flex items-center justify-between mb-4 border-b border-gray-200 pb-3">
                                <div className="flex items-center space-x-2">
                                    <Sparkles className="w-4 h-4 text-rednote" />
                                    <span className="text-[10px] font-bold text-gray-500 tracking-wider">提示词 (PROMPT)</span>
                                </div>
                                <button 
                                    onClick={handleCopy}
                                    className="px-3 py-1 bg-white border border-gray-200 rounded-full text-[10px] font-bold text-gray-600 transition-colors flex items-center space-x-1 active:bg-gray-100"
                                >
                                    {isCopied ? <span className="text-green-500">已复制</span> : <><span>复制</span><Copy className="w-3 h-3 ml-1"/></>}
                                </button>
                             </div>
                             
                             {/* Content */}
                             <div className="relative">
                                 <p className="text-sm text-gray-700 font-mono leading-relaxed break-words whitespace-pre-wrap select-text selection:bg-rednote/20">
                                     {post.prompt}
                                 </p>
                             </div>
                        </div>

                        {/* Tags (Bottom) */}
                        <div className="flex flex-wrap gap-2 pt-2">
                            <span className="text-blue-600 text-sm font-medium">#{post.tag || '创意灵感'}</span>
                            <span className="text-blue-600 text-sm font-medium">#AI绘画</span>
                            <span className="text-blue-600 text-sm font-medium">#RedNote</span>
                        </div>
                    </div>
                </div>

                {/* 5. Mobile Bottom Actions (Fixed) */}
                <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur-xl border-t border-gray-100 z-50 flex items-center justify-between pb-8">
                     <div className="flex items-center space-x-6 px-4">
                        <div className="flex flex-col items-center space-y-0.5 text-gray-600 active:scale-90 transition-transform">
                             <Heart className="w-6 h-6" />
                             <span className="text-[10px] font-bold">1.2k</span>
                        </div>
                        <div className="flex flex-col items-center space-y-0.5 text-gray-600 active:scale-90 transition-transform">
                             <Bookmark className="w-6 h-6" />
                             <span className="text-[10px] font-bold">Collect</span>
                        </div>
                     </div>
                     <button className="bg-rednote text-white px-8 py-3 rounded-full font-bold text-sm shadow-lg shadow-red-500/30 active:scale-95 transition-transform flex items-center space-x-2">
                         <Sparkles className="w-4 h-4 fill-white" />
                         <span>立即生成同款</span>
                     </button>
                </div>
            </div>
        </div>
    );
};

export default HomeTab;
