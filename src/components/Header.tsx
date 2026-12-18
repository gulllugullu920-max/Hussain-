import React from 'react';
import { Menu, Search, Bell, Sparkles, Smartphone, Monitor, Tablet } from 'lucide-react';
import { ActiveTab } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  setMobileOpen: (open: boolean) => void;
  devicePreview: 'desktop' | 'tablet' | 'mobile';
  setDevicePreview: (device: 'desktop' | 'tablet' | 'mobile') => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setMobileOpen,
  devicePreview,
  setDevicePreview
}) => {
  const titles: Record<ActiveTab, { title: string; subtitle: string }> = {
    dashboard: { title: 'Command Dashboard', subtitle: 'System overview and quick access modules' },
    xml: { title: 'XML Studio', subtitle: 'Write, validate with DOMParser, and export professional XML' },
    three: { title: '3D Models Studio', subtitle: 'Interactive Three.js GLB/GLTF viewer & emerald neon environment' },
    presets: { title: 'Editing Presets', subtitle: 'Browse, filter, import and export professional editing presets' },
    tools: { title: 'Editing Tools', subtitle: 'Official app links, version info, and safe compatibility guidance' },
    academy: { title: 'Editing Academy', subtitle: 'Master classes, tutorials, and text-to-speech learning' },
    photo: { title: 'PNG & Photo Studio', subtitle: 'Image library, uploads, and chroma-key background removal' },
    audio: { title: 'Audio Studio', subtitle: 'Microphone recording, music prompt generator & audio playback' },
    export: { title: 'Ultimate Export Settings', subtitle: 'High-res 4K/1080p, FPS, and multi-format professional rendering' }
  };

  return (
    <header className="sticky top-0 z-30 bg-[#050807]/80 backdrop-blur-xl border-b border-emerald-500/20 px-4 lg:px-8 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <button
          onClick={() => setMobileOpen(true)}
          className="lg:hidden p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/20"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div>
          <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-100 to-emerald-400">
            {titles[activeTab].title}
          </h2>
          <p className="text-xs text-gray-400 hidden sm:block">
            {titles[activeTab].subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        {/* Device Viewport Toggle */}
        <div className="hidden md:flex items-center bg-black/60 rounded-xl p-1 border border-emerald-500/20">
          <button
            onClick={() => setDevicePreview('desktop')}
            className={`p-2 rounded-lg text-xs flex items-center gap-1.5 transition-all ${
              devicePreview === 'desktop' ? 'bg-emerald-500 text-black font-bold glow-emerald' : 'text-gray-400 hover:text-white'
            }`}
            title="Desktop View"
          >
            <Monitor className="w-4 h-4" />
            <span className="hidden xl:inline">Desktop</span>
          </button>
          <button
            onClick={() => setDevicePreview('tablet')}
            className={`p-2 rounded-lg text-xs flex items-center gap-1.5 transition-all ${
              devicePreview === 'tablet' ? 'bg-emerald-500 text-black font-bold glow-emerald' : 'text-gray-400 hover:text-white'
            }`}
            title="Tablet View"
          >
            <Tablet className="w-4 h-4" />
            <span className="hidden xl:inline">Tablet</span>
          </button>
          <button
            onClick={() => setDevicePreview('mobile')}
            className={`p-2 rounded-lg text-xs flex items-center gap-1.5 transition-all ${
              devicePreview === 'mobile' ? 'bg-emerald-500 text-black font-bold glow-emerald' : 'text-gray-400 hover:text-white'
            }`}
            title="Mobile View"
          >
            <Smartphone className="w-4 h-4" />
            <span className="hidden xl:inline">Mobile</span>
          </button>
        </div>

        {/* Pro Badge */}
        <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
          <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
          <span>INFINITY PRO ACTIVE</span>
        </div>
      </div>
    </header>
  );
};
