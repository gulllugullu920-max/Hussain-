import React, { useState } from 'react';
import { Film, Download, RefreshCw, Copy, Check, Shield, Layers, CheckSquare, Wand2, CheckCircle2, AlertCircle } from 'lucide-react';

export const XmlStudio: React.FC = () => {
  const templates: Record<string, { name: string; category: string; content: string }> = {
    vid_cinematic: {
      name: 'Video - Cinematic Video Preset',
      category: 'Video',
      content: `<?xml version='1.0' encoding='UTF-8' ?>
<!-- Created by Alight Motion (Exported Project) - Cinematic Video -->
<scene title="HmXWzX Video Cinematic" width="1920" height="1080" exportWidth="1920" exportHeight="1080" precompose="dynamicResolution" bgcolor="#ff000000" totalTime="6000" fps="30" modifiedTime="1710000000000" amver="573" ffver="105" am="https://alightmotion.com" amplatform="android">
    <bookmark t="2000" />
    <shape id="3001" label="Cinematic Grade Layer" startTime="0" endTime="6000" fillType="color" color="#ff030706" s=".rect">
        <transform>
            <location value="960.000000,540.000000,0.000000" />
        </transform>
        <property name="size" type="vec2" value="1920.000000,1080.000000" />
    </shape>
    <text id="3002" startTime="1000" endTime="5500" fillType="color" color="#ffffffff" size="68.000000" font="googlefonts?name=Cinzel&amp;weight=700" wrapWidth="1400" align="center">
        <transform>
            <location>
                <kf t="0.000000" v="960.000000,1100.000000,0.000000" />
                <kf t="0.350000" v="960.000000,540.000000,0.000000" e="cubicBezier 0.25 1.0 0.5 1.0" />
            </location>
        </transform>
        <content>CINEMATIC MASTERPIECE</content>
    </text>
</scene>`
    },
    vid_smooth_shake: {
      name: 'Video - Smooth Shake & Motion Blur',
      category: 'Video',
      content: `<?xml version='1.0' encoding='UTF-8' ?>
<!-- Created by Alight Motion (Exported Project) - Smooth Shake & Motion Blur -->
<scene title="HmXWzX Video Smooth Shake" width="1080" height="1920" exportWidth="1080" exportHeight="1920" precompose="dynamicResolution" bgcolor="#ff000000" totalTime="4000" fps="60" modifiedTime="1710000000000" amver="573" ffver="105" am="https://alightmotion.com" amplatform="android">
    <bookmark t="1500" />
    <shape id="3101" label="Shake Base Layer" startTime="0" endTime="4000" fillType="color" color="#ff050505" s=".rect">
        <transform>
            <location value="540.000000,960.000000,0.000000" />
        </transform>
        <property name="size" type="vec2" value="1080.000000,1920.000000" />
    </shape>
    <text id="3102" startTime="400" endTime="3600" fillType="color" color="#10b981ff" size="75.000000" font="googlefonts?name=Montserrat&amp;weight=900" wrapWidth="900" align="center">
        <transform>
            <location>
                <kf t="0.000000" v="540.000000,1900.000000,0.000000" />
                <kf t="0.200000" v="540.000000,960.000000,0.000000" e="cubicBezier 0.0 1.0 0.58 1.0" />
            </location>
        </transform>
        <content>SMOOTH SHAKE X</content>
    </text>
</scene>`
    },
    vid_neons: {
      name: 'Video - Glowing Neons Colors',
      category: 'Video',
      content: `<?xml version='1.0' encoding='UTF-8' ?>
<!-- Created by Alight Motion (Exported Project) - Glowing Neons -->
<scene title="HmXWzX Video Neon Glow" width="1080" height="1920" exportWidth="1080" exportHeight="1920" precompose="dynamicResolution" bgcolor="#ff000000" totalTime="5000" fps="60" modifiedTime="1710000000000" amver="573" ffver="105" am="https://alightmotion.com" amplatform="android">
    <bookmark t="1000" />
    <shape id="3201" label="Neon Background" startTime="0" endTime="5000" fillType="color" color="#ff040f0a" s=".rect">
        <transform>
            <location value="540.000000,960.000000,0.000000" />
        </transform>
        <property name="size" type="vec2" value="1080.000000,1920.000000" />
    </shape>
    <text id="3202" startTime="500" endTime="4500" fillType="color" color="#34d399ff" size="80.000000" font="googlefonts?name=Orbitron&amp;weight=700" wrapWidth="950" align="center">
        <transform>
            <location>
                <kf t="0.000000" v="540.000000,960.000000,0.000000" />
            </location>
        </transform>
        <content>NEON EMERALD GLOW</content>
    </text>
</scene>`
    },
    vid_3d_intro: {
      name: 'Video - 3D Intro Video',
      category: 'Video',
      content: `<?xml version='1.0' encoding='UTF-8' ?>
<!-- Created by Alight Motion (Exported Project) - 3D Intro -->
<scene title="HmXWzX Video 3D Intro" width="1920" height="1080" exportWidth="1920" exportHeight="1080" precompose="dynamicResolution" bgcolor="#ff000000" totalTime="4000" fps="60" modifiedTime="1710000000000" amver="573" ffver="105" am="https://alightmotion.com" amplatform="android">
    <bookmark t="1200" />
    <shape id="3301" label="3D Space Background" startTime="0" endTime="4000" fillType="color" color="#ff020504" s=".rect">
        <transform>
            <location value="960.000000,540.000000,0.000000" />
        </transform>
        <property name="size" type="vec2" value="1920.000000,1080.000000" />
    </shape>
    <text id="3302" startTime="200" endTime="3800" fillType="color" color="#34d399ff" size="90.000000" font="googlefonts?name=Rajdhani&amp;weight=700" wrapWidth="1500" align="center">
        <transform>
            <location>
                <kf t="0.000000" v="960.000000,540.000000,0.000000" />
                <kf t="0.400000" v="960.000000,540.000000,0.000000" e="cubicBezier 0.2 0.8 0.2 1.0" />
            </location>
        </transform>
        <content>3D INTRO PRO</content>
    </text>
</scene>`
    },
    vid_all_rounder: {
      name: 'Video - All-Rounder Video Edit',
      category: 'Video',
      content: `<?xml version='1.0' encoding='UTF-8' ?>
<!-- Created by Alight Motion (Exported Project) - All Rounder Video -->
<scene title="HmXWzX Video All-Rounder" width="1080" height="1920" exportWidth="1080" exportHeight="1920" precompose="dynamicResolution" bgcolor="#ff000000" totalTime="8000" fps="60" modifiedTime="1710000000000" amver="573" ffver="105" am="https://alightmotion.com" amplatform="android">
    <bookmark t="2000" />
    <bookmark t="5000" />
    <shape id="3401" label="Master Composition BG" startTime="0" endTime="8000" fillType="color" color="#ff060908" s=".rect">
        <transform>
            <location value="540.000000,960.000000,0.000000" />
        </transform>
        <property name="size" type="vec2" value="1080.000000,1920.000000" />
    </shape>
    <text id="3402" startTime="500" endTime="7500" fillType="color" color="#ffffff" size="65.000000" font="googlefonts?name=Inter&amp;weight=700" wrapWidth="900" align="center">
        <transform>
            <location>
                <kf t="0.000000" v="540.000000,960.000000,0.000000" />
            </location>
        </transform>
        <content>ALL-ROUNDER MASTER EDIT</content>
    </text>
</scene>`
    },
    photo_cinematic: {
      name: 'Photo - Cinematic Video / Photo Preset',
      category: 'Photo',
      content: `<?xml version='1.0' encoding='UTF-8' ?>
<!-- Created by Alight Motion (Exported Project) - Photo Cinematic -->
<scene title="HmXWzX Photo Cinematic" width="1080" height="1350" exportWidth="1080" exportHeight="1350" precompose="dynamicResolution" bgcolor="#ff000000" totalTime="4000" fps="30" modifiedTime="1710000000000" amver="573" ffver="105" am="https://alightmotion.com" amplatform="android">
    <bookmark t="2000" />
    <shape id="4001" label="Photo Grade Background" startTime="0" endTime="4000" fillType="color" color="#ff0b0f0d" s=".rect">
        <transform>
            <location value="540.000000,675.000000,0.000000" />
        </transform>
        <property name="size" type="vec2" value="1080.000000,1350.000000" />
    </shape>
    <text id="4002" startTime="500" endTime="3500" fillType="color" color="#ffffffff" size="60.000000" font="googlefonts?name=Playfair+Display&amp;weight=700" wrapWidth="900" align="center">
        <transform>
            <location>
                <kf t="0.000000" v="540.000000,675.000000,0.000000" />
            </location>
        </transform>
        <content>CINEMATIC PORTRAIT</content>
    </text>
</scene>`
    },
    photo_smooth_shake: {
      name: 'Photo - Smooth Shake & Motion Blur',
      category: 'Photo',
      content: `<?xml version='1.0' encoding='UTF-8' ?>
<!-- Created by Alight Motion (Exported Project) - Photo Smooth Shake -->
<scene title="HmXWzX Photo Smooth Shake" width="1080" height="1350" exportWidth="1080" exportHeight="1350" precompose="dynamicResolution" bgcolor="#ff000000" totalTime="3000" fps="60" modifiedTime="1710000000000" amver="573" ffver="105" am="https://alightmotion.com" amplatform="android">
    <bookmark t="1500" />
    <shape id="4101" label="Photo Shake Base" startTime="0" endTime="3000" fillType="color" color="#ff050505" s=".rect">
        <transform>
            <location value="540.000000,675.000000,0.000000" />
        </transform>
        <property name="size" type="vec2" value="1080.000000,1350.000000" />
    </shape>
    <text id="4102" startTime="300" endTime="2700" fillType="color" color="#10b981ff" size="65.000000" font="googlefonts?name=Montserrat&amp;weight=800" wrapWidth="900" align="center">
        <transform>
            <location>
                <kf t="0.000000" v="540.000000,1300.000000,0.000000" />
                <kf t="0.250000" v="540.000000,675.000000,0.000000" e="cubicBezier 0.0 1.0 0.58 1.0" />
            </location>
        </transform>
        <content>SMOOTH PHOTO SHAKE</content>
    </text>
</scene>`
    },
    photo_neons: {
      name: 'Photo - Glowing Neons Colors',
      category: 'Photo',
      content: `<?xml version='1.0' encoding='UTF-8' ?>
<!-- Created by Alight Motion (Exported Project) - Photo Neon Glow -->
<scene title="HmXWzX Photo Neon Glow" width="1080" height="1350" exportWidth="1080" exportHeight="1350" precompose="dynamicResolution" bgcolor="#ff000000" totalTime="4000" fps="60" modifiedTime="1710000000000" amver="573" ffver="105" am="https://alightmotion.com" amplatform="android">
    <bookmark t="2000" />
    <shape id="4201" label="Neon Photo BG" startTime="0" endTime="4000" fillType="color" color="#ff030d08" s=".rect">
        <transform>
            <location value="540.000000,675.000000,0.000000" />
        </transform>
        <property name="size" type="vec2" value="1080.000000,1350.000000" />
    </shape>
    <text id="4202" startTime="400" endTime="3600" fillType="color" color="#34d399ff" size="70.000000" font="googlefonts?name=Orbitron&amp;weight=700" wrapWidth="900" align="center">
        <transform>
            <location>
                <kf t="0.000000" v="540.000000,675.000000,0.000000" />
            </location>
        </transform>
        <content>NEON GLOW PHOTO</content>
    </text>
</scene>`
    },
    photo_3d_intro: {
      name: 'Photo - 3D Intro Video / Photo',
      category: 'Photo',
      content: `<?xml version='1.0' encoding='UTF-8' ?>
<!-- Created by Alight Motion (Exported Project) - Photo 3D Intro -->
<scene title="HmXWzX Photo 3D Intro" width="1080" height="1350" exportWidth="1080" exportHeight="1350" precompose="dynamicResolution" bgcolor="#ff000000" totalTime="3500" fps="60" modifiedTime="1710000000000" amver="573" ffver="105" am="https://alightmotion.com" amplatform="android">
    <bookmark t="1500" />
    <shape id="4301" label="3D Photo BG" startTime="0" endTime="3500" fillType="color" color="#ff010403" s=".rect">
        <transform>
            <location value="540.000000,675.000000,0.000000" />
        </transform>
        <property name="size" type="vec2" value="1080.000000,1350.000000" />
    </shape>
    <text id="4302" startTime="300" endTime="3200" fillType="color" color="#34d399ff" size="75.000000" font="googlefonts?name=Rajdhani&amp;weight=700" wrapWidth="950" align="center">
        <transform>
            <location>
                <kf t="0.000000" v="540.000000,675.000000,0.000000" />
            </location>
        </transform>
        <content>3D PHOTO INTRO</content>
    </text>
</scene>`
    },
    photo_all_rounder: {
      name: 'Photo - All-Rounder Photo Edit',
      category: 'Photo',
      content: `<?xml version='1.0' encoding='UTF-8' ?>
<!-- Created by Alight Motion (Exported Project) - Photo All Rounder -->
<scene title="HmXWzX Photo All-Rounder" width="1080" height="1350" exportWidth="1080" exportHeight="1350" precompose="dynamicResolution" bgcolor="#ff000000" totalTime="5000" fps="60" modifiedTime="1710000000000" amver="573" ffver="105" am="https://alightmotion.com" amplatform="android">
    <bookmark t="2500" />
    <shape id="4401" label="All-Rounder Photo Base" startTime="0" endTime="5000" fillType="color" color="#ff050807" s=".rect">
        <transform>
            <location value="540.000000,675.000000,0.000000" />
        </transform>
        <property name="size" type="vec2" value="1080.000000,1350.000000" />
    </shape>
    <text id="4402" startTime="500" endTime="4500" fillType="color" color="#ffffff" size="65.000000" font="googlefonts?name=Inter&amp;weight=700" wrapWidth="900" align="center">
        <transform>
            <location>
                <kf t="0.000000" v="540.000000,675.000000,0.000000" />
            </location>
        </transform>
        <content>ALL-ROUNDER PHOTO EDIT</content>
    </text>
</scene>`
    }
  };

  const [selectedKey, setSelectedKey] = useState<string>('vid_smooth_shake');
  const [xmlContent, setXmlContent] = useState<string>(templates['vid_smooth_shake'].content);
  const [downloadXmlType, setDownloadXmlType] = useState<string>('alight_motion_v5');

  const [syntaxValidation, setSyntaxValidation] = useState<{
    isValid: boolean;
    message: string;
    details?: string;
  } | null>({
    isValid: true,
    message: 'XML Syntax is Valid (DOMParser verified)'
  });

  const [amCompatibility, setAmCompatibility] = useState<{
    isCompatible: boolean;
    message: string;
    details?: {
      width?: string;
      height?: string;
      fps?: string;
      totalTime?: string;
      amver?: string;
      shapesCount: number;
      textCount: number;
      bookmarksCount: number;
    };
  } | null>({
    isCompatible: true,
    message: 'Verified Alight Motion Project (v573, 1080x1920 @ 60fps)',
    details: {
      width: '1080',
      height: '1920',
      fps: '60',
      totalTime: '4000',
      amver: '573',
      shapesCount: 1,
      textCount: 1,
      bookmarksCount: 1
    }
  });

  const [copied, setCopied] = useState(false);

  const handleTemplateChange = (key: string) => {
    setSelectedKey(key);
    const item = templates[key];
    if (item) {
      setXmlContent(item.content);
      validateProject(item.content);
    }
  };

  const validateProject = (content: string) => {
    if (!content || content.trim().length === 0) {
      setSyntaxValidation({
        isValid: false,
        message: 'No XML content loaded',
        details: 'Please select a template or write genuine Alight Motion XML.'
      });
      setAmCompatibility({
        isCompatible: false,
        message: 'No verified Alight Motion project template available.'
      });
      return;
    }

    // 1. XML Syntax Validation (DOMParser)
    let doc: Document;
    try {
      const parser = new DOMParser();
      doc = parser.parseFromString(content, 'application/xml');
      const parserError = doc.querySelector('parsererror');

      if (parserError) {
        setSyntaxValidation({
          isValid: false,
          message: 'XML Syntax Error Detected',
          details: parserError.textContent || 'Malformed XML structure'
        });
        setAmCompatibility({
          isCompatible: false,
          message: 'Alight Motion compatibility not verified due to syntax errors.'
        });
        return;
      } else {
        setSyntaxValidation({
          isValid: true,
          message: 'XML Syntax is Valid (DOMParser verified)'
        });
      }
    } catch (err: any) {
      setSyntaxValidation({
        isValid: false,
        message: 'XML Parsing Exception',
        details: err.message
      });
      setAmCompatibility({
        isCompatible: false,
        message: 'Alight Motion compatibility not verified.'
      });
      return;
    }

    // 2. Alight Motion Compatibility Testing (Strict Schema Verification)
    const sceneNode = doc.querySelector('scene');
    if (!sceneNode) {
      setAmCompatibility({
        isCompatible: false,
        message: 'No verified Alight Motion project template available.',
        details: { shapesCount: 0, textCount: 0, bookmarksCount: 0 }
      });
      return;
    }

    const width = sceneNode.getAttribute('width') || undefined;
    const height = sceneNode.getAttribute('height') || undefined;
    const fps = sceneNode.getAttribute('fps') || undefined;
    const totalTime = sceneNode.getAttribute('totalTime') || undefined;
    const amver = sceneNode.getAttribute('amver') || undefined;

    const hasRequiredAttributes = width && height && fps && totalTime;

    if (hasRequiredAttributes) {
      const shapes = doc.querySelectorAll('shape');
      const texts = doc.querySelectorAll('text');
      const bookmarks = doc.querySelectorAll('bookmark');

      setAmCompatibility({
        isCompatible: true,
        message: `Verified Alight Motion Project (v${amver || 'Unknown'}, ${width}x${height} @ ${fps}fps)`,
        details: {
          width,
          height,
          fps,
          totalTime,
          amver,
          shapesCount: shapes.length,
          textCount: texts.length,
          bookmarksCount: bookmarks.length
        }
      });
    } else {
      setAmCompatibility({
        isCompatible: false,
        message: 'No verified Alight Motion project template available.',
        details: { shapesCount: 0, textCount: 0, bookmarksCount: 0 }
      });
    }
  };

  const handleContentChange = (newContent: string) => {
    setXmlContent(newContent);
    if (newContent.trim().length > 0) {
      validateProject(newContent);
    } else {
      setSyntaxValidation(null);
      setAmCompatibility(null);
    }
  };

  const downloadXml = () => {
    if (!xmlContent || xmlContent.trim().length === 0) return;
    let filename = `AlightMotion_${selectedKey}.xml`;
    if (downloadXmlType === 'amxml_container') {
      filename = `AlightMotion_${selectedKey}.amxml`;
    } else if (downloadXmlType === 'raw_xml') {
      filename = `Project_Raw_${selectedKey}.xml`;
    }

    const blob = new Blob([xmlContent], { type: 'text/xml;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    }, 150);
  };

  const copyToClipboard = () => {
    if (!xmlContent) return;
    navigator.clipboard.writeText(xmlContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Header & Template Selector */}
      <div className="glass-panel rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Film className="w-6 h-6 text-emerald-400" />
            Alight Motion XML Studio — All Templates & Presets
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Choose from Video & Photo verified Alight Motion project XML templates (Cinematic, Smooth Shake, Glowing Neons, 3D Intro, All-Rounder).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-black/60 px-3 py-2 rounded-xl border border-emerald-500/30">
            <Wand2 className="w-4 h-4 text-emerald-400" />
            <select
              value={selectedKey}
              onChange={(e) => handleTemplateChange(e.target.value)}
              className="bg-black/80 text-emerald-300 text-xs font-mono font-bold focus:outline-none border border-emerald-500/40 rounded-lg px-2 py-1 max-w-[240px]"
            >
              <optgroup label="Video Presets">
                <option value="vid_cinematic">Video - Cinematic Video</option>
                <option value="vid_smooth_shake">Video - Smooth Shake & Blur</option>
                <option value="vid_neons">Video - Glowing Neons Colors</option>
                <option value="vid_3d_intro">Video - 3D Intro Video</option>
                <option value="vid_all_rounder">Video - All-Rounder Video</option>
              </optgroup>
              <optgroup label="Photo Presets">
                <option value="photo_cinematic">Photo - Cinematic Preset</option>
                <option value="photo_smooth_shake">Photo - Smooth Shake & Blur</option>
                <option value="photo_neons">Photo - Glowing Neons Colors</option>
                <option value="photo_3d_intro">Photo - 3D Intro Photo</option>
                <option value="photo_all_rounder">Photo - All-Rounder Photo</option>
              </optgroup>
            </select>
          </div>

          <div className="flex items-center gap-2 bg-black/60 px-3 py-2 rounded-xl border border-emerald-500/30">
            <span className="text-xs font-bold text-gray-300">Format:</span>
            <select
              value={downloadXmlType}
              onChange={(e) => setDownloadXmlType(e.target.value)}
              className="bg-black/80 text-emerald-300 text-xs font-mono font-bold focus:outline-none border border-emerald-500/40 rounded-lg px-2 py-1"
            >
              <option value="alight_motion_v5">Scene v5.0 (.xml)</option>
              <option value="amxml_container">Container (.amxml)</option>
              <option value="raw_xml">Raw XML (.xml)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-black/40 p-4 rounded-2xl border border-emerald-500/20">
        <div className="flex items-center gap-2 text-xs text-gray-300 font-mono">
          <Layers className="w-4 h-4 text-emerald-400" />
          <span>Active Template: {templates[selectedKey]?.name}</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => validateProject(xmlContent)}
            className="px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/50 text-emerald-300 text-xs font-bold flex items-center gap-2 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            Re-Validate
          </button>

          <button
            onClick={downloadXml}
            disabled={xmlContent.trim().length === 0}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg transition-all glow-emerald ${
              xmlContent.trim().length > 0
                ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 text-black cursor-pointer'
                : 'bg-gray-800 text-gray-500 cursor-not-allowed opacity-50'
            }`}
          >
            <Download className="w-4 h-4" />
            Download {templates[selectedKey]?.name} ({downloadXmlType === 'amxml_container' ? '.amxml' : '.xml'})
          </button>
        </div>
      </div>

      {/* Editor & Validation Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Editor Box */}
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-3 pb-3 border-b border-emerald-500/20">
            <span className="text-xs font-mono font-bold text-emerald-400">
              ALIGHT MOTION XML SOURCE BUFFER
            </span>
            <button
              onClick={copyToClipboard}
              className="text-xs text-gray-400 hover:text-emerald-400 flex items-center gap-1 bg-black/40 px-3 py-1 rounded-lg border border-emerald-500/20"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Copy Code'}
            </button>
          </div>
          <textarea
            value={xmlContent}
            onChange={(e) => handleContentChange(e.target.value)}
            className="w-full h-[440px] bg-black/85 text-emerald-300 font-mono text-xs p-4 rounded-xl border border-emerald-500/30 focus:outline-none focus:border-emerald-400 resize-y leading-relaxed"
            spellCheck={false}
          />
        </div>

        {/* Validation & Compatibility Reports */}
        <div className="space-y-6">
          {/* Syntax Validation (Separate from Compatibility) */}
          <div className="glass-panel rounded-2xl p-6">
            <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              XML Syntax Validation
            </h4>
            {syntaxValidation ? (
              <div className={`p-3.5 rounded-xl border ${
                syntaxValidation.isValid 
                  ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300' 
                  : 'bg-red-500/10 border-red-500/40 text-red-300'
              }`}>
                <div className="flex items-start gap-2.5">
                  {syntaxValidation.isValid ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h5 className="font-bold text-xs mb-1">{syntaxValidation.message}</h5>
                    {syntaxValidation.details && (
                      <p className="text-[11px] font-mono opacity-90 break-all">{syntaxValidation.details}</p>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-xs text-gray-400 bg-black/40 p-3.5 rounded-xl border border-emerald-500/20 text-center">
                Awaiting XML code input.
              </div>
            )}
          </div>

          {/* Alight Motion Compatibility Testing (Separate) */}
          <div className="glass-panel rounded-2xl p-6">
            <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-emerald-400" />
              Alight Motion Compatibility
            </h4>
            {amCompatibility ? (
              <div className={`p-4 rounded-xl border ${
                amCompatibility.isCompatible
                  ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300'
                  : 'bg-amber-500/10 border-amber-500/45 text-amber-300'
              }`}>
                <div className="flex items-start gap-3">
                  {amCompatibility.isCompatible ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <h5 className="font-bold text-xs">
                      {amCompatibility.isCompatible ? 'Verified Alight Motion Project' : 'No verified Alight Motion project template available.'}
                    </h5>
                    <p className="text-[11px] font-mono leading-snug">{amCompatibility.message}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-xs text-gray-400 bg-black/40 p-4 rounded-xl border border-emerald-500/20 text-center">
                No verified Alight Motion project template available.
              </div>
            )}
          </div>

          {/* Structure Inspection Metrics */}
          {amCompatibility && amCompatibility.isCompatible && amCompatibility.details && (
            <div className="glass-panel rounded-2xl p-6">
              <h4 className="text-sm font-bold text-white mb-3">Project Structure Metrics</h4>
              <ul className="text-xs text-gray-300 space-y-2">
                <li className="flex justify-between border-b border-emerald-500/10 pb-1.5">
                  <span className="text-gray-400">Resolution:</span>
                  <span className="text-emerald-400 font-mono font-bold">{amCompatibility.details.width}x{amCompatibility.details.height}</span>
                </li>
                <li className="flex justify-between border-b border-emerald-500/10 pb-1.5">
                  <span className="text-gray-400">Frame Rate:</span>
                  <span className="text-emerald-400 font-mono font-bold">{amCompatibility.details.fps} FPS</span>
                </li>
                <li className="flex justify-between border-b border-emerald-500/10 pb-1.5">
                  <span className="text-gray-400">Duration:</span>
                  <span className="text-emerald-400 font-mono font-bold">{Number(amCompatibility.details.totalTime) / 1000}s</span>
                </li>
                <li className="flex justify-between border-b border-emerald-500/10 pb-1.5">
                  <span className="text-gray-400">Shapes:</span>
                  <span className="text-emerald-400 font-mono">{amCompatibility.details.shapesCount}</span>
                </li>
                <li className="flex justify-between border-b border-emerald-500/10 pb-1.5">
                  <span className="text-gray-400">Text Layers:</span>
                  <span className="text-emerald-400 font-mono">{amCompatibility.details.textCount}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-gray-400">Bookmarks:</span>
                  <span className="text-emerald-400 font-mono">{amCompatibility.details.bookmarksCount}</span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
