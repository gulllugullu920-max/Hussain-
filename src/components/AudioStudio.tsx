import React, { useState, useRef } from 'react';
import { Mic, Square, Play, Download, Upload, Music, Sparkles, AlertCircle } from 'lucide-react';

export const AudioStudio: React.FC = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [musicPrompt, setMusicPrompt] = useState('Cyberpunk emerald neon gaming soundtrack with synth bass and driving synthwave beats');
  const [generatedPromptIdea, setGeneratedPromptIdea] = useState('');

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<any>(null);

  const startRecording = async () => {
    try {
      audioChunksRef.current = [];
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (err) {
      alert('Microphone access denied or not supported by browser.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      clearInterval(timerRef.current);
    }
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAudioUrl(url);
    }
  };

  const generatePrompt = () => {
    const styles = [
      'Dark ambient emerald synthwave with heavy bass and futuristic soundscapes',
      'High tempo cyberpunk electronic beat with glitch accents and neon pulse',
      'Epic cinematic orchestral intro with futuristic synthesizer fusion',
      'Lo-fi gaming chillwave with vinyl crackle and emerald melodies'
    ];
    const random = styles[Math.floor(Math.random() * styles.length)];
    setMusicPrompt(random);
    setGeneratedPromptIdea(random);
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Bar */}
      <div className="glass-panel rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Mic className="w-6 h-6 text-emerald-400" />
            Audio Studio & Music Generator
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Record microphone audio, generate music prompts, upload audio tracks, and playback.
          </p>
        </div>

        <div>
          <label className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 text-black text-xs font-bold flex items-center gap-2 cursor-pointer shadow-lg transition-all">
            <Upload className="w-4 h-4" />
            Upload Audio File
            <input
              type="file"
              onChange={handleAudioUpload}
              accept="audio/*"
              className="hidden"
            />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Microphone Recorder */}
        <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
              <Mic className="w-4 h-4 text-emerald-400" />
              Browser Microphone Recorder
            </h4>
            <p className="text-xs text-gray-400 mb-6">
              Record voiceovers or sound effects directly using browser Web Audio APIs.
            </p>

            <div className="bg-black/60 rounded-2xl p-6 border border-emerald-500/30 text-center space-y-4">
              <div className="text-3xl font-mono font-bold text-emerald-300">
                {formatTime(recordingTime)}
              </div>
              {isRecording ? (
                <div className="flex items-center justify-center gap-2 text-xs font-bold text-red-400 animate-pulse">
                  <span className="w-3 h-3 rounded-full bg-red-500" />
                  RECORDING IN PROGRESS...
                </div>
              ) : (
                <div className="text-xs text-gray-500">Ready to record</div>
              )}
            </div>
          </div>

          <div className="pt-6">
            {!isRecording ? (
              <button
                onClick={startRecording}
                className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs flex items-center justify-center gap-2 glow-emerald transition-all"
              >
                <Mic className="w-4 h-4" /> Start Recording
              </button>
            ) : (
              <button
                onClick={stopRecording}
                className="w-full py-3 rounded-xl bg-red-500 hover:bg-red-400 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg"
              >
                <Square className="w-4 h-4" /> Stop Recording
              </button>
            )}
          </div>
        </div>

        {/* Music Prompt Generator */}
        <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Music className="w-4 h-4 text-emerald-400" />
                Music Prompt Generator
              </h4>
              <button
                onClick={generatePrompt}
                className="text-xs text-emerald-400 hover:text-emerald-300 flex items-center gap-1 bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-500/30 font-bold"
              >
                <Sparkles className="w-3.5 h-3.5" /> Generate Prompt
              </button>
            </div>
            <p className="text-xs text-gray-400 mb-4">
              AI-ready music prompt generator for soundtrack composition and sound design.
            </p>

            <textarea
              value={musicPrompt}
              onChange={(e) => setMusicPrompt(e.target.value)}
              className="w-full h-32 bg-black/70 text-emerald-300 font-mono text-xs p-4 rounded-xl border border-emerald-500/30 focus:outline-none focus:border-emerald-400 resize-none leading-relaxed"
            />
          </div>

          <div className="pt-4">
            <button
              onClick={() => {
                navigator.clipboard.writeText(musicPrompt);
                alert('Music prompt copied to clipboard!');
              }}
              className="w-full py-2.5 rounded-xl bg-black/60 hover:bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs transition-all"
            >
              Copy Music Prompt
            </button>
          </div>
        </div>
      </div>

      {/* Audio Playback & Download */}
      {audioUrl && (
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <h4 className="text-sm font-bold text-white">Audio Playback & Export</h4>
          <audio controls src={audioUrl} className="w-full" />
          <div className="flex justify-end">
            <a
              href={audioUrl}
              download="hmxwzx_recorded_audio.webm"
              className="px-4 py-2.5 rounded-xl bg-emerald-500 text-black text-xs font-bold flex items-center gap-2 glow-emerald"
            >
              <Download className="w-4 h-4" /> Download Recorded Audio
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
