import React, { useState } from 'react';
import { GraduationCap, Search, Play, Volume2, VolumeX, BookOpen, Clock, Shield } from 'lucide-react';
import { TutorialItem } from '../types';

export const AcademyStudio: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string>('All');
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const tutorials: TutorialItem[] = [
    {
      id: '1',
      title: 'Mastering XML DOM Structure & Validation',
      level: 'Beginner',
      duration: '12 min',
      category: 'XML Studio',
      content: 'Learn the fundamentals of XML tag hierarchy, attributes, and browser DOMParser syntax validation. Essential for configuring HmXWzx Infinity Pro shaders and app properties.',
      videoUrl: 'https://youtube.com'
    },
    {
      id: '2',
      title: 'Three.js 3D Lighting & Emerald Neon Shaders',
      level: 'Intermediate',
      duration: '25 min',
      category: '3D Studio',
      content: 'Deep dive into WebGL lighting models, emissive neon materials, point lights, and optimizing GLB/GLTF 3D models for high performance rendering.',
      videoUrl: 'https://youtube.com'
    },
    {
      id: '3',
      title: 'Advanced Color Grading & Preset Engineering',
      level: 'Advanced',
      duration: '40 min',
      category: 'Color Grading',
      content: 'Construct cinematic lookup tables (LUTs), adjust contrast curves, and engineer custom JSON editing presets for professional cinematic video production.',
      videoUrl: 'https://youtube.com'
    },
    {
      id: '4',
      title: 'Chroma Key Background Removal & PNG Optimization',
      level: 'Beginner',
      duration: '15 min',
      category: 'Photo Studio',
      content: 'Master HTML5 Canvas pixel manipulation algorithms for real-time background color removal and alpha channel PNG exports.',
      videoUrl: 'https://youtube.com'
    }
  ];

  const filteredTutorials = tutorials.filter(t => {
    const matchesLevel = selectedLevel === 'All' || t.level === selectedLevel;
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesLevel && matchesSearch;
  });

  const speakTutorial = (id: string, text: string) => {
    if (!('speechSynthesis' in window)) {
      alert('Text-to-speech is not supported in this browser.');
      return;
    }

    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);

    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Bar */}
      <div className="glass-panel rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-emerald-400" />
            Editing Academy & Tutorials
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Beginner to advanced master classes with built-in text-to-speech reading and video links.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-emerald-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search lessons..."
            className="w-full bg-black/60 text-white placeholder-gray-500 text-xs pl-10 pr-4 py-2.5 rounded-xl border border-emerald-500/35 focus:outline-none focus:border-emerald-400"
          />
        </div>
      </div>

      {/* Level Filter */}
      <div className="flex items-center gap-2">
        {['All', 'Beginner', 'Intermediate', 'Advanced'].map(lvl => (
          <button
            key={lvl}
            onClick={() => setSelectedLevel(lvl)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              selectedLevel === lvl 
                ? 'bg-emerald-500 text-black glow-emerald' 
                : 'glass-panel text-gray-400 hover:text-white'
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>

      {/* Tutorials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredTutorials.map((tut) => {
          const isSpeaking = speakingId === tut.id;
          return (
            <div key={tut.id} className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold uppercase">
                    {tut.category}
                  </span>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-emerald-400" /> {tut.duration}</span>
                    <span className="text-emerald-300 font-semibold">{tut.level}</span>
                  </div>
                </div>

                <h4 className="text-lg font-bold text-white mb-2">{tut.title}</h4>
                <p className="text-xs text-gray-400 leading-relaxed mb-6">{tut.content}</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-emerald-500/20">
                <button
                  onClick={() => speakTutorial(tut.id, `${tut.title}. ${tut.content}`)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all border ${
                    isSpeaking 
                      ? 'bg-emerald-500 border-emerald-400 text-black glow-emerald' 
                      : 'bg-black/60 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10'
                  }`}
                >
                  {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  {isSpeaking ? 'Stop Reading' : 'Listen (TTS)'}
                </button>

                <a
                  href={tut.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-1.5 transition-all"
                >
                  <Play className="w-3.5 h-3.5 fill-emerald-300" />
                  Video Guide
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
