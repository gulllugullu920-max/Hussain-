import React from 'react';
import { 
  FileCode, 
  Box, 
  Sliders, 
  Wrench, 
  GraduationCap, 
  Image as ImageIcon, 
  Mic, 
  Download, 
  ArrowUpRight, 
  ShieldCheck, 
  Cpu, 
  Zap, 
  CheckCircle2,
  Terminal,
  Layers,
  Sparkles
} from 'lucide-react';
import { ActiveTab } from '../types';

interface DashboardProps {
  setActiveTab: (tab: ActiveTab) => void;
  xmlCount: number;
  modelCount: number;
  presetCount: number;
  tutorialCount: number;
}

export const Dashboard: React.FC<DashboardProps> = ({
  setActiveTab,
  xmlCount,
  modelCount,
  presetCount,
  tutorialCount
}) => {
  const stats = [
    { label: 'Validated XML Files', value: xmlCount.toString(), icon: <FileCode className="w-6 h-6 text-emerald-400" />, tab: 'xml' as ActiveTab },
    { label: '3D Models Loaded', value: modelCount.toString(), icon: <Box className="w-6 h-6 text-emerald-400" />, tab: 'three' as ActiveTab },
    { label: 'Active Presets', value: presetCount.toString(), icon: <Sliders className="w-6 h-6 text-emerald-400" />, tab: 'presets' as ActiveTab },
    { label: 'Academy Tutorials', value: tutorialCount.toString(), icon: <GraduationCap className="w-6 h-6 text-emerald-400" />, tab: 'academy' as ActiveTab },
  ];

  const quickModules = [
    {
      title: 'XML Studio',
      description: 'DOMParser syntax verification, live editing, and real file export.',
      icon: <FileCode className="w-8 h-8 text-emerald-400" />,
      tab: 'xml' as ActiveTab,
      badge: 'DOM Validated'
    },
    {
      title: '3D Models Studio',
      description: 'Three.js interactive GLB/GLTF viewer with emerald neon lighting.',
      icon: <Box className="w-8 h-8 text-emerald-400" />,
      tab: 'three' as ActiveTab,
      badge: 'WebGL Ready'
    },
    {
      title: 'Editing Presets',
      description: 'Cinematic, Cyberpunk, and Gaming grade color grading presets.',
      icon: <Sliders className="w-8 h-8 text-emerald-400" />,
      tab: 'presets' as ActiveTab,
      badge: 'Import / Export'
    },
    {
      title: 'Editing Tools',
      description: 'App directories, version info, and safe Android compatibility.',
      icon: <Wrench className="w-8 h-8 text-emerald-400" />,
      tab: 'tools' as ActiveTab,
      badge: 'Official Links'
    },
    {
      title: 'PNG & Photo Studio',
      description: 'Image library, uploads, and chroma-key background removal.',
      icon: <ImageIcon className="w-8 h-8 text-emerald-400" />,
      tab: 'photo' as ActiveTab,
      badge: 'Chroma Key'
    },
    {
      title: 'Audio Studio',
      description: 'Mic recording, prompt generator, and lossless audio playback.',
      icon: <Mic className="w-8 h-8 text-emerald-400" />,
      tab: 'audio' as ActiveTab,
      badge: 'Live Audio'
    },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl glass-panel p-8 md:p-12 border border-emerald-500/30 glow-emerald">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-xs font-bold mb-6">
            <Sparkles className="w-4 h-4" />
            <span>ULTIMATE PROFESSIONAL SUITE</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
            HmXWzX
          </h1>
          <p className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed">
            The ultimate Black & Emerald Green professional studio suite. Featuring live XML DOM validation, Three.js 3D model inspection, editing presets, audio recording, and 4K export capabilities.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => setActiveTab('xml')}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-black font-bold text-sm flex items-center gap-2 glow-emerald transition-all shadow-lg"
            >
              <FileCode className="w-5 h-5" />
              Launch XML Studio
            </button>
            <button
              onClick={() => setActiveTab('three')}
              className="px-6 py-3.5 rounded-xl bg-black/60 hover:bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 font-bold text-sm flex items-center gap-2 transition-all"
            >
              <Box className="w-5 h-5" />
              Open 3D Viewer
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            onClick={() => setActiveTab(stat.tab)}
            className="glass-panel glass-panel-hover rounded-2xl p-6 cursor-pointer transition-all duration-300 group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-colors">
                {stat.icon}
              </div>
              <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-emerald-400 transition-colors" />
            </div>
            <div className="text-3xl font-black text-white mb-1 group-hover:text-emerald-300 transition-colors">
              {stat.value}
            </div>
            <div className="text-xs text-gray-400 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Modules Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-emerald-400" />
            Professional Modules
          </h3>
          <span className="text-xs text-emerald-400 font-mono font-semibold">ALL SYSTEMS SECURE</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickModules.map((mod, idx) => (
            <div
              key={idx}
              onClick={() => setActiveTab(mod.tab)}
              className="glass-panel glass-panel-hover rounded-2xl p-6 cursor-pointer transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 group-hover:scale-110 transition-transform">
                    {mod.icon}
                  </div>
                  <span className="text-[10px] px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/30 font-semibold uppercase">
                    {mod.badge}
                  </span>
                </div>
                <h4 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
                  {mod.title}
                </h4>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  {mod.description}
                </p>
              </div>
              <div className="flex items-center text-xs font-bold text-emerald-400 group-hover:translate-x-1 transition-transform">
                <span>Access Module</span>
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
