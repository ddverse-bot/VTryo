
import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, Garment, TryOnResult } from '../types';
import { getOutfitRecommendations, generateVirtualTryOn } from '../services/geminiService';
import { 
  Loader2, RefreshCw, ChevronLeft, Plus, Ruler, Star, CheckCircle, 
  Box, Zap, ZoomIn, ZoomOut, RotateCw, Move, Maximize, X, 
  ShoppingBag, Layers, MousePointer2, Fingerprint, Bookmark, Check
} from 'lucide-react';

interface TryOnRoomProps {
  user: UserProfile;
  outfit: Garment[];
  onBack: () => void;
  onRemoveGarment: (id: string) => void;
  onAddMore: () => void;
  onSaveToHistory: (result: TryOnResult, outfit: Garment[]) => void;
}

type ControlMode = 'rotate' | 'pan';

const TryOnRoom: React.FC<TryOnRoomProps> = ({ user, outfit, onBack, onRemoveGarment, onAddMore, onSaveToHistory }) => {
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<TryOnResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);
  const [sizeRecs, setSizeRecs] = useState<{ garmentId: string; size: string }[]>([]);
  const [isSaved, setIsSaved] = useState(false);

  // 3D Viewport State
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isRotating, setIsRotating] = useState(false);
  const [controlMode, setControlMode] = useState<ControlMode>('rotate');
  
  // Interaction State
  const [isDragging, setIsDragging] = useState(false);
  const lastPos = useRef({ x: 0, y: 0 });
  const viewportRef = useRef<HTMLDivElement>(null);

  const steps = [
    "Analyzing outfit layers...",
    "Scanning fabric collisions...",
    "Running VTryOn Multi-Fit Engine...",
    "Simulating physics & drape...",
    "Rendering 3D visualization..."
  ];

  useEffect(() => {
    let stepInterval: any;
    if (loading) {
      stepInterval = setInterval(() => {
        setLoadingStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
      }, 1500);
    }
    return () => clearInterval(stepInterval);
  }, [loading]);

  useEffect(() => {
    let animFrame: number;
    if (isRotating && !loading && result) {
      const animate = () => {
        setRotation(prev => (prev + 0.4) % 360);
        animFrame = requestAnimationFrame(animate);
      };
      animFrame = requestAnimationFrame(animate);
    }
    return () => cancelAnimationFrame(animFrame);
  }, [isRotating, loading, result]);

  const processTryOn = async () => {
    if (outfit.length === 0) {
      setError("Your outfit is empty. Add some garments to start the try-on.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    setLoadingStep(0);
    setIsSaved(false);
    try {
      if (!user.photoUrl) throw new Error("Missing user photo");
      
      const recommendations = await getOutfitRecommendations(user, outfit);
      const visualUrl = await generateVirtualTryOn(user.photoUrl, outfit);
      
      setSizeRecs(recommendations.sizeRecommendations);
      setResult({
        recommendedSize: recommendations.sizeRecommendations.map(r => r.size).join(', '),
        confidence: recommendations.confidence,
        visualizedImageUrl: visualUrl,
        reasoning: recommendations.reasoning
      });
    } catch (err: any) {
      console.error(err);
      setError("Processing failed. This usually happens with complex layering. Try simplifying the outfit.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    processTryOn();
  }, [outfit, user]);

  // Interaction Handlers
  const handleStart = (clientX: number, clientY: number) => {
    setIsDragging(true);
    lastPos.current = { x: clientX, y: clientY };
  };

  const handleMove = (clientX: number, clientY: number) => {
    if (!isDragging) return;
    
    const deltaX = clientX - lastPos.current.x;
    
    if (controlMode === 'rotate') {
      setRotation(prev => prev + deltaX * 0.5);
    } else {
      const deltaY = clientY - lastPos.current.y;
      setPosition(prev => ({
        x: prev.x + deltaX,
        y: prev.y + deltaY
      }));
    }
    
    lastPos.current = { x: clientX, y: clientY };
  };

  const handleEnd = () => setIsDragging(false);

  const onMouseDown = (e: React.MouseEvent) => handleStart(e.clientX, e.clientY);
  const onMouseMove = (e: React.MouseEvent) => handleMove(e.clientX, e.clientY);
  const onTouchStart = (e: React.TouchEvent) => handleStart(e.touches[0].clientX, e.touches[0].clientY);
  const onTouchMove = (e: React.TouchEvent) => {
    e.preventDefault();
    handleMove(e.touches[0].clientX, e.touches[0].clientY);
  };

  const resetView = () => {
    setZoom(1);
    setRotation(0);
    setPosition({ x: 0, y: 0 });
    setIsRotating(false);
    setControlMode('rotate');
  };

  const handleSave = () => {
    if (result && !isSaved) {
      onSaveToHistory(result, outfit);
      setIsSaved(true);
    }
  };

  const totalPrice = outfit.reduce((sum, g) => sum + g.price, 0);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center bg-neutral-50">
        <div className="relative mb-16 perspective-container">
          <div className="w-40 h-40 bg-white rounded-[2.5rem] shadow-2xl flex items-center justify-center relative overflow-hidden transform rotate-Y-12 animate-pulse preserve-3d">
             <div className="scan-line" />
             <Layers size={60} className="text-indigo-600 relative z-20" />
          </div>
          <div className="absolute -top-6 -right-6 bg-indigo-600 text-white px-6 py-2 rounded-2xl text-xs font-black uppercase tracking-[0.2em] shadow-lg">
            Outfit Rendering
          </div>
        </div>
        <h2 className="text-4xl font-black mb-4 tracking-tighter">Layering Your Outfit</h2>
        <p className="text-neutral-400 font-bold uppercase tracking-[0.3em] text-[10px] mb-12">
          {steps[loadingStep]}
        </p>
        <div className="w-full max-w-sm bg-neutral-200 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-indigo-600 h-full transition-all duration-700 ease-out shadow-[0_0_20px_rgba(99,102,241,0.5)]" 
            style={{ width: `${((loadingStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>
    );
  }

  if (error || outfit.length === 0) {
    return (
      <div className="max-w-xl mx-auto py-32 px-4 text-center">
        <div className="w-24 h-24 bg-indigo-50 text-indigo-500 rounded-3xl flex items-center justify-center mx-auto mb-8">
          <ShoppingBag size={40} />
        </div>
        <h2 className="text-3xl font-black mb-4 tracking-tight">{error || "Your Outfit is Empty"}</h2>
        <p className="text-neutral-500 font-medium mb-12 leading-relaxed">Add some items from your closet to see how they look together.</p>
        <div className="flex gap-4 justify-center">
          <button onClick={onAddMore} className="px-8 py-4 rounded-2xl bg-black text-white font-bold hover:bg-neutral-800 transition-all shadow-xl">Browse Closet</button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#f3f4f6] min-h-screen">
      <svg className="hidden">
        <filter id="fabricRipple">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" result="noise">
            <animate attributeName="baseFrequency" values="0.01;0.02;0.01" dur="8s" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="8" />
        </filter>
      </svg>

      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-12">
        <div className="flex justify-between items-center mb-12">
          <button 
            onClick={onBack}
            className="group flex items-center gap-3 text-neutral-500 hover:text-black font-bold transition-all"
          >
            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all shadow-sm">
              <ChevronLeft size={20} />
            </div>
            Back
          </button>
          
          <div className="flex items-center gap-4">
             <div className="hidden sm:block text-right">
                <div className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Outfit Total</div>
                <div className="text-xl font-black text-black">₹{totalPrice}</div>
             </div>
             <button onClick={handleSave} className={`${isSaved ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-white text-black hover:bg-black hover:text-white border-neutral-200'} px-6 py-3 rounded-2xl font-bold flex items-center gap-2 border transition-all shadow-sm group`}>
                {isSaved ? <Check size={18} /> : <Bookmark size={18} className="group-hover:fill-current" />}
                {isSaved ? 'Saved to History' : 'Save Look'}
             </button>
             <button onClick={onAddMore} className="bg-white hover:bg-black hover:text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 border border-neutral-200 transition-all shadow-sm group">
                <Plus size={18} className="group-hover:rotate-90 transition-transform" />
                Add More
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Outfit Sidebar */}
          <div className="lg:col-span-3 space-y-6 order-2 lg:order-1">
             <div className="bg-white p-6 rounded-[2.5rem] shadow-xl border border-neutral-100">
                <h3 className="text-xs font-black text-neutral-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                   <Layers size={14} className="text-indigo-600" /> Layered Outfit
                </h3>
                <div className="space-y-4">
                   {outfit.map(item => {
                      const rec = sizeRecs.find(r => r.garmentId === item.id);
                      return (
                        <div key={item.id} className="group relative bg-neutral-50 p-4 rounded-3xl border border-neutral-100 flex gap-4 hover:border-indigo-200 transition-all">
                           <div className="w-16 h-16 bg-white rounded-2xl overflow-hidden shrink-0 shadow-sm">
                              <img src={item.imageUrl} className="w-full h-full object-cover" alt={item.name} />
                           </div>
                           <div className="flex-1 min-w-0">
                              <div className="text-xs font-black text-black truncate mb-1">{item.name}</div>
                              <div className="flex items-center gap-2">
                                 <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">Size {rec?.size || '...'}</span>
                                 <span className="text-[10px] font-bold text-neutral-400">₹{item.price}</span>
                              </div>
                           </div>
                           <button 
                              onClick={() => onRemoveGarment(item.id)}
                              className="absolute -top-2 -right-2 w-6 h-6 bg-white text-red-500 rounded-full flex items-center justify-center shadow-lg border border-neutral-100 hover:bg-red-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                           >
                              <X size={12} />
                           </button>
                        </div>
                      );
                   })}
                   {outfit.length < 3 && (
                      <button 
                        onClick={onAddMore}
                        className="w-full py-8 border-2 border-dashed border-neutral-200 rounded-3xl text-neutral-300 hover:text-indigo-400 hover:border-indigo-400 transition-all flex flex-col items-center justify-center gap-2 group"
                      >
                         <Plus size={24} className="group-hover:scale-110 transition-transform" />
                         <span className="text-[10px] font-bold uppercase tracking-widest">Add Item</span>
                      </button>
                   )}
                </div>
             </div>

             <div className="bg-indigo-600 p-8 rounded-[2.5rem] text-white shadow-xl shadow-indigo-100">
                <div className="flex justify-between items-start mb-6">
                   <div className="text-[10px] font-black uppercase tracking-widest opacity-70">Fit Match</div>
                   <div className="text-2xl font-black">{Math.round((result?.confidence || 0) * 100)}%</div>
                </div>
                <div className="w-full bg-white/20 h-2 rounded-full mb-8">
                   <div className="bg-white h-full rounded-full transition-all duration-1000" style={{ width: `${(result?.confidence || 0) * 100}%` }} />
                </div>
                <p className="text-xs font-semibold italic opacity-90 leading-relaxed">
                   "{result?.reasoning}"
                </p>
             </div>
          </div>

          <div className="lg:col-span-9 space-y-8 order-1 lg:order-2">
            <div className="bg-white p-4 rounded-[3.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] relative perspective-container overflow-hidden">
              <div 
                ref={viewportRef}
                className={`rounded-[3rem] overflow-hidden relative group bg-neutral-100 h-[700px] cursor-${isDragging ? 'grabbing' : controlMode === 'rotate' ? 'crosshair' : 'move'}`}
                onMouseDown={onMouseDown}
                onMouseMove={onMouseMove}
                onMouseUp={handleEnd}
                onMouseLeave={handleEnd}
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={handleEnd}
              >
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 0)', backgroundSize: '40px 40px' }} />

                <div 
                  className="w-full h-full transition-transform duration-75 ease-out preserve-3d flex items-center justify-center"
                  style={{
                    transform: `translate3d(${position.x}px, ${position.y}px, 0) scale(${zoom}) rotateY(${rotation}deg)`,
                  }}
                >
                  <img 
                    src={result?.visualizedImageUrl} 
                    className="w-full h-full object-contain pointer-events-none select-none drop-shadow-2xl" 
                    style={{ filter: 'url(#fabricRipple)' }}
                    alt="Layered outfit visualization"
                    draggable={false}
                  />
                </div>

                <div className="absolute top-8 left-8 flex flex-col gap-3">
                  <div className="bg-black/80 backdrop-blur-xl text-white px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-3 shadow-2xl border border-white/10">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
                    Interactive Digital Twin
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={(e) => { e.stopPropagation(); setControlMode('rotate'); }}
                      className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${controlMode === 'rotate' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white/80 text-black border border-neutral-100'}`}
                    >
                      <RotateCw size={12} /> Rotate
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setControlMode('pan'); }}
                      className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${controlMode === 'pan' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white/80 text-black border border-neutral-100'}`}
                    >
                      <Move size={12} /> Pan
                    </button>
                  </div>
                </div>

                <div className="absolute top-8 right-8 w-16 h-16 pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity">
                   <div className="relative w-full h-full preserve-3d" style={{ transform: `rotateY(${rotation}deg)` }}>
                      <div className="absolute inset-0 border-2 border-indigo-400 rounded-lg transform rotateX(90deg)" />
                      <div className="absolute inset-0 border-2 border-indigo-200 rounded-lg" />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[8px] font-black text-indigo-600">3D</div>
                   </div>
                </div>

                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-2xl border border-white p-3 rounded-[2.5rem] flex items-center gap-1 shadow-[0_20px_50px_rgba(0,0,0,0.15)] scale-90 sm:scale-100">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setZoom(prev => Math.min(prev + 0.2, 4)); }} 
                    className="p-3 hover:bg-indigo-600 hover:text-white rounded-full transition-all text-neutral-600"
                    title="Zoom In"
                  >
                    <ZoomIn size={20} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setZoom(prev => Math.max(prev - 0.2, 0.4)); }} 
                    className="p-3 hover:bg-indigo-600 hover:text-white rounded-full transition-all text-neutral-600"
                    title="Zoom Out"
                  >
                    <ZoomOut size={20} />
                  </button>
                  <div className="w-px h-6 bg-neutral-200 mx-2" />
                  <button 
                    onClick={(e) => { e.stopPropagation(); setIsRotating(!isRotating); }} 
                    className={`p-3 rounded-full transition-all ${isRotating ? 'bg-indigo-600 text-white shadow-inner' : 'hover:bg-indigo-600 hover:text-white text-neutral-600'}`}
                    title="Auto-Rotate"
                  >
                    <RotateCw size={20} className={isRotating ? 'animate-spin' : ''} />
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setRotation(prev => prev + 90); }} 
                    className="p-3 hover:bg-indigo-600 hover:text-white rounded-full transition-all text-neutral-600"
                    title="90° Step"
                  >
                    <Maximize size={20} className="rotate-45" />
                  </button>
                  <div className="w-px h-6 bg-neutral-200 mx-2" />
                  <button 
                    onClick={(e) => { e.stopPropagation(); resetView(); }} 
                    className="p-3 hover:bg-black hover:text-white rounded-full transition-all text-neutral-600"
                    title="Reset View"
                  >
                    <RefreshCw size={20} />
                  </button>
                </div>

                <div className="absolute bottom-28 left-1/2 -translate-x-1/2 text-[9px] font-bold text-neutral-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  Drag to {controlMode} • Pinch/Scroll to Zoom
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TryOnRoom;
