
import React, { useState } from 'react';
import { Garment, TryOnHistoryItem } from '../types';
import { analyzeGarmentUrl } from '../services/geminiService';
import { ShoppingBag, Link, Search, Loader2, Plus, History, Trash2, Calendar } from 'lucide-react';

interface CatalogProps {
  onSelect: (garment: Garment) => void;
  history: TryOnHistoryItem[];
  onRemoveHistory: (id: string) => void;
}

const Catalog: React.FC<CatalogProps> = ({ onSelect, history, onRemoveHistory }) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [importedCloset, setImportedCloset] = useState<Garment[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'imported' | 'history'>('imported');

  const handleImport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    setError(null);
    try {
      const newGarment = await analyzeGarmentUrl(url);
      setImportedCloset(prev => [newGarment, ...prev]);
      setUrl('');
      setActiveTab('imported');
      onSelect(newGarment);
    } catch (err) {
      setError("Failed to analyze the link. Please ensure it's a valid product URL.");
    } finally {
      setLoading(false);
    }
  };

  const removeFromCloset = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setImportedCloset(prev => prev.filter(item => item.id !== id));
  };

  const renderHistory = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {history.map((item) => (
        <div key={item.id} className="bg-white rounded-[3rem] overflow-hidden border border-neutral-100 shadow-xl group hover:shadow-2xl transition-all flex flex-col sm:flex-row">
          <div className="sm:w-1/2 aspect-square relative bg-neutral-100">
            <img src={item.result.visualizedImageUrl} className="w-full h-full object-contain" alt="Saved Try-On" />
            <div className="absolute top-4 left-4 bg-black/70 backdrop-blur text-white px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest flex items-center gap-2">
              <Calendar size={10} /> {item.date}
            </div>
            <button 
              onClick={() => onRemoveHistory(item.id)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/90 text-red-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-red-500 hover:text-white"
            >
              <Trash2 size={14} />
            </button>
          </div>
          <div className="sm:w-1/2 p-8 flex flex-col justify-center">
            <div className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-2 flex items-center gap-2">
              <History size={10} /> Saved Result
            </div>
            <div className="text-xl font-black mb-4 leading-tight">Recommended Size: {item.result.recommendedSize}</div>
            <div className="space-y-3 mb-6">
              <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Outfit Items:</div>
              <div className="flex -space-x-2">
                {item.outfit.map((g, idx) => (
                  <div key={idx} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-sm" title={g.name}>
                    <img src={g.imageUrl} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
            <div className="text-xs text-neutral-500 leading-relaxed italic line-clamp-3">
              "{item.result.reasoning}"
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto py-12 sm:py-20 px-4 sm:px-12">
      <div className="mb-16 text-center">
        <h2 className="text-5xl font-[950] text-black tracking-tighter mb-4">Your Virtual Closet</h2>
        <p className="text-neutral-500 font-medium text-lg">Paste a product URL to add it to your closet and start trying it on.</p>
      </div>

      <div className="max-w-3xl mx-auto mb-20">
        <form onSubmit={handleImport} className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex flex-col sm:flex-row gap-4 p-4 bg-white rounded-[2rem] border border-neutral-100 shadow-2xl">
            <div className="flex-1 flex items-center gap-4 px-4 bg-neutral-50 rounded-2xl border border-neutral-100 focus-within:border-indigo-500 transition-all">
              <Link className="text-neutral-400" size={20} />
              <input 
                type="text" 
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste Myntra / Ajio / Zara link..."
                className="w-full py-4 bg-transparent outline-none text-neutral-900 font-medium placeholder:text-neutral-300"
              />
            </div>
            <button 
              type="submit"
              disabled={loading || !url}
              className="bg-black hover:bg-neutral-800 text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95"
            >
              {loading ? <Loader2 size={20} className="animate-spin" /> : <Search size={20} />}
              {loading ? 'Analyzing...' : 'Import to Closet'}
            </button>
          </div>
          {error && <p className="mt-4 text-red-500 text-sm font-bold text-center">{error}</p>}
        </form>
      </div>

      <div>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-12">
          <div className="flex items-center gap-3">
            <ShoppingBag className="text-indigo-600" size={24} />
            <h3 className="text-2xl font-black text-black tracking-tight">Closet & History</h3>
          </div>
          
          <div className="flex p-1.5 bg-neutral-100 rounded-2xl">
            <button 
              onClick={() => setActiveTab('imported')}
              className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'imported' ? 'bg-white text-black shadow-sm' : 'text-neutral-400 hover:text-neutral-600'}`}
            >
              My Closet ({importedCloset.length})
            </button>
            <button 
              onClick={() => setActiveTab('history')}
              className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'history' ? 'bg-white text-black shadow-sm' : 'text-neutral-400 hover:text-neutral-600'}`}
            >
              Saved Looks ({history.length})
            </button>
          </div>
        </div>

        {activeTab === 'history' ? (
          history.length === 0 ? (
            <div className="py-24 text-center border-2 border-dashed border-neutral-200 rounded-[3rem] bg-neutral-50/50">
              <div className="w-20 h-20 bg-white rounded-full shadow-sm flex items-center justify-center mx-auto mb-6 text-neutral-300">
                  <History size={32} />
              </div>
              <p className="text-neutral-400 font-bold uppercase tracking-widest text-sm">No saved looks yet</p>
              <p className="text-neutral-500 text-xs mt-2">Try an outfit in the Try-On Room and save your results.</p>
            </div>
          ) : renderHistory()
        ) : (
          importedCloset.length === 0 ? (
            <div className="py-24 text-center border-2 border-dashed border-neutral-200 rounded-[3rem] bg-neutral-50/50">
              <div className="w-20 h-20 bg-white rounded-full shadow-sm flex items-center justify-center mx-auto mb-6 text-neutral-300">
                  <Plus size={32} />
              </div>
              <p className="text-neutral-400 font-bold uppercase tracking-widest text-sm">Your closet is empty</p>
              <p className="text-neutral-500 text-xs mt-2">Try importing a garment using the link above.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 perspective-container">
              {importedCloset.map(item => (
                <div 
                  key={item.id} 
                  className="group relative bg-white rounded-[2.5rem] overflow-hidden border border-neutral-100 transition-all hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.12)] cursor-pointer card-3d preserve-3d"
                  onClick={() => onSelect(item)}
                >
                  <div className="aspect-[4/5] overflow-hidden bg-neutral-50 relative">
                    <img 
                      src={item.imageUrl} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                      alt={item.name}
                    />
                    <div className="absolute top-6 right-6 z-20">
                      <button 
                        onClick={(e) => removeFromCloset(item.id, e)}
                        className="w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-red-500 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all shadow-sm"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-extrabold text-2xl text-neutral-900 leading-none tracking-tight truncate flex-1 pr-4">{item.name}</h3>
                      <span className="font-black text-indigo-600">₹{item.price}</span>
                    </div>
                    <p className="text-neutral-400 text-sm font-medium mb-8 line-clamp-2 leading-relaxed">{item.description}</p>
                    
                    <div className="flex items-center gap-3">
                      <button className="flex-1 bg-neutral-900 text-white py-4 rounded-2xl font-bold text-sm tracking-wide transition-all hover:bg-indigo-600 active:scale-95">
                        Virtual Try-On
                      </button>
                    </div>
                  </div>

                  <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-indigo-600 border border-indigo-50 shadow-sm">
                    {item.category}
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default Catalog;
