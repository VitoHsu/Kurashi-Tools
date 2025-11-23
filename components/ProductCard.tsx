import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div 
      className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 cursor-pointer flex flex-col h-full"
      onClick={() => onClick(product)}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute top-2 left-2 bg-white/90 backdrop-blur text-xs font-semibold px-2 py-1 rounded text-stone-600 border border-stone-200">
          {product.category}
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <div className="text-xs text-japan-red font-medium tracking-wide mb-1 uppercase">
          {product.brand}
        </div>
        <h3 className="text-lg font-serif font-bold text-japan-black mb-1 line-clamp-1">
          {product.name}
        </h3>
        <p className="text-xs text-stone-400 font-serif italic mb-3">
          {product.japaneseName}
        </p>
        <p className="text-stone-600 text-sm line-clamp-3 mb-4 flex-1">
          {product.description}
        </p>
        
        <div className="mt-auto pt-4 border-t border-stone-100 flex justify-between items-center">
          <span className="text-sm font-semibold text-indigo-900 bg-indigo-50 px-2 py-1 rounded">
            {product.priceRange}
          </span>
          <span className="text-sm text-stone-500 group-hover:text-indigo-600 transition-colors flex items-center">
            查看詳情 
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;