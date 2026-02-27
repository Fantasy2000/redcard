
import React, { useState } from 'react';
import { Settings, Share2, Bookmark, Grid } from 'lucide-react';
import { CURRENT_USER, MOCK_POSTS } from '../constants';

const MeTab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'works' | 'collections'>('works');

  return (
    <div className="flex flex-col h-full bg-white text-gray-900 overflow-y-auto no-scrollbar relative w-full font-sans">
      
      {/* Header Actions */}
      <div className="flex justify-end p-6">
          <button className="p-2.5 rounded-full hover:bg-gray-50 transition-colors mr-2"><Share2 className="w-5 h-5 text-gray-600" /></button>
          <button className="p-2.5 rounded-full hover:bg-gray-50 transition-colors"><Settings className="w-5 h-5 text-gray-600" /></button>
      </div>

      <div className="max-w-3xl mx-auto w-full px-6 pb-20">
          
          {/* Profile Section (Minimal) */}
          <div className="flex flex-col items-center text-center mb-10 animate-fade-in">
             <div className="w-24 h-24 rounded-full p-1 border border-gray-100 shadow-sm mb-4">
                <img src={CURRENT_USER.avatar} alt="Avatar" className="w-full h-full rounded-full object-cover" />
             </div>
             
             <h1 className="text-2xl font-bold tracking-tight text-gray-900 mb-2">{CURRENT_USER.name}</h1>
             <p className="text-sm text-gray-500 max-w-sm leading-relaxed">{CURRENT_USER.bio}</p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center mb-8 border-b border-gray-100">
             <div className="flex space-x-16">
                 <button 
                    onClick={() => setActiveTab('works')}
                    className={`pb-3 text-sm font-bold tracking-widest uppercase transition-all flex items-center space-x-2 ${activeTab === 'works' ? 'text-black border-b-2 border-black' : 'text-gray-400 hover:text-gray-600'}`}
                 >
                    <Grid className="w-4 h-4" />
                    <span>作品</span>
                 </button>
                 <button 
                    onClick={() => setActiveTab('collections')}
                    className={`pb-3 text-sm font-bold tracking-widest uppercase transition-all flex items-center space-x-2 ${activeTab === 'collections' ? 'text-black border-b-2 border-black' : 'text-gray-400 hover:text-gray-600'}`}
                 >
                    <Bookmark className="w-4 h-4" />
                    <span>收藏</span>
                 </button>
             </div>
          </div>

          {/* Grid Content */}
          <div className="grid grid-cols-3 gap-1 md:gap-4 animate-slide-up">
              {activeTab === 'works' && MOCK_POSTS.map((post, idx) => (
                  <div key={post.id} className="aspect-[3/4] bg-gray-100 relative group cursor-pointer overflow-hidden rounded-md md:rounded-xl">
                      <img src={post.imageUrl} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                  </div>
              ))}
              
              {activeTab === 'collections' && (
                  <div className="col-span-full py-20 text-center text-gray-300 flex flex-col items-center">
                      <Bookmark className="w-8 h-8 mb-2 opacity-20" />
                      <span className="text-sm">暂无收藏内容</span>
                  </div>
              )}
          </div>
      </div>
    </div>
  );
};

export default MeTab;
