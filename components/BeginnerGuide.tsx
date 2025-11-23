import React from 'react';
import { BEGINNER_ESSENTIALS } from '../constants';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface BeginnerGuideProps {
  onProductClick: (product: Product) => void;
  onBack: () => void;
}

const BeginnerGuide: React.FC<BeginnerGuideProps> = ({ onProductClick, onBack }) => {
  return (
    <div className="animate-fade-in">
      {/* Guide Hero */}
      <div className="bg-indigo-dye text-paper-white py-16 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/japanese-asanoha.png')]"></div>
        <div className="relative max-w-3xl mx-auto">
          <span className="inline-block py-1 px-3 rounded bg-japan-red/20 text-japan-red text-xs font-bold tracking-widest mb-4 border border-japan-red/30">
            BEGINNER'S GUIDE
          </span>
          <h1 className="text-3xl md:text-5xl font-serif font-bold mb-6">
            日式廚房新手入門指南
          </h1>
          <p className="text-lg text-stone-300 leading-relaxed">
            不知道從何下手？我們為您精選了開啟日式料理生活的「四大神器」。
            <br />
            實用、耐用且設計精良，這些是值得投資的一生道具。
          </p>
          <button 
            onClick={onBack}
            className="mt-8 inline-flex items-center text-sm font-medium text-stone-300 hover:text-white transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            回到首頁
          </button>
        </div>
      </div>

      {/* Intro Text */}
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-serif font-bold text-japan-black mb-8 relative inline-block">
          為什麼選擇這些工具？
          <span className="absolute -bottom-2 left-0 w-full h-1 bg-japan-red/20 rounded-full"></span>
        </h2>
        <div className="grid md:grid-cols-3 gap-8 text-left">
          <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm">
            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4 font-bold text-lg">1</div>
            <h3 className="font-bold text-lg mb-2">多用途性</h3>
            <p className="text-stone-600 text-sm">初學者不需要買齊所有專用工具。我們挑選的是能「一物多用」的品項，例如既能備料又能烹調的琺瑯盒，或是一把萬用的三德刀。</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm">
            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4 font-bold text-lg">2</div>
            <h3 className="font-bold text-lg mb-2">易於保養</h3>
            <p className="text-stone-600 text-sm">傳統日式工具（如高碳鋼刀、木製品）往往需要悉心照料。入門清單中，我們優先選擇不鏽鋼、特殊處理鐵鍋等容錯率高的材質。</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-stone-100 shadow-sm">
            <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4 font-bold text-lg">3</div>
            <h3 className="font-bold text-lg mb-2">美感體驗</h3>
            <p className="text-stone-600 text-sm">好用的工具也要好看。日本設計的細節之美，能讓您在下廚的過程中感到愉悅，進而更願意走進廚房。</p>
          </div>
        </div>
      </div>

      {/* Product List */}
      <div className="bg-stone-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-serif font-bold text-japan-black mb-10 pl-4 border-l-4 border-japan-red">
            推薦必備清單
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {BEGINNER_ESSENTIALS.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onClick={onProductClick} 
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeginnerGuide;