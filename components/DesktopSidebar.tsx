
import React from 'react';
import { Store, Sparkles, User, Settings, Compass, PenTool } from 'lucide-react';
import { Tab } from '../types';
import { CURRENT_USER } from '../constants';

interface DesktopSidebarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  onCompose: () => void;
}

const DesktopSidebar: React.FC<DesktopSidebarProps> = ({ activeTab, setActiveTab, onCompose }) => {
  return (
    <div className="hidden md:flex flex-col w-[260px] h-full bg-white border-r border-gray-100 p-6 relative z-50">
      {/* Brand */}
      <div className="flex items-center space-x-3 mb-10 px-2">
        <div className="w-8 h-8 rounded-full orb-logo"></div>
        <span className="text-xl font-extrabold tracking-tight text-black">RedNote</span>
      </div>

      {/* Navigation */}
      <div className="space-y-1 flex-1">
        <NavItem 
          icon={<Store className="w-5 h-5" />} 
          label="创意市场" 
          active={activeTab === 'home'} 
          onClick={() => setActiveTab('home')} 
        />
        <NavItem 
          icon={<Compass className="w-5 h-5" />} 
          label="探索" 
          active={false} 
          onClick={() => {}} 
        />
        <NavItem 
          icon={<User className="w-5 h-5" />} 
          label="我的空间" 
          active={activeTab === 'me'} 
          onClick={() => setActiveTab('me')} 
        />
      </div>

      {/* Artistic Create Action */}
      <div className="mb-8">
           <button 
             onClick={onCompose}
             className="w-full group relative overflow-hidden rounded-2xl bg-black text-white transition-all duration-300 shadow-xl shadow-black/10 p-4 text-left hover:scale-[1.02] hover:shadow-black/20"
           >
             <div className="absolute top-[-50%] right-[-50%] w-24 h-24 bg-white/20 rounded-full blur-2xl group-hover:bg-white/30 transition-colors"></div>
             
             <div className="relative z-10 flex items-center justify-between mb-3">
                <span className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-all border border-white/10">
                    <PenTool className="w-4 h-4 text-white" />
                </span>
                <Sparkles className="w-4 h-4 text-yellow-300 opacity-80 animate-pulse" />
             </div>
             
             <div className="relative z-10">
                <h3 className="font-bold text-sm">开始创作</h3>
                <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wide">AI Graphic Generator</p>
             </div>
           </button>
      </div>

      {/* User Mini Profile */}
      <div className="pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-3 p-2 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors group">
           <img src={CURRENT_USER.avatar} className="w-8 h-8 rounded-full border border-gray-200" alt="avatar" />
           <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-gray-900 truncate">{CURRENT_USER.name}</div>
              <div className="text-[10px] text-gray-400">Pro Account</div>
           </div>
           <Settings className="w-4 h-4 text-gray-400 group-hover:text-black transition-colors" />
        </div>
      </div>
    </div>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode, label: string, active: boolean, onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${active ? 'bg-gray-100 text-black font-bold' : 'text-gray-500 hover:text-black hover:bg-gray-50'}`}
  >
    <span className={`relative z-10`}>{icon}</span>
    <span className={`relative z-10 text-sm`}>{label}</span>
  </button>
);

export default DesktopSidebar;
