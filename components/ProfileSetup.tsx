
import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Camera, Upload, Check } from 'lucide-react';

interface ProfileSetupProps {
  onComplete: (profile: UserProfile) => void;
  initialProfile: UserProfile;
}

const ProfileSetup: React.FC<ProfileSetupProps> = ({ onComplete, initialProfile }) => {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [dragActive, setDragActive] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile(prev => ({ ...prev, photoUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const isFormValid = profile.height && profile.weight && profile.photoUrl;

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold mb-2">Build Your Digital Twin</h2>
        <p className="text-neutral-500">We need your measurements and a clear photo to create your virtual fit.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="bg-white p-6 rounded-3xl border border-neutral-200 shadow-sm">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Ruler className="text-indigo-600" size={20} /> Measurements
            </h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-neutral-700">Height (cm)</label>
                  <input 
                    type="number" 
                    name="height"
                    value={profile.height}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="175"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-neutral-700">Weight (kg)</label>
                  <input 
                    type="number" 
                    name="weight"
                    value={profile.weight}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="70"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-neutral-500 uppercase tracking-wider">Chest (cm)</label>
                  <input 
                    type="number" 
                    name="chest"
                    value={profile.chest || ''}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="90"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-neutral-500 uppercase tracking-wider">Waist (cm)</label>
                  <input 
                    type="number" 
                    name="waist"
                    value={profile.waist || ''}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="75"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-neutral-500 uppercase tracking-wider">Hips (cm)</label>
                  <input 
                    type="number" 
                    name="hips"
                    value={profile.hips || ''}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    placeholder="95"
                  />
                </div>
              </div>
            </div>
          </div>
          
          <button 
            disabled={!isFormValid}
            onClick={() => onComplete(profile)}
            className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${isFormValid ? 'bg-black text-white hover:bg-neutral-800' : 'bg-neutral-200 text-neutral-400 cursor-not-allowed'}`}
          >
            Save Profile & View Catalog <Check size={20} />
          </button>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-neutral-200 shadow-sm h-full flex flex-col">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Camera className="text-indigo-600" size={20} /> Reference Photo
            </h3>
            
            <div 
              className={`flex-1 flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-8 transition-all relative overflow-hidden ${dragActive ? 'border-indigo-500 bg-indigo-50/50' : 'border-neutral-200 bg-neutral-50'}`}
              onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
              onDragLeave={() => setDragActive(false)}
              onDrop={(e) => { e.preventDefault(); setDragActive(false); /* file handling logic here */ }}
            >
              {profile.photoUrl ? (
                <div className="relative w-full h-full group">
                  <img src={profile.photoUrl} className="w-full h-full object-cover rounded-xl" alt="User reference" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-xl">
                    <label className="cursor-pointer bg-white text-black px-4 py-2 rounded-lg font-medium flex items-center gap-2">
                      <Upload size={16} /> Replace Photo
                      <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                    </label>
                  </div>
                </div>
              ) : (
                <>
                  <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 text-neutral-400">
                    <Upload size={24} />
                  </div>
                  <p className="text-neutral-500 text-center mb-4">
                    <span className="font-bold text-neutral-900">Upload a photo</span> or drag and drop
                  </p>
                  <p className="text-xs text-neutral-400 text-center max-w-[200px]">
                    Ensure full-body coverage, clear lighting, and a simple background for best AI results.
                  </p>
                  <label className="absolute inset-0 cursor-pointer">
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                  </label>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper internal component
const Ruler: React.FC<{className?: string, size?: number}> = ({className, size}) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.3 15.3l-5-5L12 14.7l-1.4-1.4L15.3 8.6l-5-5L1.7 12.2l5 5L8.1 15.8l1.4 1.4L5.3 21.4z"/><path d="M7 14l-1.5-1.5"/><path d="M10 11l-1.5-1.5"/><path d="M13 8l-1.5-1.5"/></svg>
);

export default ProfileSetup;
