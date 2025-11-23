import React from 'react';
import { BRAND_PROFILES } from '../constants';

interface BrandListProps {
  onSelectBrand: (brandName: string) => void;
  onBack: () => void;
}

const BrandList: React.FC<BrandListProps> = ({ onSelectBrand, onBack }) => {
  return (
    <div className="animate-fade-in pb-20">
      {/* Hero Section for Brands */}
      <div className="bg-stone-900 text-paper-white py-16 px-4 sm:px-6 lg:px-8 text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">
          精選日本品牌
        </h1>
        <p className="text-stone-400 max-w-2xl mx-auto">
          從擁有百年歷史的傳統老舖，到引領現代生活的設計品牌。<br/>
          認識這些打造美好廚房生活的職人與製造商。
        </p>
        <button 
          onClick={onBack}
          className="mt-8 inline-flex items-center text-sm font-medium text-stone-400 hover:text-white transition-colors"
        >
          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          回到首頁
        </button>
      </div>

      {/* Brand Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BRAND_PROFILES.map((brand) => (
            <div 
              key={brand.id} 
              className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-200 flex flex-col"
            >
              <div className="aspect-video bg-stone-100 overflow-hidden relative">
                 <img 
                  src={brand.imageUrl} 
                  alt={brand.name} 
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80"></div>
                 <div className="absolute bottom-4 left-4 text-white">
                   <h3 className="text-xl font-bold font-serif tracking-wide">{brand.name}</h3>
                   <p className="text-sm font-light opacity-90">{brand.japaneseName}</p>
                 </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-stone-600 text-sm leading-relaxed mb-6 flex-1">
                  {brand.description}
                </p>
                <button 
                  onClick={() => onSelectBrand(brand.name.split(' ')[0])} // Simple split to get main name for search
                  className="w-full py-3 rounded-lg border border-stone-300 text-stone-700 font-medium hover:bg-indigo-dye hover:text-white hover:border-indigo-dye transition-all duration-200 flex items-center justify-center"
                >
                  查看相關商品
                  <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center bg-stone-50 p-8 rounded-2xl">
          <p className="text-stone-600 mb-4">
            這只是冰山一角。還有更多優秀的日本品牌等您發掘。
          </p>
          <button 
            onClick={() => {
              onSelectBrand("日本製造"); // Search for generic Japanese made items
            }}
            className="text-japan-red font-bold hover:underline"
          >
            搜尋更多日本製好物 &rarr;
          </button>
        </div>
      </div>
    </div>
  );
};

export default BrandList;