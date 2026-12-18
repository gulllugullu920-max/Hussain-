import React from 'react';
import { 
  LayoutDashboard, 
  FileCode, 
  Box, 
  Sliders, 
  Wrench, 
  GraduationCap, 
  Image as ImageIcon, 
  Mic, 
  Download,
  Terminal,
  ShieldCheck,
  Menu,
  X
} from 'lucide-react';
import { ActiveTab } from '../types';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  mobileOpen,
  setMobileOpen
}) => {
  const menuItems: { id: ActiveTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'xml', label: 'XML Studio', icon: <FileCode className="w-5 h-5" />, badge: 'DOM' },
    { id: 'three', label: '3D Models Studio', icon: <Box className="w-5 h-5" />, badge: 'GLTF' },
    { id: 'presets', label: 'Editing Presets', icon: <Sliders className="w-5 h-5" /> },
    { id: 'tools', label: 'Editing Tools', icon: <Wrench className="w-5 h-5" /> },
    { id: 'academy', label: 'Editing Academy', icon: <GraduationCap className="w-5 h-5" /> },
    { id: 'photo', label: 'PNG & Photo Studio', icon: <ImageIcon className="w-5 h-5" /> },
    { id: 'audio', label: 'Audio Studio', icon: <Mic className="w-5 h-5" /> },
    { id: 'export', label: 'Ultimate Export', icon: <Download className="w-5 h-5" />, badge: '4K' },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 left-0 bottom-0 z-50 w-72 bg-[#080d0b] border-r border-emerald-500/20
        flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Brand Header with 3D Professional Logo */}
        <div className="p-6 border-b border-emerald-500/20 flex items-center justify-between">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-300 via-emerald-500 to-teal-800 p-0.5 shadow-[0_0_25px_rgba(16,185,129,0.4)] group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#050807] rounded-[14px] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-emerald-500/30 to-transparent animate-pulse" />
                {/* 3D Geometric Logo Icon */}
                <svg className="w-6 h-6 text-emerald-400 drop-shadow-[0_0_8px_#10b981]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2l9 5-9 5-9-5 9-5z" />
                  <path d="M21 12l-9 5-9-5" />
                  <path d="M21 17l-9 5-9-5" />
                </svg>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-white to-teal-400 text-lg glow-text">
                  HmXWzX
                </h1>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500 text-black font-extrabold uppercase tracking-widest shadow-sm">
                  3D PRO
                </span>
              </div>
              <span className="text-[10px] tracking-widest text-emerald-400/80 font-semibold uppercase">
                Infinity Studio v3.6
              </span>
            </div>
          </div>
          <button 
            onClick={() => setMobileOpen(false)}
            className="lg:hidden text-gray-400 hover:text-emerald-400 p-1"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1.5">
          <div className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-emerald-500/70">
            Professional Suite
          </div>
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileOpen(false);
                }}
                className={`
                  w-full flex items-center justify-between px-4 py-3 rounded-xl font-medium text-sm
                  transition-all duration-200 group relative
                  ${isActive 
                    ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/10 text-emerald-300 border border-emerald-500/40 glow-emerald' 
                    : 'text-gray-400 hover:text-gray-200 hover:bg-emerald-500/5 border border-transparent'}
                `}
              >
                <div className="flex items-center space-x-3">
                  <span className={`transition-colors ${isActive ? 'text-emerald-400' : 'text-gray-400 group-hover:text-emerald-400'}`}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                    isActive 
                      ? 'bg-emerald-500 text-black font-extrabold' 
                      : 'bg-emerald-950 text-emerald-400 border border-emerald-500/30'
                  }`}>
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <div className="absolute left-0 top-2 bottom-2 w-1 bg-emerald-400 rounded-r shadow-[0_0_10px_#10b981]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer Device Status */}
        <div className="p-4 border-t border-emerald-500/20 bg-[#050907]">
          <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Environment
            </span>
            <span className="text-emerald-400 font-mono font-bold">ONLINE</span>
          </div>
          <div className="bg-black/50 rounded-lg p-2.5 border border-emerald-500/20 text-[11px] space-y-1">
            <div className="flex justify-between text-gray-400">
              <span>Security:</span>
              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> SECURE SSL
              </span>
            </div>
            <div className="flex justify-between text-gray-400">
              <span>Platform:</span>
              <span className="text-gray-200">GitHub Pages / Web</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
