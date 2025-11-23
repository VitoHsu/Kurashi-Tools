import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import BeginnerGuide from './components/BeginnerGuide';
import BrandList from './components/BrandList';
import AboutUs from './components/AboutUs';
import { generateRecommendations } from './services/geminiService';
import { INITIAL_PRODUCTS } from './constants';
import { Product, SearchState, Category, ViewType } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState<Category | string>(Category.ALL);
  const [searchState, setSearchState] = useState<SearchState>({
    isLoading: false,
    error: null,
    query: '',
  });
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Filter products when category changes
  useEffect(() => {
    if (selectedCategory === Category.ALL) {
      setDisplayedProducts(products);
    } else {
      setDisplayedProducts(products.filter(p => p.category === selectedCategory));
    }
  }, [selectedCategory, products]);

  // Handle Search
  const handleSearch = async (query: string) => {
    setSearchState({ isLoading: true, error: null, query });
    setSelectedCategory(Category.ALL); // Reset category on new search
    
    // If not on home, go home to show results
    if (currentView !== 'home') {
      setCurrentView('home');
    }

    try {
      // In a real app we might filter existing products first, or call API
      // Here we always call API for demonstration if query is provided
      // But if query matches a brand name in our static list, maybe we can filter locally?
      // For now, let's stick to the AI generation as the core feature.
      
      const results = await generateRecommendations(query);
      setProducts(results);
      setDisplayedProducts(results);
      
      // Scroll to results
      setTimeout(() => {
        const resultsElement = document.getElementById('results-section');
        if (resultsElement) {
          resultsElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      
    } catch (err) {
      setSearchState(prev => ({ ...prev, error: 'AI 服務目前繁忙，請稍後再試。' }));
    } finally {
      setSearchState(prev => ({ ...prev, isLoading: false }));
    }
  };

  const handleNavigate = (view: ViewType) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderMainContent = () => {
    switch (currentView) {
      case 'guide':
        return (
          <BeginnerGuide 
            onProductClick={setSelectedProduct} 
            onBack={() => handleNavigate('home')} 
          />
        );
      case 'brands':
        return (
          <BrandList 
            onSelectBrand={(brandName) => handleSearch(brandName)}
            onBack={() => handleNavigate('home')}
          />
        );
      case 'about':
        return (
          <AboutUs onBack={() => handleNavigate('home')} />
        );
      case 'home':
      default:
        return (
          <>
            <Hero onSearch={handleSearch} searchState={searchState} />

            <div id="results-section" className="bg-paper-white min-h-[500px]">
              <CategoryFilter 
                selectedCategory={selectedCategory} 
                onSelectCategory={setSelectedCategory} 
              />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                
                {/* Context Header */}
                <div className="mb-8 flex items-end justify-between">
                  <div>
                     {searchState.query && !searchState.isLoading && (
                      <p className="text-sm text-stone-500 mb-1">關於 "{searchState.query}" 的搜尋結果</p>
                    )}
                    <h2 className="text-2xl font-serif font-bold text-japan-black">
                      {selectedCategory === Category.ALL ? '精選商品' : selectedCategory}
                    </h2>
                  </div>
                  <span className="text-sm text-stone-500">
                    共 {displayedProducts.length} 項
                  </span>
                </div>

                {/* Error Message */}
                {searchState.error && (
                  <div className="bg-red-50 border-l-4 border-japan-red p-4 mb-8">
                    <div className="flex">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <p className="text-sm text-red-700">{searchState.error}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Loading Skeleton */}
                {searchState.isLoading ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <div key={i} className="animate-pulse">
                        <div className="bg-stone-200 aspect-[4/3] rounded-t-xl"></div>
                        <div className="p-5 bg-white border border-t-0 border-stone-100 rounded-b-xl space-y-3">
                          <div className="h-4 bg-stone-200 rounded w-1/4"></div>
                          <div className="h-6 bg-stone-200 rounded w-3/4"></div>
                          <div className="h-4 bg-stone-200 rounded w-1/2"></div>
                          <div className="h-20 bg-stone-200 rounded"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  /* Product Grid */
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {displayedProducts.map((product) => (
                      <ProductCard 
                        key={product.id} 
                        product={product} 
                        onClick={setSelectedProduct} 
                      />
                    ))}
                  </div>
                )}

                {!searchState.isLoading && displayedProducts.length === 0 && (
                  <div className="text-center py-20">
                    <p className="text-stone-500 text-lg">沒有找到相關商品，請嘗試其他關鍵字。</p>
                  </div>
                )}
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header onNavigate={handleNavigate} />
      
      <main className="flex-grow">
        {renderMainContent()}
      </main>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div>
            <h3 className="text-white text-lg font-serif font-bold mb-4">Kurashi Tools</h3>
            <p>專注於介紹日本製造的優質廚房工具，讓您的料理生活更美好。</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">類別</h4>
            <ul className="space-y-2">
              <li><button onClick={() => handleSearch('日本專業刀具')} className="hover:text-white transition-colors">專業刀具</button></li>
              <li><button onClick={() => handleSearch('日本製鍋具')} className="hover:text-white transition-colors">職人鍋具</button></li>
              <li><button onClick={() => handleSearch('波佐見燒')} className="hover:text-white transition-colors">波佐見燒</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">AI 聲明</h4>
            <p className="text-xs leading-relaxed">
              本網站使用 Google Gemini API 提供個人化推薦。產品資訊僅供參考，實際價格與庫存請以販售網站為主。
            </p>
          </div>
        </div>
      </footer>

      <ProductModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </div>
  );
}

export default App;