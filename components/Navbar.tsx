
import React, { useState, useEffect } from 'react';
import { Page, User } from '../types';

interface NavbarProps {
  onNavigate: (page: Page) => void;
  cartCount: number;
  currentPage: Page;
  user: User | null;
  isAdmin: boolean;
  onLogout: () => void;
  searchTerm: string;
  onSearchChange: (val: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  onNavigate, 
  cartCount, 
  currentPage, 
  user, 
  isAdmin,
  onLogout,
  searchTerm,
  onSearchChange
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('futuregen_theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('futuregen_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('futuregen_theme', 'light');
    }
  }, [isDark]);

  const isAuthenticated = !!user || isAdmin;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-white/10 dark:border-white/10 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <div className="flex items-center shrink-0 cursor-pointer" onClick={() => onNavigate(Page.HOME)}>
            <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center mr-2 neon-border">
              <span className="text-white font-bold text-xl">F</span>
            </div>
            <span className="hidden sm:block font-heading text-xl font-bold tracking-tight dark:text-white text-gray-900">Future<span className="gradient-text">Gen</span></span>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-md relative group">
            <input 
              type="text" 
              placeholder="Search assets..."
              value={searchTerm}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (currentPage !== Page.HOME) onNavigate(Page.HOME);
              }}
              className="block w-full pl-10 pr-3 py-2 border border-transparent rounded-full leading-5 bg-gray-100 dark:bg-gray-900/50 text-gray-900 dark:text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 sm:text-sm transition-all shadow-inner"
            />
            <div className="absolute left-3.5 top-2.5">
              <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Nav Links */}
          <div className="hidden lg:block shrink-0">
            <div className="ml-4 flex items-baseline space-x-6">
              <button onClick={() => onNavigate(Page.HOME)} className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentPage === Page.HOME ? 'text-blue-500 font-bold' : 'text-gray-500 hover:text-gray-300'}`}>Explore</button>
              {user && <button onClick={() => onNavigate(Page.DASHBOARD)} className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${currentPage === Page.DASHBOARD ? 'text-blue-500 font-bold' : 'text-gray-500 hover:text-gray-300'}`}>Library</button>}
              <button onClick={() => onNavigate(Page.ADMIN)} className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isAdmin ? 'text-orange-500 font-bold' : (currentPage === Page.ADMIN ? 'text-blue-400 font-bold' : 'text-gray-500 hover:text-gray-300')}`}>
                {isAdmin ? 'Console' : 'Admin'}
              </button>
            </div>
          </div>

          {/* Action Icons */}
          <div className="flex items-center space-x-4">
            <button onClick={() => onNavigate(Page.CHECKOUT)} className="relative p-2 text-gray-500 hover:text-blue-400 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              {cartCount > 0 && <span className="absolute top-1 right-1 bg-pink-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-black animate-bounce">{cartCount}</span>}
            </button>
            
            {isAuthenticated ? (
              <button 
                onClick={onLogout} 
                className="hidden sm:flex items-center px-5 py-2 rounded-full border border-red-500/30 text-red-500 text-xs font-black uppercase tracking-widest hover:bg-red-500/10 transition-all"
              >
                Logout
              </button>
            ) : (
              <button 
                onClick={() => onNavigate(Page.LOGIN)} 
                className="hidden sm:flex items-center px-6 py-2.5 rounded-full gradient-bg text-white text-xs font-black uppercase tracking-widest shadow-lg shadow-blue-500/20 hover:scale-105 active:scale-95 transition-all"
              >
                Login
              </button>
            )}

            <div className="lg:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-md text-gray-500 hover:text-white transition-colors"
              >
                <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                  {isMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-gray-950 border-b border-white/5 p-6 space-y-4 animate-in slide-in-from-top duration-300">
          <button onClick={() => { onNavigate(Page.HOME); setIsMenuOpen(false); }} className="block w-full text-left text-white font-bold py-2">Explore</button>
          {user && <button onClick={() => { onNavigate(Page.DASHBOARD); setIsMenuOpen(false); }} className="block w-full text-left text-white font-bold py-2">Library</button>}
          <button onClick={() => { onNavigate(Page.ADMIN); setIsMenuOpen(false); }} className="block w-full text-left text-white font-bold py-2">Admin Portal</button>
          
          <div className="pt-4 border-t border-white/5">
            {isAuthenticated ? (
              <button onClick={() => { onLogout(); setIsMenuOpen(false); }} className="block w-full text-left text-red-500 font-black uppercase tracking-[0.2em] text-xs py-2">Logout Instance</button>
            ) : (
              <button onClick={() => { onNavigate(Page.LOGIN); setIsMenuOpen(false); }} className="block w-full text-center gradient-bg text-white font-black uppercase tracking-[0.2em] text-xs py-4 rounded-xl">Authenticate</button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
