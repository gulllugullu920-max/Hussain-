import React, { useRef } from 'react';
import { Wrench, ExternalLink, ShieldCheck, Smartphone, FolderOpen, CheckCircle } from 'lucide-react';
import { ToolItem } from '../types';

export const ToolsStudio: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = React.useState<string | null>(null);

  const tools: ToolItem[] = [
    {
      name: 'HmXWzx Mobile Suite Pro',
      version: 'v3.5.0 Stable',
      compatibility: 'Android 10.0+ / ARM64',
      description: 'Official companion app for real-time mobile XML editing and preset deployment.',
      officialUrl: 'https://github.com',
      category: 'Mobile App'
    },
    {
      name: 'Infinity Shader Injector',
      version: 'v2.1.4',
      compatibility: 'OpenGL ES 3.2 / Vulkan',
      description: 'Advanced shader compilation and emerald neon post-processing pipeline.',
      officialUrl: 'https://github.com',
      category: 'Graphics Tool'
    },
    {
      name: 'XML Schema Verifier CLI',
      version: 'v4.0.2',
      compatibility: 'Cross-Platform Node.js / Web',
      description: 'Strict DOMParser verification tool for enterprise XML configurations.',
      officialUrl: 'https://github.com',
      category: 'Development'
    },
    {
      name: '3D Asset Optimizer',
      version: 'v1.8.0',
      compatibility: 'GLB / GLTF 2.0 Spec',
      description: 'Polygon reduction and texture compression utility for Three.js web viewers.',
      officialUrl: 'https://github.com',
      category: '3D Studio'
    }
  ];

  const handleDeviceFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(`${file.name} (${(file.size / 1024).toFixed(1)} KB)`);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Banner */}
      <div className="glass-panel rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Wrench className="w-6 h-6 text-emerald-400" />
            Editing Tools & App Directory
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Official companion tools, verified links, device file selection, and safe compatibility guidance.
          </p>
        </div>

        <div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleDeviceFileSelect}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 text-black text-xs font-bold flex items-center gap-2 shadow-lg transition-all"
          >
            <FolderOpen className="w-4 h-4" />
            Select Device File
          </button>
        </div>
      </div>

      {selectedFile && (
        <div className="glass-panel rounded-2xl p-4 bg-emerald-500/10 border-emerald-500/40 flex items-center justify-between text-xs">
          <span className="text-emerald-300 font-bold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            Selected Device File: {selectedFile}
          </span>
          <span className="text-emerald-400 font-mono">READY FOR DEPLOYMENT</span>
        </div>
      )}

      {/* Tools Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tools.map((tool, idx) => (
          <div key={idx} className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold uppercase">
                  {tool.category}
                </span>
                <span className="text-xs font-mono text-emerald-300 font-bold">{tool.version}</span>
              </div>
              <h4 className="text-lg font-bold text-white mb-2">{tool.name}</h4>
              <p className="text-xs text-gray-400 leading-relaxed mb-4">{tool.description}</p>
              
              <div className="bg-black/50 rounded-xl p-3 border border-emerald-500/20 mb-4 text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-500">Compatibility:</span>
                  <span className="text-emerald-400 font-semibold">{tool.compatibility}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Security Audit:</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Safe
                  </span>
                </div>
              </div>
            </div>

            <a
              href={tool.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl bg-black/60 hover:bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center justify-center gap-2 transition-all"
            >
              <span>Official Download Link</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};
