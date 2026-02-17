
import React, { useState } from 'react';

interface LoginProps {
  onLogin: (email: string, password?: string, isAdmin?: boolean) => void;
  onNavigateRegister: () => void;
  isBanned: boolean;
}

const Login: React.FC<LoginProps> = ({ onLogin, onNavigateRegister, isBanned }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAdminMode, setIsAdminMode] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isBanned) return;
    onLogin(email, password, isAdminMode);
  };

  if (isBanned) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md glass-card border-red-500/50 rounded-3xl p-10 text-center space-y-6 bg-red-950/20 backdrop-blur-xl">
          <div className="w-20 h-20 bg-red-600/20 rounded-full flex items-center justify-center mx-auto border border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.4)]">
            <svg className="w-10 h-10 text-red-500 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h1 className="text-3xl font-heading font-black text-red-500 tracking-tighter uppercase italic">Terminal Locked</h1>
          <p className="text-red-200/60 text-sm leading-relaxed">
            Security breach detected. System access from this node has been indefinitely suspended due to repeated failed authentication attempts.
          </p>
          <div className="pt-4 border-t border-red-500/20">
            <p className="text-[10px] font-mono text-red-500 uppercase tracking-widest">Error Code: ERR_BRUTE_FORCE_PROTECTION</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 relative">
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[100px] -z-10 transition-colors duration-700 ${isAdminMode ? 'bg-orange-600/10' : 'bg-blue-600/10'}`}></div>
      
      <div className={`w-full max-w-md glass-card rounded-3xl p-8 sm:p-10 shadow-2xl transition-all duration-500 ${isAdminMode ? 'border-orange-500/30 bg-orange-950/5' : 'border-white/5'}`}>
        <div className="text-center mb-10">
          <button 
            onClick={() => setIsAdminMode(!isAdminMode)}
            className={`mb-6 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all ${isAdminMode ? 'bg-orange-500 text-white border-orange-400' : 'bg-transparent text-gray-500 border-gray-800 hover:border-blue-500/50'}`}
          >
            {isAdminMode ? 'Admin Portal Active' : 'Switch to Admin Portal'}
          </button>
          
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg transition-all ${isAdminMode ? 'bg-orange-600 shadow-orange-500/20' : 'gradient-bg shadow-blue-500/20'}`}>
            <span className="text-white font-bold text-2xl">F</span>
          </div>
          <h1 className="text-3xl font-heading font-extrabold text-white mb-2">
            {isAdminMode ? 'Central Access' : 'Welcome Back'}
          </h1>
          <p className="text-gray-400">
            {isAdminMode ? 'Identify yourself for console privileges' : 'Sign in to access your digital future'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 px-1">Identity (Email)</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className={`w-full bg-gray-900/50 border rounded-2xl px-5 py-4 text-white focus:outline-none focus:ring-2 transition-all ${isAdminMode ? 'border-orange-500/20 focus:ring-orange-500 focus:border-orange-500' : 'border-white/10 focus:ring-blue-500'}`}
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2 px-1">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Passcode</label>
              {!isAdminMode && <button type="button" className="text-[10px] font-bold text-blue-400 hover:text-blue-300 transition-colors uppercase tracking-widest">Reset?</button>}
            </div>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className={`w-full bg-gray-900/50 border rounded-2xl px-5 py-4 text-white focus:outline-none focus:ring-2 transition-all ${isAdminMode ? 'border-orange-500/20 focus:ring-orange-500 focus:border-orange-500' : 'border-white/10 focus:ring-blue-500'}`}
            />
          </div>

          <button 
            type="submit"
            className={`w-full py-4 rounded-2xl text-white font-bold text-lg shadow-xl transition-all hover:scale-[1.02] active:scale-95 ${isAdminMode ? 'bg-orange-600 shadow-orange-600/20' : 'gradient-bg shadow-blue-500/20'}`}
          >
            {isAdminMode ? 'Authorize Access' : 'Sign In'}
          </button>
        </form>

        {!isAdminMode && (
          <div className="mt-8 text-center">
            <p className="text-gray-500 text-sm">
              Don't have an account? 
              <button onClick={onNavigateRegister} className="ml-2 font-bold text-blue-400 hover:text-blue-300">Create one</button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
