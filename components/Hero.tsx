import React, { useState } from 'react';
import { SearchState } from '../types';

interface HeroProps {
  onSearch: (query: string) => void;
  searchState: SearchState;
}

const Hero: React.FC<HeroProps> = ({ onSearch, searchState }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSearch(inputValue);
    }
  };

  return (
    <div className="relative bg-stone-100 py-20 lg:py-32 overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10" style={{ 
        backgroundImage: 'radial-gradient(#444 1px, transparent 1px)', 
        backgroundSize: '20px 20px' 
      }}></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-base text-japan-red font-semibold tracking-wide uppercase mb-2">
          Made in Japan
        </h2>
        <p className="mt-1 text-4xl font-serif font-extrabold text-japan-black sm:text-5xl sm:tracking-tight lg:text-6xl mb-6">
          尋找你的<br className="sm:hidden" />一生道具
        </p>
        <p className="max-w-xl mx-auto text-xl text-stone-600 mb-10">
          從職人鍛造的刀具到溫潤的波佐見燒。輸入您的需求，AI 將為您推薦最適合的日式廚房選物。
        </p>

        <div className="max-w-2xl mx-auto relative">
          <form onSubmit={handleSubmit} className="relative flex items-center">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="例如：切生魚片的刀、好收納的保鮮盒、一人份土鍋..."
              className="block w-full rounded-full border-0 py-4 pl-6 pr-14 text-gray-900 shadow-xl ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-lg sm:leading-6 transition-all"
              disabled={searchState.isLoading}
            />
            <button
              type="submit"
              disabled={searchState.isLoading}
              className="absolute right-2 top-2 bottom-2 rounded-full bg-indigo-dye text-white px-6 hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              {searchState.isLoading ? (
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <span className="font-medium">搜尋</span>
              )}
            </button>
          </form>
          
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-sm text-stone-500">
            <span>熱門搜尋：</span>
            {['柳宗理', '雪平鍋', '野田琺瑯', '三德刀', '益子燒'].map(term => (
              <button 
                key={term}
                onClick={() => {
                  setInputValue(term);
                  onSearch(term);
                }}
                className="hover:text-japan-red hover:underline transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;