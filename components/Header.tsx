import React from 'react';
import { ViewType } from '../types';

interface HeaderProps {
  onNavigate: (view: ViewType) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  return (
    <header className="sticky top-0 z-50 bg-paper-white/90 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer group" 
            onClick={() => onNavigate('home')}
          >
            <div className="w-8 h-8 bg-japan-red rounded-full flex items-center justify-center mr-3 text-white font-serif font-bold group-hover:scale-110 transition-transform">
              K
            </div>
            <div>
              <h1 className="font-serif text-xl font-bold tracking-wide text-japan-black">Kurashi Tools</h1>
              <p className="text-xs text-stone-500 tracking-widest uppercase">Japanese Kitchen Selection</p>
            </div>
          </div>
          <nav className="hidden md:flex space-x-8 items-center">
            <button 
              onClick={() => onNavigate('guide')}
              className="text-stone-600 hover:text-japan-black hover:bg-stone-100 px-3 py-2 rounded-md transition-all text-sm font-medium flex items-center"
            >
              <svg className="w-4 h-4 mr-1.5 text-japan-red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              新手入門
            </button>
            <button 
              onClick={() => onNavigate('brands')}
              className="text-stone-600 hover:text-japan-black transition-colors text-sm font-medium"
            >
              品牌一覽
            </button>
            <button 
              onClick={() => onNavigate('about')}
              className="text-stone-600 hover:text-japan-black transition-colors text-sm font-medium"
            >
              關於我們
            </button>
          </nav>
          
          {/* Mobile Menu Button (simplified) */}
          <div className="md:hidden flex space-x-4">
             <button onClick={() => onNavigate('guide')} className="text-stone-600 font-medium text-sm">
              新手入門
            </button>
            <button onClick={() => onNavigate('brands')} className="text-stone-600 font-medium text-sm">
              品牌
            </button>
            <button onClick={() => onNavigate('about')} className="text-stone-600 font-medium text-sm">
              關於
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;