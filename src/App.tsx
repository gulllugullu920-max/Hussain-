import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { XmlStudio } from './components/XmlStudio';
import { ThreeStudio } from './components/ThreeStudio';
import { PresetsStudio } from './components/PresetsStudio';
import { ToolsStudio } from './components/ToolsStudio';
import { AcademyStudio } from './components/AcademyStudio';
import { PhotoStudio } from './components/PhotoStudio';
import { AudioStudio } from './components/AudioStudio';
import { ExportStudio } from './components/ExportStudio';
import { ActiveTab } from './types';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [devicePreview, setDevicePreview] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard
            setActiveTab={setActiveTab}
            xmlCount={1}
            modelCount={1}
            presetCount={4}
            tutorialCount={4}
          />
        );
      case 'xml':
        return <XmlStudio />;
      case 'three':
        return <ThreeStudio />;
      case 'presets':
        return <PresetsStudio />;
      case 'tools':
        return <ToolsStudio />;
      case 'academy':
        return <AcademyStudio />;
      case 'photo':
        return <PhotoStudio />;
      case 'audio':
        return <AudioStudio />;
      case 'export':
        return <ExportStudio />;
      default:
        return <Dashboard setActiveTab={setActiveTab} xmlCount={1} modelCount={1} presetCount={4} tutorialCount={4} />;
    }
  };

  const getDeviceFrameClass = () => {
    switch (devicePreview) {
      case 'tablet':
        return 'max-w-4xl mx-auto border-4 border-emerald-500/30 shadow-2xl rounded-3xl my-6 overflow-hidden bg-[#050505] transition-all duration-300';
      case 'mobile':
        return 'max-w-sm mx-auto border-8 border-emerald-500/30 shadow-2xl rounded-[40px] my-6 overflow-hidden bg-[#050505] transition-all duration-300';
      default:
        return 'w-full transition-all duration-300';
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-gray-100 flex font-sans selection:bg-emerald-500 selection:text-black">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-72 flex flex-col min-w-0">
        <Header
          activeTab={activeTab}
          setMobileOpen={setMobileOpen}
          devicePreview={devicePreview}
          setDevicePreview={setDevicePreview}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <div className={getDeviceFrameClass()}>
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
