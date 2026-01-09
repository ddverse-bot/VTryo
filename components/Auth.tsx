
import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, Loader2 } from 'lucide-react';

interface AuthProps {
  mode: 'login' | 'signup';
  onAuth: (user: any) => void;
  onSwitch: (mode: 'login' | 'signup') => void;
}

const Auth: React.FC<AuthProps> = ({ mode, onAuth, onSwitch }) => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', name: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mocking auth delay
    setTimeout(() => {
      onAuth({ id: '1', email: form.email, name: form.name || 'User' });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-md mx-auto py-24 px-6">
      <div className="bg-white p-10 rounded-[3rem] border border-neutral-100 shadow-2xl">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-[950] tracking-tighter mb-2">
            {mode === 'login' ? 'Welcome Back' : 'Join VTryOn'}
          </h2>
          <p className="text-neutral-400 font-medium text-sm">
            {mode === 'login' ? 'Sign in to access your virtual closet' : 'Create an account to start trying on outfits'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-2">Full Name</label>
              <div className="flex items-center gap-3 px-4 py-4 bg-neutral-50 rounded-2xl border border-neutral-100 focus-within:border-indigo-500 transition-all">
                <User size={18} className="text-neutral-300" />
                <input 
                  type="text" 
                  required
                  placeholder="John Doe"
                  className="bg-transparent outline-none w-full text-sm font-semibold"
                  value={form.name}
                  onChange={e => setForm({...form, name: e.target.value})}
                />
              </div>
            </div>
          )}
          
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-2">Email Address</label>
            <div className="flex items-center gap-3 px-4 py-4 bg-neutral-50 rounded-2xl border border-neutral-100 focus-within:border-indigo-500 transition-all">
              <Mail size={18} className="text-neutral-300" />
              <input 
                type="email" 
                required
                placeholder="hello@example.com"
                className="bg-transparent outline-none w-full text-sm font-semibold"
                value={form.email}
                onChange={e => setForm({...form, email: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase tracking-widest text-neutral-400 ml-2">Password</label>
            <div className="flex items-center gap-3 px-4 py-4 bg-neutral-50 rounded-2xl border border-neutral-100 focus-within:border-indigo-500 transition-all">
              <Lock size={18} className="text-neutral-300" />
              <input 
                type="password" 
                required
                placeholder="••••••••"
                className="bg-transparent outline-none w-full text-sm font-semibold"
                value={form.password}
                onChange={e => setForm({...form, password: e.target.value})}
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-black hover:bg-neutral-800 text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all mt-6 shadow-xl active:scale-95"
          >
            {loading ? <Loader2 className="animate-spin" /> : mode === 'login' ? 'Sign In' : 'Create Account'}
            {!loading && <ArrowRight size={20} />}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => onSwitch(mode === 'login' ? 'signup' : 'login')}
            className="text-sm font-bold text-neutral-400 hover:text-indigo-600 transition-colors"
          >
            {mode === 'login' ? "Don't have an account? Sign up" : "Already have an account? Log in"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
