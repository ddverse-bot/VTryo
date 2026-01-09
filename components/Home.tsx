
import React from 'react';
import { ArrowRight, Box, Ruler, Camera, Layers, Globe } from 'lucide-react';

interface HomeProps {
  onStart: () => void;
}

const Home: React.FC<HomeProps> = ({ onStart }) => {
  return (
    <div className="relative overflow-hidden bg-white">
      {/* Decorative 3D elements */}
      <div className="absolute top-20 -left-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl floating" />
      <div className="absolute top-1/2 -right-20 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl floating" style={{ animationDelay: '-3s' }} />

      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 pb-12 px-4 perspective-container">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="text-left z-10 relative">
            {/* High-Resolution Fashion Background Image */}
            <div className="absolute -top-32 -left-32 w-[140%] h-[140%] -z-10 pointer-events-none overflow-hidden select-none">
                <img 
                    src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80" 
                    className="w-full h-full object-cover scale-110 rotate-2 opacity-[0.06] blur-[40px] saturate-150"
                    alt="Fashion background texture"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-white via-transparent to-white opacity-40"></div>
            </div>
            
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-8 border border-indigo-100/50 shadow-sm">
              <Globe size={14} /> Shop Anywhere, Try On Here
            </div>
            
            <h1 className="text-6xl sm:text-8xl font-[950] text-black mb-8 leading-[0.9] tracking-tighter relative">
              Shop Smarter. <br/>
              <span className="relative inline-block">
                <span className="text-indigo-600">Try VTryOn.</span>
                <span className="absolute -bottom-2 left-0 w-full h-2 bg-indigo-100/30 -z-10 rounded-full"></span>
              </span>
            </h1>
            
            <p className="text-xl text-neutral-500 mb-12 max-w-xl leading-relaxed font-medium">
              Import any garment from Myntra, Ajio, or any shopping site. VTryOn AI visualizes the fit on your digital twin in seconds.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onStart}
                className="bg-black hover:bg-neutral-800 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-3 shadow-2xl shadow-black/10"
              >
                Start Your Try-On <ArrowRight size={20} />
              </button>
            </div>
          </div>

          <div className="relative group perspective-container hidden lg:block">
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl transform rotate-Y-12 hover:rotate-0 transition-transform duration-1000 ease-out card-3d">
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80" 
                className="w-full h-[600px] object-cover"
                alt="Shopping cart visualization"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-10 left-10 text-white">
                <div className="text-xs font-bold uppercase tracking-widest opacity-70 mb-2">Powered by VTryOn AI</div>
                <div className="text-2xl font-black">Universal Store Importer</div>
              </div>
            </div>
            <div className="absolute -inset-4 border-2 border-indigo-100 rounded-[3.5rem] -z-10 transform translate-x-4 translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-1000" />
          </div>
        </div>
      </section>

      <section className="py-32 px-4 bg-white relative z-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="text-center group">
            <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-[2rem] flex items-center justify-center mx-auto mb-8 transform group-hover:scale-110 group-hover:rotate-6 transition-transform">
              <Link size={36} className="text-indigo-600" />
            </div>
            <h3 className="text-2xl font-black mb-4">Link Importer</h3>
            <p className="text-neutral-500 font-medium leading-relaxed">Simply paste a product URL from your favorite store. Our AI handles the extraction and 3D modeling automatically.</p>
          </div>
          <div className="text-center group">
            <div className="w-20 h-20 bg-neutral-900 text-white rounded-[2rem] flex items-center justify-center mx-auto mb-8 transform group-hover:scale-110 group-hover:-rotate-6 transition-transform">
              <Layers size={36} />
            </div>
            <h3 className="text-2xl font-black mb-4">3D Visualization</h3>
            <p className="text-neutral-500 font-medium leading-relaxed">Photorealistic clothing draping simulation that captures fabric flow and texture on your unique body shape.</p>
          </div>
          <div className="text-center group">
            <div className="w-20 h-20 bg-pink-50 text-pink-600 rounded-[2rem] flex items-center justify-center mx-auto mb-8 transform group-hover:scale-110 group-hover:rotate-6 transition-transform">
              <Camera size={36} />
            </div>
            <h3 className="text-2xl font-black mb-4">Digital Twin</h3>
            <p className="text-neutral-500 font-medium leading-relaxed">Build your measurement profile once. Use it to try on infinite garments from any retailer with high accuracy.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

// Helper internal component
const Link: React.FC<{className?: string, size?: number}> = ({className, size}) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
);

export default Home;
