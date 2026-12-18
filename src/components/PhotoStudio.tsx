import React, { useState, useRef } from 'react';
import { Image as ImageIcon, Upload, Wand2, Download, ExternalLink, RefreshCw } from 'lucide-react';

export const PhotoStudio: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isRemovingBg, setIsRemovingBg] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sampleImages = [
    { name: 'Emerald Cyber Shield', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80' },
    { name: 'Neon Matrix Abstract', url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=600&q=80' },
    { name: 'Futuristic Gaming Grid', url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80' },
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setSelectedImage(result);
      setProcessedImage(null);
    };
    reader.readAsDataURL(file);
  };

  const removeBackground = () => {
    if (!selectedImage) return;
    setIsRemovingBg(true);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = selectedImage;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setIsRemovingBg(false);
        return;
      }

      ctx.drawImage(img, 0, 0);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      // Simple chroma key / luminance threshold for demonstration background removal
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        // If pixel is very dark (near black background) or high luminance white background, make transparent
        if ((r < 30 && g < 30 && b < 30) || (r > 240 && g > 240 && b > 240)) {
          data[i + 3] = 0; // Alpha 0
        }
      }

      ctx.putImageData(imgData, 0, 0);
      setProcessedImage(canvas.toDataURL('image/png'));
      setIsRemovingBg(false);
    };
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Bar */}
      <div className="glass-panel rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <ImageIcon className="w-6 h-6 text-emerald-400" />
            PNG & Photo Studio
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Image library, photo search links, device uploads, and chroma-key background removal.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 text-black text-xs font-bold flex items-center gap-2 shadow-lg transition-all"
          >
            <Upload className="w-4 h-4" />
            Upload Image
          </button>
        </div>
      </div>

      {/* Sample Library */}
      <div className="glass-panel rounded-2xl p-6">
        <h4 className="text-sm font-bold text-white mb-4">Sample PNG Library</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {sampleImages.map((img, idx) => (
            <div
              key={idx}
              onClick={() => {
                setSelectedImage(img.url);
                setProcessedImage(null);
              }}
              className="group cursor-pointer rounded-xl overflow-hidden border border-emerald-500/35 bg-black/50 hover:border-emerald-400 transition-all"
            >
              <img src={img.url} alt={img.name} className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="p-3 text-xs font-bold text-emerald-300">{img.name}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Preview & Background Removal */}
      {selectedImage && (
        <div className="glass-panel rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-emerald-500/20">
            <h4 className="text-sm font-bold text-white">Active Image Inspection</h4>
            <button
              onClick={removeBackground}
              disabled={isRemovingBg}
              className="px-4 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 text-emerald-300 text-xs font-bold flex items-center gap-2 glow-emerald transition-all"
            >
              <Wand2 className="w-4 h-4" />
              {isRemovingBg ? 'Processing Chroma Key...' : 'Remove Background (Chroma Key)'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <span className="text-xs text-gray-400 block mb-2 font-mono">ORIGINAL IMAGE</span>
              <div className="rounded-xl overflow-hidden border border-emerald-500/30 bg-black/60 p-2 flex items-center justify-center">
                <img src={selectedImage} alt="Original" className="max-h-72 object-contain rounded-lg" />
              </div>
            </div>

            <div>
              <span className="text-xs text-emerald-400 block mb-2 font-mono">PROCESSED / TRANSPARENT PNG</span>
              <div className="rounded-xl overflow-hidden border border-emerald-500/40 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px] bg-black/80 p-2 flex items-center justify-center min-h-[220px]">
                {processedImage ? (
                  <div className="space-y-3 text-center">
                    <img src={processedImage} alt="Processed" className="max-h-60 object-contain rounded-lg mx-auto" />
                    <a
                      href={processedImage}
                      download="hmxwzx_transparent.png"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 text-black text-xs font-bold shadow-lg"
                    >
                      <Download className="w-4 h-4" /> Download PNG
                    </a>
                  </div>
                ) : (
                  <span className="text-xs text-gray-500">Click "Remove Background" to generate transparent PNG.</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* External Photo Search Links */}
      <div className="glass-panel rounded-2xl p-6 flex items-center justify-between">
        <div>
          <h4 className="text-sm font-bold text-white mb-1">Stock Photo Search Links</h4>
          <p className="text-xs text-gray-400">Discover professional gaming and cyberpunk assets from verified open platforms.</p>
        </div>
        <a
          href="https://unsplash.com/s/photos/cyberpunk-neon"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 rounded-xl bg-black/60 hover:bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2 transition-all"
        >
          <span>Browse Unsplash</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
};
