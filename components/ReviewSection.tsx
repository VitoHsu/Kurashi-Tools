import React, { useState, useEffect } from 'react';
import { Review } from '../types';
import { MOCK_REVIEWS } from '../constants';
import StarRating from './StarRating';

interface ReviewSectionProps {
  productId: string;
}

const ReviewSection: React.FC<ReviewSectionProps> = ({ productId }) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [filterRating, setFilterRating] = useState<number>(0); // 0 = All
  const [sortBy, setSortBy] = useState<'newest' | 'high' | 'low'>('newest');
  
  // Form State
  const [showForm, setShowForm] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newName, setNewName] = useState('');
  const [newComment, setNewComment] = useState('');

  // Load reviews from localStorage + mocks
  useEffect(() => {
    const loadReviews = () => {
      // Get local storage reviews
      const storedReviewsStr = localStorage.getItem('kurashi_reviews');
      const storedReviews: Review[] = storedReviewsStr ? JSON.parse(storedReviewsStr) : [];
      
      // Combine with mocks
      const allReviews = [...MOCK_REVIEWS, ...storedReviews];
      
      // Filter for current product
      setReviews(allReviews.filter(r => r.productId === productId));
    };

    loadReviews();
  }, [productId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newComment.trim()) return;

    const newReview: Review = {
      id: `local-${Date.now()}`,
      productId,
      userName: newName,
      rating: newRating,
      comment: newComment,
      date: new Date().toISOString()
    };

    // Update Local Storage
    const storedReviewsStr = localStorage.getItem('kurashi_reviews');
    const storedReviews: Review[] = storedReviewsStr ? JSON.parse(storedReviewsStr) : [];
    const updatedStoredReviews = [...storedReviews, newReview];
    localStorage.setItem('kurashi_reviews', JSON.stringify(updatedStoredReviews));

    // Update State
    setReviews(prev => [newReview, ...prev]);
    
    // Reset Form
    setNewName('');
    setNewComment('');
    setNewRating(5);
    setShowForm(false);
  };

  // Processing for display
  const displayedReviews = reviews
    .filter(r => filterRating === 0 || r.rating === filterRating)
    .sort((a, b) => {
      if (sortBy === 'newest') return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === 'high') return b.rating - a.rating;
      if (sortBy === 'low') return a.rating - b.rating;
      return 0;
    });

  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1)
    : "0.0";

  // Calculate counts for each rating
  const ratingCounts = {
    5: reviews.filter(r => r.rating === 5).length,
    4: reviews.filter(r => r.rating === 4).length,
    3: reviews.filter(r => r.rating === 3).length,
    2: reviews.filter(r => r.rating === 2).length,
    1: reviews.filter(r => r.rating === 1).length,
  };

  const FilterChip = ({ rating, count, label }: { rating: number, count: number, label: string }) => {
    const isActive = filterRating === rating;
    return (
      <button
        onClick={() => setFilterRating(rating)}
        className={`
          px-3 py-1.5 rounded-full text-sm font-medium transition-all border
          ${isActive 
            ? 'bg-indigo-dye text-white border-indigo-dye shadow-md' 
            : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-50 hover:border-stone-300'}
        `}
      >
        {label} <span className={`ml-1 text-xs ${isActive ? 'text-indigo-200' : 'text-stone-400'}`}>({count})</span>
      </button>
    );
  };

  return (
    <div className="mt-8 pt-8 border-t border-stone-200">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-serif font-bold text-japan-black flex items-center">
            使用者評價
            <span className="ml-3 text-sm font-sans font-normal text-stone-500 bg-stone-100 px-2 py-1 rounded-full">
              {reviews.length} 則評論
            </span>
          </h3>
          <div className="flex items-center mt-1">
            <span className="text-2xl font-bold text-yellow-500 mr-2">{averageRating}</span>
            <StarRating rating={Number(averageRating)} readonly size="sm" />
          </div>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-indigo-dye text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
        >
          {showForm ? '取消撰寫' : '撰寫評論'}
        </button>
      </div>

      {/* Review Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-stone-50 p-6 rounded-xl mb-8 animate-fade-in border border-stone-200">
          <h4 className="font-bold text-stone-800 mb-4">分享您的使用心得</h4>
          <div className="mb-4">
            <label className="block text-sm font-medium text-stone-700 mb-1">評分</label>
            <StarRating rating={newRating} onRatingChange={setNewRating} size="lg" />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-stone-700 mb-1">您的暱稱</label>
            <input 
              type="text" 
              required
              value={newName}
              onChange={e => setNewName(e.target.value)}
              className="w-full rounded-md border-stone-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
              placeholder="怎麼稱呼您？"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-stone-700 mb-1">使用心得與推薦理由</label>
            <textarea 
              required
              value={newComment}
              onChange={e => setNewComment(e.target.value)}
              rows={3}
              className="w-full rounded-md border-stone-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
              placeholder="這個產品哪裡好用？材質如何？"
            />
          </div>
          <button type="submit" className="w-full bg-japan-red text-white py-2 rounded-md font-medium hover:bg-red-700 transition-colors">
            送出評論
          </button>
        </form>
      )}

      {/* Filters UI */}
      {reviews.length > 0 && (
        <div className="flex flex-col gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-stone-500 mr-2">篩選評價:</span>
            <FilterChip rating={0} count={reviews.length} label="全部" />
            <FilterChip rating={5} count={ratingCounts[5]} label="5 星" />
            <FilterChip rating={4} count={ratingCounts[4]} label="4 星" />
            <FilterChip rating={3} count={ratingCounts[3]} label="3 星" />
            <FilterChip rating={2} count={ratingCounts[2]} label="2 星" />
            <FilterChip rating={1} count={ratingCounts[1]} label="1 星" />
          </div>
          
          <div className="flex items-center space-x-2 self-end sm:self-auto">
            <span className="text-sm text-stone-500">排序：</span>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-sm rounded-md border-stone-300 py-1 pl-2 pr-8 text-stone-700 bg-white border focus:ring-indigo-500 focus:border-indigo-500 cursor-pointer"
            >
              <option value="newest">最新發布</option>
              <option value="high">評分最高</option>
              <option value="low">評分最低</option>
            </select>
          </div>
        </div>
      )}

      {/* Review List */}
      <div className="space-y-4">
        {displayedReviews.length > 0 ? (
          displayedReviews.map((review) => (
            <div key={review.id} className="bg-white p-4 rounded-lg border border-stone-100 shadow-sm transition-all hover:border-stone-300">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-stone-200 flex items-center justify-center text-stone-500 font-bold text-xs mr-3">
                    {review.userName.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-stone-800 text-sm">{review.userName}</div>
                    <div className="flex items-center">
                      <StarRating rating={review.rating} readonly size="sm" />
                    </div>
                  </div>
                </div>
                <span className="text-xs text-stone-400">
                  {new Date(review.date).toLocaleDateString()}
                </span>
              </div>
              <p className="text-stone-600 text-sm leading-relaxed pl-11">
                {review.comment}
              </p>
            </div>
          ))
        ) : (
          <div className="text-center py-12 bg-stone-50 rounded-lg border border-dashed border-stone-200">
             <p className="text-stone-500 text-sm">
               {reviews.length === 0 ? '目前還沒有評價，成為第一個評論的人吧！' : '沒有符合此星等的評價。'}
             </p>
             {filterRating !== 0 && (
               <button 
                onClick={() => setFilterRating(0)}
                className="mt-2 text-indigo-600 text-sm hover:underline"
               >
                 顯示所有評價
               </button>
             )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewSection;