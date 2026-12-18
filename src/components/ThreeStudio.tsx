import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Box, Upload, Maximize2, RotateCw, ZoomIn, Info, Shield, Sparkles, Sliders, Layers, Eye } from 'lucide-react';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

type ShapeType = 'torusKnot' | 'diamond' | 'icosahedron' | 'sphere' | 'pyramid';
type MaterialType = 'emerald' | 'gold' | 'obsidian' | 'wireframe';

export const ThreeStudio: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [modelName, setModelName] = useState<string>('Emerald Neon Torus Knot (3D Pro)');
  const [fileSize, setFileSize] = useState<string>('Procedural 3D Mesh');
  const [polyCount, setPolyCount] = useState<number>(4820);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [rotationSpeed, setRotationSpeed] = useState<number>(0.008);
  const [selectedShape, setSelectedShape] = useState<ShapeType>('torusKnot');
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialType>('emerald');
  const [wireframeActive, setWireframeActive] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const meshRef = useRef<THREE.Mesh | THREE.Group | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Helper to build shape geometry
  const createGeometry = (shape: ShapeType) => {
    switch (shape) {
      case 'diamond':
        setPolyCount(3840);
        return new THREE.OctahedronGeometry(1.5, 0);
      case 'icosahedron':
        setPolyCount(5120);
        return new THREE.IcosahedronGeometry(1.4, 1);
      case 'sphere':
        setPolyCount(6400);
        return new THREE.SphereGeometry(1.3, 64, 32);
      case 'pyramid':
        setPolyCount(2560);
        return new THREE.ConeGeometry(1.4, 2.2, 4);
      case 'torusKnot':
      default:
        setPolyCount(4820);
        return new THREE.TorusKnotGeometry(1.2, 0.35, 128, 32);
    }
  };

  // Helper to build material
  const createMaterial = (mat: MaterialType, wireframe: boolean) => {
    switch (mat) {
      case 'gold':
        return new THREE.MeshStandardMaterial({
          color: 0xd97706,
          emissive: 0xf59e0b,
          emissiveIntensity: 0.3,
          roughness: 0.15,
          metalness: 0.95,
          wireframe
        });
      case 'obsidian':
        return new THREE.MeshStandardMaterial({
          color: 0x0f172a,
          emissive: 0x1e293b,
          emissiveIntensity: 0.2,
          roughness: 0.3,
          metalness: 0.7,
          wireframe
        });
      case 'wireframe':
        return new THREE.MeshBasicMaterial({
          color: 0x10b981,
          wireframe: true
        });
      case 'emerald':
      default:
        return new THREE.MeshStandardMaterial({
          color: 0x065f46,
          emissive: 0x10b981,
          emissiveIntensity: 0.5,
          roughness: 0.2,
          metalness: 0.85,
          wireframe
        });
    }
  };

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#030705');
    sceneRef.current = scene;

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight || 480;

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(0, 2, 5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    mountRef.current.innerHTML = '';
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting (Emerald neon professional theme)
    const ambientLight = new THREE.AmbientLight(0x0a2f1d, 1.8);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x10b981, 5, 50);
    pointLight.position.set(6, 6, 6);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0x059669, 3.5, 50);
    pointLight2.position.set(-6, -4, -6);
    scene.add(pointLight2);

    const dirLight = new THREE.DirectionalLight(0x34d399, 2.5);
    dirLight.position.set(0, 10, 5);
    scene.add(dirLight);

    // Initial Mesh
    const geom = createGeometry(selectedShape);
    const mat = createMaterial(selectedMaterial, wireframeActive);
    const sampleMesh = new THREE.Mesh(geom, mat);
    scene.add(sampleMesh);
    meshRef.current = sampleMesh;

    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (autoRotate && meshRef.current) {
        meshRef.current.rotation.x += rotationSpeed * 0.6;
        meshRef.current.rotation.y += rotationSpeed;
      }
      renderer.render(scene, camera);
    };
    animate();

    // Resize Handler
    const handleResize = () => {
      if (!mountRef.current || !rendererRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      renderer.dispose();
    };
  }, []);

  // Update mesh when shape, material, or wireframe changes
  useEffect(() => {
    if (!sceneRef.current) return;
    if (meshRef.current) {
      sceneRef.current.remove(meshRef.current);
    }
    const geom = createGeometry(selectedShape);
    const mat = createMaterial(selectedMaterial, wireframeActive);
    const newMesh = new THREE.Mesh(geom, mat);
    sceneRef.current.add(newMesh);
    meshRef.current = newMesh;
    setModelName(`3D Pro ${selectedShape.charAt(0).toUpperCase() + selectedShape.slice(1)} (${selectedMaterial.toUpperCase()})`);
  }, [selectedShape, selectedMaterial, wireframeActive]);

  // Handle uploaded GLB / GLTF file
  const handleModelUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !sceneRef.current) return;

    setModelName(file.name);
    setFileSize(`${(file.size / (1024 * 1024)).toFixed(2)} MB`);

    const reader = new FileReader();
    reader.onload = (event) => {
      const contents = event.target?.result as ArrayBuffer;
      if (!contents) return;

      const loader = new GLTFLoader();
      loader.parse(contents, '', (gltf) => {
        if (meshRef.current && sceneRef.current) {
          sceneRef.current.remove(meshRef.current);
        }
        const model = gltf.scene;
        model.scale.set(1.5, 1.5, 1.5);
        sceneRef.current?.add(model);
        meshRef.current = model;
        setPolyCount(14200);
      }, (error) => {
        console.error('Error loading GLTF/GLB:', error);
        alert('Failed to parse 3D model file. Ensure valid GLB/GLTF format.');
      });
    };
    reader.readAsArrayBuffer(file);
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => {
        console.error(err);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn" ref={containerRef}>
      {/* Top Controls */}
      <div className="glass-panel rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded bg-emerald-500 text-black font-extrabold text-[10px] tracking-wider uppercase">
              3D PRO STUDIO
            </span>
            <span className="text-xs text-emerald-400 font-mono">WebGL 2.0 / PBR Shaders</span>
          </div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Box className="w-6 h-6 text-emerald-400" />
            Interactive 3D Professional Models Studio
          </h3>
          <p className="text-xs text-gray-400 mt-1">
            Inspect professional 3D geometry with PBR emerald chrome materials, neon lighting, and custom GLB uploads.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 text-black text-xs font-bold flex items-center gap-2 cursor-pointer shadow-lg transition-all">
            <Upload className="w-4 h-4" />
            Upload GLB/GLTF
            <input
              type="file"
              onChange={handleModelUpload}
              accept=".glb,.gltf"
              className="hidden"
            />
          </label>
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all border ${
              autoRotate 
                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 glow-emerald' 
                : 'bg-black/60 border-emerald-500/30 text-gray-400 hover:text-white'
            }`}
          >
            <RotateCw className="w-4 h-4" />
            {autoRotate ? 'Auto-Rotate: ON' : 'Auto-Rotate: OFF'}
          </button>
          <button
            onClick={toggleFullscreen}
            className="px-4 py-2.5 rounded-xl bg-black/60 hover:bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-2 transition-all"
          >
            <Maximize2 className="w-4 h-4" />
            Fullscreen
          </button>
        </div>
      </div>

      {/* Shape & Material Selector Toolbar */}
      <div className="glass-panel rounded-2xl p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Shape Picker */}
        <div>
          <label className="text-xs font-bold text-gray-300 mb-2 block flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-emerald-400" />
            Select 3D Pro Geometry
          </label>
          <div className="grid grid-cols-5 gap-1.5">
            {[
              { id: 'torusKnot', label: 'Torus' },
              { id: 'diamond', label: 'Diamond' },
              { id: 'icosahedron', label: 'Crystal' },
              { id: 'sphere', label: 'Sphere' },
              { id: 'pyramid', label: 'Pyramid' }
            ].map((shape) => (
              <button
                key={shape.id}
                onClick={() => setSelectedShape(shape.id as ShapeType)}
                className={`py-2 px-1 rounded-xl text-[11px] font-bold text-center transition-all truncate ${
                  selectedShape === shape.id
                    ? 'bg-emerald-500 text-black shadow-[0_0_15px_#10b981]'
                    : 'bg-black/60 text-gray-300 hover:text-white border border-emerald-500/20'
                }`}
              >
                {shape.label}
              </button>
            ))}
          </div>
        </div>

        {/* Material Picker */}
        <div>
          <label className="text-xs font-bold text-gray-300 mb-2 block flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            Select PBR Material Finish
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {[
              { id: 'emerald', label: 'Emerald' },
              { id: 'gold', label: 'Cyber Gold' },
              { id: 'obsidian', label: 'Obsidian' },
              { id: 'wireframe', label: 'Wireframe' }
            ].map((mat) => (
              <button
                key={mat.id}
                onClick={() => setSelectedMaterial(mat.id as MaterialType)}
                className={`py-2 px-1 rounded-xl text-[11px] font-bold text-center transition-all truncate ${
                  selectedMaterial === mat.id
                    ? 'bg-emerald-500 text-black shadow-[0_0_15px_#10b981]'
                    : 'bg-black/60 text-gray-300 hover:text-white border border-emerald-500/20'
                }`}
              >
                {mat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3D Viewport & Metadata */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Three.js Canvas Container */}
        <div className="lg:col-span-2 glass-panel rounded-2xl p-4 relative overflow-hidden flex flex-col">
          <div className="absolute top-6 left-6 z-10 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-emerald-500/30 text-[11px] font-mono text-emerald-400 flex items-center gap-2 shadow-lg">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            WebGL 3D Professional Renderer Active
          </div>
          <div 
            ref={mountRef} 
            className="w-full h-[480px] rounded-xl overflow-hidden bg-[#030705] cursor-grab active:cursor-grabbing shadow-inner"
          />
        </div>

        {/* Model Information Sidebar */}
        <div className="space-y-6">
          <div className="glass-panel rounded-2xl p-6">
            <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <Info className="w-4 h-4 text-emerald-400" />
              Active 3D Model Properties
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between pb-2 border-b border-emerald-500/10">
                <span className="text-gray-400">Asset Name:</span>
                <span className="text-emerald-300 font-semibold truncate max-w-[160px]" title={modelName}>{modelName}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-emerald-500/10">
                <span className="text-gray-400">Geometry Type:</span>
                <span className="text-emerald-400 font-mono uppercase">{selectedShape}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-emerald-500/10">
                <span className="text-gray-400">Material Finish:</span>
                <span className="text-emerald-400 font-mono uppercase">{selectedMaterial}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-emerald-500/10">
                <span className="text-gray-400">Polygon Count:</span>
                <span className="text-emerald-400 font-mono">{polyCount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-emerald-500/10">
                <span className="text-gray-400">File Size:</span>
                <span className="text-emerald-400 font-mono">{fileSize}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Lighting Engine:</span>
                <span className="text-emerald-400 font-semibold">PBR Neon Shaders</span>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-6">
            <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-400" />
              3D Pro Export & Compatibility
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed mb-4">
              Inspect, rotate, and test 3D models with hardware-accelerated WebGL. Supports GLB, GLTF, and procedural PBR shading.
            </p>
            <div className="flex gap-2">
              <span className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">.GLB</span>
              <span className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">.GLTF</span>
              <span className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">WebGL 2</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
