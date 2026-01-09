
import React from 'react';
import { Sparkles, Shield, Cpu, Zap, Heart, MousePointer2, Ruler, Box } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto py-20 px-6">
      <div className="text-center mb-20">
        <h2 className="text-5xl font-[950] text-black tracking-tighter mb-6">Revolutionizing Digital Fashion</h2>
        <p className="text-xl text-neutral-500 max-w-2xl mx-auto font-medium">
          VTryOn is more than just a virtual fitting room. It's an AI-driven ecosystem designed to bridge the gap between digital browsing and real-world fitting.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
        <div className="bg-white p-10 rounded-[3rem] border border-neutral-100 shadow-xl">
          <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-8">
            <Zap size={28} />
          </div>
          <h3 className="text-2xl font-black mb-4">How VTryOn Works</h3>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 font-bold text-xs">1</div>
              <p className="text-neutral-500 text-sm font-medium leading-relaxed">
                <span className="text-black font-bold">Import:</span> Simply paste a URL from stores like Myntra or Ajio. Our system extracts the garment's visual data and sizing charts instantly.
              </p>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 font-bold text-xs">2</div>
              <p className="text-neutral-500 text-sm font-medium leading-relaxed">
                <span className="text-black font-bold">Analyze:</span> We compare the garment dimensions against your unique "Digital Twin" measurements (Height, Weight, Bust, Waist, Hips).
              </p>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 font-bold text-xs">3</div>
              <p className="text-neutral-500 text-sm font-medium leading-relaxed">
                <span className="text-black font-bold">Visualize:</span> Our 3D engine simulates the fabric drape and physics, showing you exactly how the outfit layers and fits in real-time.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[3rem] border border-neutral-100 shadow-xl">
          <div className="w-14 h-14 bg-pink-50 text-pink-600 rounded-2xl flex items-center justify-center mb-8">
            <Shield size={28} />
          </div>
          <h3 className="text-2xl font-black mb-4">Universal Compatibility</h3>
          <p className="text-neutral-500 leading-relaxed font-medium">
            Forget proprietary closets. VTryOn works with URLs from Myntra, Ajio, Zara, and more. Our URL analyzer extracts material properties and sizing charts in real-time to provide the most accurate size recommendations across different brands.
          </p>
        </div>
      </div>

      <div className="bg-black text-white p-12 rounded-[4rem] text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-[100px]" />
        <div className="relative z-10">
          <Heart className="mx-auto mb-6 text-pink-500 fill-pink-500" size={40} />
          <h3 className="text-3xl font-[900] mb-4">Our Mission</h3>
          <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
            We aim to reduce the massive environmental footprint of the fashion industry by minimizing returns. By ensuring a perfect fit before you buy, we save resources, time, and help you shop with absolute confidence.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
