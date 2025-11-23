import React, { useEffect } from 'react';
import { Product } from '../types';
import ReviewSection from './ReviewSection';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [product]);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-stone-900/70 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        <div className="relative transform rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col">
          
          {/* Close button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-white/80 rounded-full p-2 hover:bg-white text-stone-500 hover:text-stone-900 transition-colors shadow-sm"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="flex flex-col md:flex-row flex-shrink-0">
            {/* Image Section */}
            <div className="md:w-1/2 h-64 md:h-auto bg-stone-100 relative min-h-[300px]">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 text-xs rounded-full backdrop-blur-sm">
                材質: {product.material}
              </div>
            </div>

            {/* Content Section */}
            <div className="md:w-1/2 p-6 md:p-10 flex flex-col bg-paper-white">
              <div className="mb-6">
                <span className="text-japan-red font-bold text-sm tracking-wider uppercase">{product.brand}</span>
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-japan-black mt-1">{product.name}</h3>
                <h4 className="text-lg text-stone-500 font-serif italic mt-1">{product.japaneseName}</h4>
              </div>

              <div className="space-y-6 flex-1">
                <div>
                  <h5 className="font-bold text-stone-900 mb-2 flex items-center">
                    <span className="w-1 h-4 bg-indigo-500 mr-2 rounded-full"></span>
                    商品介紹
                  </h5>
                  <p className="text-stone-600 leading-relaxed text-sm md:text-base">
                    {product.description}
                  </p>
                </div>

                <div className="bg-stone-50 p-4 rounded-lg border border-stone-200">
                  <h5 className="font-bold text-stone-800 mb-2 text-sm">使用與保養</h5>
                  <p className="text-stone-600 text-sm leading-relaxed">
                    {product.usageGuide}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-stone-200">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xl font-bold text-indigo-900">
                    {product.priceRange}
                  </div>
                  <div className="flex gap-2 w-full sm:w-auto">
                    {product.buyLinks.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 sm:flex-none text-center px-4 py-2.5 rounded-lg text-sm font-semibold shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                          idx === 0 
                            ? 'bg-japan-red text-white hover:bg-red-700 focus:ring-red-500' 
                            : 'bg-white text-stone-700 border border-stone-300 hover:bg-stone-50 focus:ring-stone-500'
                        }`}
                      >
                        {link.name} 購買
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Reviews Section - Full width at bottom */}
          <div className="bg-white p-6 md:p-10 border-t border-stone-200">
            <ReviewSection productId={product.id} />
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductModal;