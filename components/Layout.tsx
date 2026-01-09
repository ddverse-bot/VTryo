
import React from 'react';
import { ShoppingBag, User, Info, LogOut, LogIn } from 'lucide-react';
import { User as UserType } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeStep: string;
  onNavigate: (step: any) => void;
  user: UserType | null;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeStep, onNavigate, user, onLogout }) => {
  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col selection:bg-indigo-100 selection:text-indigo-900">
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-neutral-100 px-4 py-4 sm:px-12 flex justify-between items-center">
        <div 
          className="text-2xl font-[900] tracking-tighter text-black cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => onNavigate('home')}
        >
          VTRY<span className="text-indigo-600">ON</span>
        </div>
        
        <nav className="flex items-center gap-2 sm:gap-6">
          <button 
            onClick={() => onNavigate('about')}
            className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full transition-all ${activeStep === 'about' ? 'bg-indigo-50 text-indigo-600' : 'text-neutral-500 hover:text-black hover:bg-neutral-50'}`}
          >
            <Info size={18} />
            <span className="hidden md:inline">About</span>
          </button>
          
          <button 
            onClick={() => onNavigate('catalog')}
            className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full transition-all ${activeStep === 'catalog' ? 'bg-indigo-50 text-indigo-600' : 'text-neutral-500 hover:text-black hover:bg-neutral-50'}`}
          >
            <ShoppingBag size={18} />
            <span className="hidden md:inline">Catalog</span>
          </button>

          <div className="h-6 w-px bg-neutral-100 mx-2 hidden sm:block"></div>

          {user ? (
            <div className="flex items-center gap-2">
              <button 
                onClick={() => onNavigate('profile')}
                className={`flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full transition-all ${activeStep === 'profile' ? 'bg-indigo-50 text-indigo-600' : 'text-neutral-500 hover:text-black hover:bg-neutral-50'}`}
              >
                <User size={18} />
                <span className="hidden lg:inline">{user.name}</span>
              </button>
              <button 
                onClick={onLogout}
                className="p-2 text-neutral-400 hover:text-red-500 transition-colors"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <button 
              onClick={() => onNavigate('login')}
              className="flex items-center gap-2 text-sm font-black px-6 py-2 bg-black text-white rounded-full hover:bg-neutral-800 transition-all shadow-lg active:scale-95"
            >
              <LogIn size={18} />
              Sign In
            </button>
          )}
        </nav>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-white border-t border-neutral-100 py-12 px-4 text-center">
        <div className="max-w-7xl mx-auto">
          <div className="text-xl font-black tracking-tighter text-black mb-4">VTRYON</div>
          <p className="text-neutral-400 text-[10px] font-bold uppercase tracking-[0.3em] mb-4">The Future of Fitting</p>
          <div className="h-px w-20 bg-neutral-100 mx-auto mb-6"></div>
          <p className="text-neutral-500 text-sm font-medium">&copy; 2025 VTryOn Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
