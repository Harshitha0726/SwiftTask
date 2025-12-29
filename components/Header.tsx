
import React from 'react';

interface HeaderProps {
  onHome: () => void;
}

const Header: React.FC<HeaderProps> = ({ onHome }) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div 
          onClick={onHome}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold shadow-indigo-200 shadow-lg group-hover:scale-110 transition-transform">
            S
          </div>
          <span className="text-xl font-bold text-slate-900 tracking-tight">SwiftTask <span className="text-indigo-600">Pro</span></span>
        </div>
        
        <nav className="flex items-center gap-4">
          <button 
            onClick={onHome}
            className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
          >
            Dashboard
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
