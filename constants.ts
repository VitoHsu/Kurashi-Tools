import { Category, Product, Review, BrandProfile } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: '三德刀 (Santoku)',
    japaneseName: '三徳包丁',
    brand: 'Global (具良治) / Shun (旬)',
    category: Category.KNIVES,
    description: '萬能的日本家庭主廚刀，結合了西式牛刀與日式菜切的優點。「三德」意指能處理肉、魚、蔬菜三種食材。',
    usageGuide: '適合切片、切丁和剁碎。避免用於剁骨頭或冷凍食品。使用後需立即擦乾以防銹（若為高碳鋼）。',
    material: 'VG-10 不鏽鋼 / 大馬士革鋼',
    priceRange: '¥8,000 - ¥20,000',
    imageUrl: 'https://picsum.photos/id/433/600/400',
    buyLinks: [
      { name: 'Amazon JP', url: 'https://www.amazon.co.jp/s?k=三徳包丁' },
      { name: 'Rakuten', url: 'https://search.rakuten.co.jp/search/mall/三徳包丁/' }
    ]
  },
  {
    id: 'p2',
    name: '波佐見燒 飯碗',
    japaneseName: '波佐見焼 茶碗',
    brand: '白山陶器 (Hakusan Porcelain)',
    category: Category.CERAMICS,
    description: '長崎縣波佐見町生產的陶瓷器，特色是現代簡約且耐用，非常適合日常餐桌使用。',
    usageGuide: '大部分可放入微波爐與洗碗機，但若有金銀彩繪則不可。',
    material: '瓷器',
    priceRange: '¥1,500 - ¥3,500',
    imageUrl: 'https://picsum.photos/id/366/600/400',
    buyLinks: [
      { name: 'Natural69', url: 'https://www.natural69.co.jp/' }
    ]
  },
  {
    id: 'p3',
    name: '琺瑯保存容器',
    japaneseName: '琺瑯保存容器',
    brand: 'Noda Horo (野田琺瑯)',
    category: Category.STORAGE,
    description: '表面玻璃材質不吸附異味，抗酸鹼，非常適合保存醃漬物或常備菜。可直接直火加熱（需取下蓋子）。',
    usageGuide: '不可使用微波爐。避免大力撞擊以免琺瑯層剝落生鏽。',
    material: '琺瑯用鋼板',
    priceRange: '¥1,800 - ¥4,000',
    imageUrl: 'https://picsum.photos/id/225/600/400',
    buyLinks: [
      { name: 'Amazon JP', url: 'https://www.amazon.co.jp/s?k=野田琺瑯' }
    ]
  },
  {
    id: 'p4',
    name: '銅製玉子燒鍋',
    japaneseName: '銅製 玉子焼き器',
    brand: '中村銅器製作所',
    category: Category.COOKWARE,
    description: '銅導熱極快且均勻，能做出蓬鬆軟嫩的日式玉子燒。職人手工鍛造，越用越有韻味。',
    usageGuide: '初次使用需開鍋（油養）。不可使用洗碗機，清洗後需小火烤乾並塗油保養。',
    material: '銅 / 內層鍍錫',
    priceRange: '¥5,000 - ¥12,000',
    imageUrl: 'https://picsum.photos/id/412/600/400',
    buyLinks: [
      { name: 'Rakuten', url: 'https://search.rakuten.co.jp/search/mall/中村銅器+玉子焼き/' }
    ]
  },
  {
    id: 'p5',
    name: 'V60 濾杯',
    japaneseName: 'V60 ドリッパー',
    brand: 'Hario',
    category: Category.COFFEE_TEA,
    description: '世界知名的圓錐形濾杯，螺旋導流肋條設計，能萃取出咖啡的豐富層次。有田燒陶瓷版本保溫性佳。',
    usageGuide: '搭配專用圓錐形濾紙。注水速度可控制濃淡，流速快口感清爽，流速慢口感厚實。',
    material: '有田燒陶瓷',
    priceRange: '¥2,000 - ¥3,500',
    imageUrl: 'https://picsum.photos/id/1060/600/400',
    buyLinks: [
      { name: 'Hario Official', url: 'https://www.hario.com/' }
    ]
  },
  {
    id: 'p6',
    name: '磁吸式廚房收納架',
    japaneseName: 'マグネット キッチン収納',
    brand: 'Yamazaki (山崎實業) Tower系列',
    category: Category.STORAGE,
    description: '利用冰箱或金屬壁面進行收納的極簡神器。從紙巾架到調味料架，不僅省空間，視覺上也整齊劃一。',
    usageGuide: '安裝於平整的金屬表面。請注意各款式的耐重限制。',
    material: '粉體烤漆鋼材',
    priceRange: '¥1,000 - ¥5,000',
    imageUrl: 'https://picsum.photos/id/20/600/400',
    buyLinks: [
      { name: 'Amazon JP', url: 'https://www.amazon.co.jp/s?k=Yamazaki+Tower' }
    ]
  },
  {
    id: 'p7',
    name: '不鏽鋼雪平鍋',
    japaneseName: 'ステンレス雪平鍋',
    brand: 'Yoshikawa (吉川鄉技)',
    category: Category.COOKWARE,
    description: '日本家庭普及率最高的鍋具。兩側注水口設計，槌目紋路不僅美觀更能增加受熱面積與防止溢鍋，是煮湯、燙青菜的首選。',
    usageGuide: '適用於所有熱源（含IH）。不鏽鋼材質耐用好清洗。',
    material: '不鏽鋼',
    priceRange: '¥2,500 - ¥4,500',
    imageUrl: 'https://picsum.photos/id/292/600/400',
    buyLinks: [
      { name: 'Amazon JP', url: 'https://www.amazon.co.jp/s?k=吉川+雪平鍋' }
    ]
  },
  {
    id: 'p8',
    name: '萬能蔬果切片器',
    japaneseName: 'ベンリナー (Benriner)',
    brand: 'Benriner',
    category: Category.COOKWARE,
    description: '專業廚師的秘密武器。能快速切出厚薄一致的蔬果片，附有三種替換刀片可切出不同粗細的絲。',
    usageGuide: '刀刃極為鋒利，建議搭配護手器使用。使用後需小心清洗並晾乾。',
    material: 'ABS樹脂 / 不鏽鋼刃',
    priceRange: '¥2,000 - ¥4,000',
    imageUrl: 'https://picsum.photos/id/555/600/400',
    buyLinks: [
      { name: 'Amazon JP', url: 'https://www.amazon.co.jp/s?k=ベンリナー' }
    ]
  },
  {
    id: 'p9',
    name: '職人手打銅製磨泥板',
    japaneseName: '純銅製 おろし金',
    brand: 'Oya (大矢製作所)',
    category: Category.COOKWARE,
    description: '職人手工一槌一槌敲出的銳利齒目，排列不規則卻精準，能保留食材纖維與水份，磨出的蘿蔔泥口感綿密如雪。',
    usageGuide: '使用後用水沖洗即可，避免鋼刷刷洗。銅表面氧化變色為正常現象。',
    material: '純銅 / 鍍錫',
    priceRange: '¥5,000 - ¥15,000',
    imageUrl: 'https://picsum.photos/id/400/600/400',
    buyLinks: [
      { name: 'Rakuten', url: 'https://search.rakuten.co.jp/search/mall/大矢製作所+おろし金/' }
    ]
  },
  {
    id: 'p10',
    name: '秋田杉曲哇帕便當盒',
    japaneseName: '曲げわっぱ (Magewappa)',
    brand: 'Odate Kougeisha (大館工藝社)',
    category: Category.STORAGE,
    description: '傳承數百年的傳統工藝。使用秋田天然杉木製作，具有優異的吸濕與殺菌效果，讓冷掉的米飯依然香Q可口，帶有淡淡木香。',
    usageGuide: '使用後以溫水海綿清洗並充分晾乾。不可長時間浸泡水中或使用微波爐（除非標示可用）。',
    material: '秋田杉 / 聚氨酯塗層',
    priceRange: '¥8,000 - ¥15,000',
    imageUrl: 'https://picsum.photos/id/447/600/400',
    buyLinks: [
      { name: 'Amazon JP', url: 'https://www.amazon.co.jp/s?k=大館工芸社' }
    ]
  },
  {
    id: 'p11',
    name: '不鏽鋼無孔調理夾',
    japaneseName: 'ステンレストング',
    brand: 'Sori Yanagi (柳宗理)',
    category: Category.COOKWARE,
    description: '一體成型的流線設計，彈性極佳，好夾取且不藏污納垢。獲得 Good Design Long Life Design 大賞的廚房必備好物。',
    usageGuide: '可放入洗碗機清洗。',
    material: '18-8 不鏽鋼',
    priceRange: '¥1,500 - ¥2,500',
    imageUrl: 'https://picsum.photos/id/30/600/400',
    buyLinks: [
      { name: 'Amazon JP', url: 'https://www.amazon.co.jp/s?k=柳宗理+トング' }
    ]
  },
  {
    id: 'p12',
    name: '伊賀燒 炊飯土鍋 (Kamado-san)',
    japaneseName: 'かまどさん',
    brand: 'Nagatani-en (長谷園)',
    category: Category.COOKWARE,
    description: '有「不用顧火」美譽的炊飯神器。特製的雙層鍋蓋設計能調節壓力，輕鬆在家煮出如古法灶燒般的香甜米飯與鍋巴。',
    usageGuide: '初次使用需煮粥養鍋。避免急冷急熱，底部潮濕時請勿加熱。',
    material: '伊賀粗土',
    priceRange: '¥10,000 - ¥25,000',
    imageUrl: 'https://picsum.photos/id/113/600/400',
    buyLinks: [
      { name: 'Amazon JP', url: 'https://www.amazon.co.jp/s?k=長谷園+かまどさん' }
    ]
  },
  {
    id: 'p13',
    name: '計量味噌攪拌棒',
    japaneseName: 'みそマドラー',
    brand: 'Aux (オークス) leye',
    category: Category.COOKWARE,
    description: '每次都能精準取用相同份量（大圓約2大匙，小圓約1大匙）的味噌，並直接放入湯鍋中攪散，是味噌湯愛好者的神器。',
    usageGuide: '可放入洗碗機。除了味噌，也適合攪拌沙拉醬或打蛋。',
    material: '18-8 不鏽鋼',
    priceRange: '¥1,200 - ¥1,800',
    imageUrl: 'https://picsum.photos/id/211/600/400',
    buyLinks: [
      { name: 'Amazon JP', url: 'https://www.amazon.co.jp/s?k=オークス+みそマドラー' }
    ]
  },
  {
    id: 'p14',
    name: '專業不鏽鋼削皮刀',
    japaneseName: 'プログレード ピーラー',
    brand: 'Shimomura (下村工業)',
    category: Category.COOKWARE,
    description: '鋒利無比的刀刃，輕輕滑過即可削下薄透果皮，減輕手腕負擔。特殊設計的弧度能緊貼蔬果表面。',
    usageGuide: '使用後請小心清洗刀刃部分並擦乾。',
    material: '不鏽鋼',
    priceRange: '¥800 - ¥1,500',
    imageUrl: 'https://picsum.photos/id/42/600/400',
    buyLinks: [
      { name: 'Amazon JP', url: 'https://www.amazon.co.jp/s?k=下村工業+ピーラー' }
    ]
  },
  {
    id: 'p15',
    name: '美濃燒 陶瓷茶壺',
    japaneseName: 'アーティザン クラックル ティーポット',
    brand: 'Zero Japan',
    category: Category.COFFEE_TEA,
    description: '結合傳統美濃燒工藝與現代設計，附有可拆卸的不鏽鋼濾網與壺蓋，色彩豐富多樣，倒水時壺嘴不垂流。',
    usageGuide: '陶瓷壺身小心易碎。金屬部分清洗後擦乾。',
    material: '美濃燒瓷器 / 不鏽鋼',
    priceRange: '¥3,000 - ¥5,000',
    imageUrl: 'https://picsum.photos/id/152/600/400',
    buyLinks: [
      { name: 'Zero Japan', url: 'http://www.zerojapan.info/' }
    ]
  }
];

export const CATEGORIES = [
  Category.ALL,
  Category.KNIVES,
  Category.CERAMICS,
  Category.COOKWARE,
  Category.STORAGE,
  Category.COFFEE_TEA,
];

export const BEGINNER_ESSENTIALS: Product[] = [
  {
    id: 'b1',
    name: '不鏽鋼三德刀',
    japaneseName: 'オールステンレス三徳包丁',
    brand: 'Global (具良治) G-46',
    category: Category.KNIVES,
    description: '推薦理由：刀身與握柄一體成型，不藏污納垢，非常衛生且好清洗。重心配置完美，即使是新手也能輕鬆掌控，長時間使用不手酸。',
    usageGuide: '使用中性洗劑清洗，擦乾即可。定期使用磨刀棒或磨刀石保養可維持鋒利度。',
    material: 'CROMOVA 18 不鏽鋼',
    priceRange: '¥9,000',
    imageUrl: 'https://picsum.photos/id/433/600/400',
    buyLinks: [{ name: 'Amazon JP', url: 'https://www.amazon.co.jp/dp/B0000A33K6' }]
  },
  {
    id: 'b2',
    name: '耐熱玻璃量杯',
    japaneseName: 'メジャーカップ',
    brand: 'Hario',
    category: Category.COOKWARE,
    description: '推薦理由：料理新手的必備工具。Hario 的刻度清晰紅線設計，從上方看也能清楚讀數。耐熱玻璃材質，可直接進微波爐加熱醬汁或牛奶。',
    usageGuide: '適用於微波爐與洗碗機。耐熱溫差 120℃。',
    material: '耐熱玻璃',
    priceRange: '¥1,000',
    imageUrl: 'https://picsum.photos/id/312/600/400',
    buyLinks: [{ name: 'Hario', url: 'https://www.hario.com/product/kitchen/measure/' }]
  },
  {
    id: 'b3',
    name: '白色琺瑯保存盒 (淺型)',
    japaneseName: 'レクタングル浅型',
    brand: 'Noda Horo (野田琺瑯)',
    category: Category.STORAGE,
    description: '推薦理由：備料、保存、烹調三合一。切好的蔬菜可放入冷藏，需要時直接取出加熱（需去蓋）。白色外觀乾淨俐落，讓冰箱內部瞬間整潔。',
    usageGuide: '琺瑯表面為玻璃質，請勿撞擊。不可微波。',
    material: '琺瑯',
    priceRange: '¥1,500',
    imageUrl: 'https://picsum.photos/id/225/600/400',
    buyLinks: [{ name: 'Amazon JP', url: 'https://www.amazon.co.jp/s?k=野田琺瑯+レクタングル' }]
  },
  {
    id: 'b4',
    name: '鐵製平底鍋 (26cm)',
    japaneseName: '極JAPAN フライパン',
    brand: 'River Light (リバーライト)',
    category: Category.COOKWARE,
    description: '推薦理由：經過特殊窒化處理，不易生鏽且免去繁瑣養鍋程序的鐵鍋。大火快炒能帶出蔬菜的清脆口感，是進階日式料理的入門首選。',
    usageGuide: '使用前需充分熱鍋加油（潤鍋）。使用後趁熱用熱水刷洗，不需洗碗精。',
    material: '冷軋鋼板',
    priceRange: '¥6,000',
    imageUrl: 'https://picsum.photos/id/412/600/400',
    buyLinks: [{ name: 'Amazon JP', url: 'https://www.amazon.co.jp/s?k=リバーライト+極' }]
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    productId: 'p1',
    userName: '小林太太',
    rating: 5,
    comment: '這把刀真的非常鋒利，切番茄完全不會流汁！握感也很好，推薦給所有家庭主婦。',
    date: '2023-10-15T10:00:00Z'
  },
  {
    id: 'r2',
    productId: 'p1',
    userName: 'Chef John',
    rating: 4,
    comment: '鋼材不錯，但需要定期研磨才能維持最佳狀態。適合有點基礎的人。',
    date: '2023-11-02T14:30:00Z'
  },
  {
    id: 'r3',
    productId: 'p3',
    userName: '收納控',
    rating: 5,
    comment: '野田琺瑯真的是冰箱救星，整齊劃一看起來心情就很好。而且不會殘留味道。',
    date: '2023-09-20T09:15:00Z'
  },
  {
    id: 'r4',
    productId: 'b1',
    userName: '料理新手A',
    rating: 5,
    comment: '一體成型真的太好洗了！完全不用擔心接縫發霉。',
    date: '2023-12-01T11:20:00Z'
  },
  {
    id: 'r5',
    productId: 'p7',
    userName: '煮湯達人',
    rating: 5,
    comment: '雪平鍋導熱真的超級快，煮泡麵或味噌湯的神器。吉川的品質沒話說，用了兩年還是很亮。',
    date: '2023-12-10T18:20:00Z'
  },
  {
    id: 'r6',
    productId: 'p8',
    userName: '備料苦手',
    rating: 4,
    comment: 'Benriner 切片真的很快，但真的要小心手指，一定要用護手器！',
    date: '2024-01-05T09:45:00Z'
  },
  {
    id: 'r7',
    productId: 'p12',
    userName: '白飯愛好者',
    rating: 5,
    comment: '原本半信半疑，但煮出來的飯真的不一樣！米粒站立且Q彈，底部的鍋巴太迷人了。',
    date: '2024-01-20T12:30:00Z'
  },
  {
    id: 'r8',
    productId: 'p11',
    userName: '設計控',
    rating: 5,
    comment: '柳宗理的線條就是美。這個夾子彈性剛好，夾薄薄的生火腿也不會破。',
    date: '2024-02-01T15:10:00Z'
  },
  {
    id: 'r9',
    productId: 'p9',
    userName: '日本通',
    rating: 5,
    comment: '雖然貴了點，但磨出來的蘿蔔泥完全沒有辛辣味，只有甜味，真的很神奇。',
    date: '2023-11-15T20:00:00Z'
  },
  {
    id: 'r10',
    productId: 'p13',
    userName: '味噌湯愛好者',
    rating: 4,
    comment: '以前抓味噌量都很隨意，有了這個之後味道很穩定。而且可以直接攪散很方便。',
    date: '2024-02-15T08:30:00Z'
  }
];

export const BRAND_PROFILES: BrandProfile[] = [
  {
    id: 'brand1',
    name: 'Global (具良治)',
    japaneseName: 'グローバル',
    description: '來自新潟縣燕三條的傳奇刀具品牌。以「全不鏽鋼一體成型」設計聞名全球，衛生、銳利且充滿現代感。',
    imageUrl: 'https://picsum.photos/id/433/600/400'
  },
  {
    id: 'brand2',
    name: 'Hario',
    japaneseName: 'ハリオ',
    description: '成立於1921年的耐熱玻璃製造商。其 V60 濾杯與玻璃量杯是世界各地咖啡師與料理愛好者的首選。',
    imageUrl: 'https://picsum.photos/id/1060/600/400'
  },
  {
    id: 'brand3',
    name: 'Noda Horo (野田琺瑯)',
    japaneseName: '野田琺瑯',
    description: '擁有超過80年歷史的琺瑯老舖。堅持日本製造，其保存容器與手沖壺以簡約的白色美學著稱，是日本主婦的國民品牌。',
    imageUrl: 'https://picsum.photos/id/225/600/400'
  },
  {
    id: 'brand4',
    name: 'Yamazaki (山崎實業)',
    japaneseName: '山崎実業',
    description: '以「Tower」系列風靡全球的收納品牌。擅長利用磁吸與極簡線條，將狹小的廚房空間發揮到極致。',
    imageUrl: 'https://picsum.photos/id/20/600/400'
  },
  {
    id: 'brand5',
    name: 'Sori Yanagi (柳宗理)',
    japaneseName: '柳宗理',
    description: '日本工業設計大師。其設計的鍋具與餐具強調「手感」與「機能美」，每一個弧度都經過精密的計算與職人手作。',
    imageUrl: 'https://picsum.photos/id/412/600/400'
  },
  {
    id: 'brand6',
    name: 'River Light (極 Japan)',
    japaneseName: 'リバーライト',
    description: '專注於製造「好用的鐵鍋」。獨家的窒化鐵技術讓鐵鍋不易生鏽、保養簡單，是進入鐵鍋世界的最佳入門。',
    imageUrl: 'https://picsum.photos/id/292/600/400'
  },
  {
    id: 'brand7',
    name: 'Tojiro (藤次郎)',
    japaneseName: '藤次郎',
    description: '與 Global 同樣位於燕三條，是專業廚師熱愛的品牌。以高性價比的 VG10 夾鋼刀聞名，融合了傳統鍛造與現代技術。',
    imageUrl: 'https://picsum.photos/id/433/600/400' 
  },
  {
    id: 'brand8',
    name: 'Kinto',
    japaneseName: 'キントー',
    description: '滋賀縣的家居生活品牌。設計風格極具現代感且溫暖，其手沖咖啡器具與保溫瓶系列在年輕世代中擁有極高人氣。',
    imageUrl: 'https://picsum.photos/id/366/600/400' 
  },
  {
    id: 'brand9',
    name: 'Vermicular',
    japaneseName: 'バーミキュラ',
    description: '來自愛知縣的鑄鐵鍋品牌。以「世界第一的氣密性」著稱，能實現無水料理，保留食材原汁原味，是日本工藝的極致展現。',
    imageUrl: 'https://picsum.photos/id/412/600/400' 
  },
  {
    id: 'brand10',
    name: 'Kalita',
    japaneseName: 'カリタ',
    description: '日本咖啡器具的先驅。其經典的三孔扇形濾杯與手沖壺，與 Hario 並列為日本咖啡文化的兩大支柱。',
    imageUrl: 'https://picsum.photos/id/1060/600/400' 
  },
  {
    id: 'brand11',
    name: 'KAI (貝印)',
    japaneseName: '貝印',
    description: '擁有百年歷史的刀具大廠。「關孫六」系列傳承了鐮倉時代的鍛刀精神，是日本家庭市佔率極高的國民刀具。',
    imageUrl: 'https://picsum.photos/id/433/600/400' 
  },
  {
    id: 'brand12',
    name: 'Shimomura (下村工業)',
    japaneseName: '下村工業',
    description: '以「Verdun」系列不鏽鋼刀席捲市場。堅持燕三條製造，卻提供驚人的親民價格，是許多租屋族與新手的首選。',
    imageUrl: 'https://picsum.photos/id/292/600/400' 
  }
];