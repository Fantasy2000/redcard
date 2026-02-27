
import React, { useState } from 'react';
import HomeTab from './components/HomeTab';
import CreateTab from './components/CreateTab';
import MeTab from './components/MeTab';
import EditorView from './components/EditorView';
import DesktopSidebar from './components/DesktopSidebar';
import { Store, User, Sparkles } from 'lucide-react'; // Store icon instead of Home
import { TEMPLATES } from './constants';
import { Tab, Template } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('create');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [initialPrompt, setInitialPrompt] = useState<string>('');
  const [initialImage, setInitialImage] = useState<string | undefined>(undefined);
  const [initialFormatId, setInitialFormatId] = useState<string | undefined>(undefined);

  const handleQuickGenerate = (prompt: string, image?: string, formatId?: string) => {
    setInitialPrompt(prompt);
    setInitialImage(image);
    setInitialFormatId(formatId);
    setSelectedTemplate(TEMPLATES[0]); 
  };

  const handleTemplateSelect = (template: Template) => {
    setInitialPrompt(''); 
    setInitialImage(undefined);
    setInitialFormatId(undefined);
    setSelectedTemplate(template);
  };

  const renderContent = () => {
    if (activeTab === 'create' && selectedTemplate) {
        return (
          <EditorView 
            template={selectedTemplate} 
            initialPrompt={initialPrompt}
            initialImage={initialImage}
            initialFormatId={initialFormatId}
            onBack={() => {
              setSelectedTemplate(null);
              setInitialPrompt('');
              setInitialImage(undefined);
              setInitialFormatId(undefined);
            }} 
          />
        );
    }

    switch (activeTab) {
      case 'home':
        return <HomeTab />;
      case 'create':
        return <CreateTab onSelectTemplate={handleTemplateSelect} onQuickGenerate={handleQuickGenerate} />;
      case 'me':
        return <MeTab />;
      default:
        return <CreateTab onSelectTemplate={handleTemplateSelect} onQuickGenerate={handleQuickGenerate} />;
    }
  };

  const isEditorMode = activeTab === 'create' && selectedTemplate;

  return (
    <div className="w-full h-full flex overflow-hidden relative text-gray-900 font-sans bg-gray-50">
        
        {/* --- DESKTOP SIDEBAR --- */}
        {!isEditorMode && (
          <div className="relative z-20 h-full hidden md:block shadow-xl">
            <DesktopSidebar 
              activeTab={activeTab} 
              setActiveTab={(t) => { setActiveTab(t); setSelectedTemplate(null); }} 
              onCompose={() => { setActiveTab('create'); setSelectedTemplate(null); }}
            />
          </div>
        )}

        {/* --- MAIN CONTENT AREA --- */}
        <div className="flex-1 h-full relative z-10 overflow-hidden flex flex-col bg-white/50">
            {renderContent()}
        </div>

        {/* --- MOBILE FLOATING CAPSULE NAVIGATION --- */}
        {!isEditorMode && (
            <div className="md:hidden absolute bottom-8 left-0 right-0 flex justify-center z-50 pointer-events-none">
                <div className="bg-white/90 backdrop-blur-xl border border-gray-200 rounded-full px-6 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.12)] flex items-center space-x-8 pointer-events-auto transform transition-all hover:scale-105">
                    
                    {/* Market Tab */}
                    <button 
                        onClick={() => setActiveTab('home')} 
                        className={`flex flex-col items-center justify-center w-10 h-10 transition-all duration-300 ${activeTab === 'home' ? 'text-black' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        <Store className="w-6 h-6" strokeWidth={activeTab === 'home' ? 2.5 : 2} />
                    </button>

                    {/* Create Button */}
                    <button 
                        onClick={() => {
                            setActiveTab('create');
                            setSelectedTemplate(null);
                        }} 
                        className={`
                            w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300
                            ${activeTab === 'create' 
                                ? 'bg-black text-white shadow-lg shadow-black/30' 
                                : 'bg-gradient-to-tr from-rednote to-pink-600 text-white shadow-md shadow-red-500/30 hover:scale-110'
                            }
                        `}
                    >
                        <Sparkles className="w-6 h-6 fill-current" />
                    </button>

                    {/* Me Tab */}
                    <button 
                        onClick={() => setActiveTab('me')} 
                        className={`flex flex-col items-center justify-center w-10 h-10 transition-all duration-300 ${activeTab === 'me' ? 'text-black' : 'text-gray-400 hover:text-gray-600'}`}
                    >
                        <User className="w-6 h-6" strokeWidth={activeTab === 'me' ? 2.5 : 2} />
                    </button>
                </div>
            </div>
        )}
    </div>
  );
};

export default App;
