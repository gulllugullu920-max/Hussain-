import React, { useState } from 'react';
import { Sliders, Search, Download, Upload, Check, Star, Shield, Filter } from 'lucide-react';
import { PresetItem } from '../types';

export const PresetsStudio: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [presets, setPresets] = useState<PresetItem[]>([
    {
      id: '1',
      title: 'Cyberpunk Emerald Matrix',
      category: 'Cyberpunk',
      description: 'High contrast neon green highlights with deep obsidian shadows for futuristic edits.',
      author: 'HmXWzx Core',
      downloads: 4820,
      rating: 4.9,
      settings: { contrast: 1.4, saturation: 1.6, greenTint: '+45', glow: '1.8' }
    },
    {
      id: '2',
      title: 'Cinematic Obsidian Dark',
      category: 'Cinematic',
      description: 'Hollywood grade cinematic look with crushed blacks and emerald highlights.',
      author: 'VFX Master',
      downloads: 3210,
      rating: 4.8,
      settings: { contrast: 1.3, saturation: 1.1, temperature: '5200K' }
    },
    {
      id: '3',
      title: 'Gaming High FPS Gamma',
      category: 'Gaming',
      description: 'Optimized visibility for dark gaming scenes and fast-paced motion.',
      author: 'Pro Gamer X',
      downloads: 6540,
      rating: 5.0,
      settings: { brightness: '+15', sharpness: '2.0', gamma: '2.2' }
    },
    {
      id: '4',
      title: 'Ultra Smooth 120FPS Flow',
      category: 'Ultra Smooth',
      description: 'Motion blur and optical flow preset for ultra-smooth buttery footage.',
      author: 'MotionLab',
      downloads: 2980,
      rating: 4.7,
      settings: { shutterSpeed: '1/240', frameBlend: 'optical_flow', targetFps: 120 }
    }
  ]);

  const categories = ['All', 'Cinematic', 'Cyberpunk', 'Gaming', 'Ultra Smooth'];

  const filteredPresets = presets.filter(p => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const exportPreset = (preset: PresetItem) => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(preset, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${preset.title.toLowerCase().replace(/\s+/g, '_')}_preset.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportPreset = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (json.title && json.category) {
          setPresets(prev => [json, ...prev]);
          alert(`Successfully imported preset: "${json.title}"`);
        } else {
          alert('Invalid preset format. Missing required properties.');
        }
      } catch (err) {
        alert('Failed to parse preset JSON file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Bar */}
      <div className="glass-panel rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Sliders className="w-6 h-6 text-emerald-400" />
            Editing Presets Studio
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Browse, search, import and export professional color and effect presets.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 text-black text-xs font-bold flex items-center gap-2 cursor-pointer shadow-lg transition-all">
            <Upload className="w-4 h-4" />
            Import Preset File
            <input
              type="file"
              onChange={handleImportPreset}
              accept=".json,.xml"
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Categories */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat 
                  ? 'bg-emerald-500 text-black glow-emerald' 
                  : 'glass-panel text-gray-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-emerald-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search presets..."
            className="w-full bg-black/60 text-white placeholder-gray-500 text-xs pl-10 pr-4 py-2.5 rounded-xl border border-emerald-500/30 focus:outline-none focus:border-emerald-400"
          />
        </div>
      </div>

      {/* Presets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {filteredPresets.map((preset) => (
          <div key={preset.id} className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold uppercase">
                  {preset.category}
                </span>
                <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{preset.rating}</span>
                </div>
              </div>

              <h4 className="text-lg font-bold text-white mb-2">{preset.title}</h4>
              <p className="text-xs text-gray-400 leading-relaxed mb-4">{preset.description}</p>

              {/* Settings tag preview */}
              <div className="bg-black/50 rounded-xl p-3 border border-emerald-500/20 mb-4 font-mono text-[11px] text-emerald-300 grid grid-cols-2 gap-2">
                {Object.entries(preset.settings).map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span className="text-gray-500">{k}:</span>
                    <span className="font-bold">{String(v)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-emerald-500/20">
              <span className="text-[11px] text-gray-500">By {preset.author} ({preset.downloads.toLocaleString()} downloads)</span>
              <button
                onClick={() => exportPreset(preset)}
                className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-1.5 transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                Export Preset
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
