import React from 'react';

interface AboutUsProps {
  onBack: () => void;
}

const AboutUs: React.FC<AboutUsProps> = ({ onBack }) => {
  return (
    <div className="animate-fade-in min-h-screen bg-paper-white">
      <div className="max-w-3xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        
        <button 
          onClick={onBack}
          className="mb-8 inline-flex items-center text-sm font-medium text-stone-500 hover:text-japan-black transition-colors"
        >
          <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          回到首頁
        </button>

        <article className="prose prose-stone lg:prose-lg mx-auto">
          <div className="flex items-center mb-8">
            <div className="w-12 h-12 bg-japan-red rounded-full flex items-center justify-center mr-4 text-white font-serif font-bold text-2xl">
              K
            </div>
            <h1 className="font-serif font-bold text-4xl text-japan-black m-0">關於 Kurashi Tools</h1>
          </div>

          <p className="lead text-xl text-stone-600 font-serif italic">
            「Kurashi (暮らし)」在日文中意味著「生活」。我們相信，好的工具不只是物品，而是構築理想生活的基石。
          </p>

          <h3 className="font-bold text-stone-800 mt-8">我們的理念</h3>
          <p>
            日本廚房工具以其極致的職人精神、耐用的品質以及貼心細微的設計聞名於世。然而，在茫茫網海中，要找到真正適合自己、且品質優良的「日本製」商品並不容易。
          </p>
          <p>
            Kurashi Tools 成立的初衷，就是希望透過科技的力量，結合專業的選品眼光，為您搭建一座通往日本美好廚房生活的橋樑。我們不只列出商品，更重視「如何使用」與「為何推薦」。
          </p>

          <h3 className="font-bold text-stone-800 mt-8">我們如何運作</h3>
          <ul className="list-disc pl-5 space-y-2 text-stone-600">
            <li>
              <strong>嚴選品牌：</strong> 我們只推薦信譽良好、歷史悠久的日本品牌，如 Global、Hario、柳宗理等。
            </li>
            <li>
              <strong>AI 智慧推薦：</strong> 利用 Google Gemini 的先進語言模型，根據您的具體需求（如「左撇子用的刀」、「適合做壽喜燒的鍋」），提供客製化的建議。
            </li>
            <li>
              <strong>透明資訊：</strong> 我們提供詳細的材質說明、保養方式以及價格區間，助您做出明智的購買決定。
            </li>
          </ul>

          <h3 className="font-bold text-stone-800 mt-8">免責聲明</h3>
          <p className="text-sm text-stone-500">
            Kurashi Tools 是一個資訊分享平台。我們致力於提供準確的產品資訊，但產品價格、庫存狀況以及購買連結可能會隨時間變動，請以各購物平台實際顯示為準。部分連結可能包含聯盟行銷代碼，這不會增加您的購買成本，但能支持我們持續營運網站。
          </p>

          <div className="mt-12 pt-8 border-t border-stone-200 text-center">
            <p className="text-stone-800 font-bold">Kurashi Tools 團隊</p>
            <p className="text-stone-500 text-sm mt-1">致力於您的理想廚房生活</p>
          </div>
        </article>
      </div>
    </div>
  );
};

export default AboutUs;