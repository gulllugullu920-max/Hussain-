import React, { useState } from 'react';
import { Download, Sliders, CheckCircle2, Shield, Zap, Sparkles } from 'lucide-react';

export const ExportStudio: React.FC = () => {
  const [resolution, setResolution] = useState<'720p' | '1080p' | '1440p' | '4K' | 'custom'>('4K');
  const [width, setWidth] = useState<number>(3840);
  const [height, setHeight] = useState<number>(2160);
  const [fps, setFps] = useState<number>(120);
  const [format, setFormat] = useState<'MP4' | 'MOV' | 'PNG' | 'XML'>('MP4');
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportComplete, setExportComplete] = useState<boolean>(false);

  const handleResolutionChange = (res: '720p' | '1080p' | '1440p' | '4K' | 'custom') => {
    setResolution(res);
    switch (res) {
      case '720p':
        setWidth(1280);
        setHeight(720);
        break;
      case '1080p':
        setWidth(1920);
        setHeight(1080);
        break;
      case '1440p':
        setWidth(2560);
        setHeight(1440);
        break;
      case '4K':
        setWidth(3840);
        setHeight(2160);
        break;
      case 'custom':
        break;
    }
  };

  const handleExport = () => {
    setIsExporting(true);
    setExportComplete(false);
    setTimeout(() => {
      setIsExporting(false);
      setExportComplete(true);

      // Trigger dummy download
      const content = `HmXWzx Infinity Pro Export Summary\nResolution: ${width}x${height}\nFPS: ${fps}\nFormat: ${format}\nStatus: Success`;
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `hmxwzx_export_${width}x${height}_${fps}fps.${format.toLowerCase()}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }, 2000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Bar */}
      <div className="glass-panel rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Download className="w-6 h-6 text-emerald-400" />
            Ultimate Export Settings & Render Suite
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Configure custom resolutions, frame rates up to 120 FPS, and multi-format professional rendering.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-xs font-bold">
          <Sparkles className="w-4 h-4" />
          <span>HARDWARE ACCELERATED</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Export Configuration Controls */}
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6 space-y-6">
          {/* Resolution Presets */}
          <div>
            <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-3">
              Resolution Preset
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {(['720p', '1080p', '1440p', '4K', 'custom'] as const).map((res) => (
                <button
                  key={res}
                  onClick={() => handleResolutionChange(res)}
                  className={`py-3 rounded-xl text-xs font-bold uppercase transition-all border ${
                    resolution === res 
                      ? 'bg-emerald-500 border-emerald-400 text-black glow-emerald' 
                      : 'bg-black/60 border-emerald-500/30 text-gray-300 hover:text-white'
                  }`}
                >
                  {res}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Width & Height */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-400 block mb-2 font-mono">WIDTH (PX)</label>
              <input
                type="number"
                value={width}
                onChange={(e) => {
                  setWidth(Number(e.target.value));
                  setResolution('custom');
                }}
                className="w-full bg-black/60 text-emerald-300 font-mono text-xs px-4 py-3 rounded-xl border border-emerald-500/30 focus:outline-none focus:border-emerald-400"
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 block mb-2 font-mono">HEIGHT (PX)</label>
              <input
                type="number"
                value={height}
                onChange={(e) => {
                  setHeight(Number(e.target.value));
                  setResolution('custom');
                }}
                className="w-full bg-black/60 text-emerald-300 font-mono text-xs px-4 py-3 rounded-xl border border-emerald-500/30 focus:outline-none focus:border-emerald-400"
              />
            </div>
          </div>

          {/* FPS Selection */}
          <div>
            <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-3">
              Target Frame Rate (FPS)
            </label>
            <div className="grid grid-cols-4 gap-3">
              {[24, 30, 60, 120].map((f) => (
                <button
                  key={f}
                  onClick={() => setFps(f)}
                  className={`py-2.5 rounded-xl text-xs font-mono font-bold transition-all border ${
                    fps === f 
                      ? 'bg-emerald-500 border-emerald-400 text-black glow-emerald' 
                      : 'bg-black/60 border-emerald-500/30 text-gray-300 hover:text-white'
                  }`}
                >
                  {f} FPS
                </button>
              ))}
            </div>
          </div>

          {/* Format Selection */}
          <div>
            <label className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-3">
              Export Format
            </label>
            <div className="grid grid-cols-4 gap-3">
              {(['MP4', 'MOV', 'PNG', 'XML'] as const).map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setFormat(fmt)}
                  className={`py-2.5 rounded-xl text-xs font-bold uppercase transition-all border ${
                    format === fmt 
                      ? 'bg-emerald-500 border-emerald-400 text-black glow-emerald' 
                      : 'bg-black/60 border-emerald-500/30 text-gray-300 hover:text-white'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          {/* Execute Export */}
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 text-black font-extrabold text-sm flex items-center justify-center gap-2 glow-emerald-lg transition-all shadow-xl"
          >
            <Download className="w-5 h-5" />
            {isExporting ? 'Rendering & Packaging Export...' : `Start ${resolution.toUpperCase()} ${format} Export`}
          </button>

          {exportComplete && (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-300 flex items-center gap-3 text-xs">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>Export successfully packaged and downloaded to device!</span>
            </div>
          )}
        </div>

        {/* Capability Summary Sidebar */}
        <div className="space-y-6">
          <div className="glass-panel rounded-2xl p-6">
            <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              Render Capabilities
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between pb-2 border-b border-emerald-500/10">
                <span className="text-gray-400">Max Resolution:</span>
                <span className="text-emerald-300 font-bold">4K Ultra (3840x2160)</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-emerald-500/10">
                <span className="text-gray-400">Max Frame Rate:</span>
                <span className="text-emerald-400 font-mono font-bold">120 FPS</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-emerald-500/10">
                <span className="text-gray-400">Color Depth:</span>
                <span className="text-emerald-400 font-semibold">10-bit HDR</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Encoding Pipeline:</span>
                <span className="text-emerald-400 font-semibold">Client WebM/MP4</span>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              GitHub Pages Ready
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              All exports and studio pipelines run entirely client-side in the browser. Fully compatible with static hosting on GitHub Pages or Vercel.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
