import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "../types";

// Note: In a real app, do not expose API keys on the client side.
// This is for demonstration using the provided environment variable pattern.
const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const generateRecommendations = async (query: string): Promise<Product[]> => {
  if (!apiKey) {
    console.error("API Key is missing");
    throw new Error("API Key is missing");
  }

  const prompt = `
    你是一個日本廚房用品專家。使用者正在尋找： "${query}"。
    請推薦 3 到 5 個相關的日本廚房產品。
    這些產品必須是真實存在的日本品牌或常見的日式工具（如刀具、瓷器、收納用品、鍋具等）。
    
    請以 Traditional Chinese (繁體中文) 回覆。
    
    對於每個產品，請提供以下詳細資訊：
    1. 產品名稱 (繁體中文)
    2. 日文名稱 (原文)
    3. 推薦品牌
    4. 類別 (從這些選擇中挑選最接近的: "刀具", "瓷器餐具", "鍋具調理", "收納整理", "咖啡與茶", "其他")
    5. 產品介紹 (約 50 字，吸引人的描述)
    6. 使用與保養指南 (約 30 字，重點提示)
    7. 主要材質
    8. 價格區間 (日幣估算)
    9. 購買連結 (請提供 Amazon JP 或 Rakuten 的通用搜尋 URL，不要特定商品的短效連結)

    如果是特定搜尋（例如 "切生魚片的刀"），請推薦特定類型（如 "柳刃包丁"）。
    如果是廣泛搜尋（例如 "日本必買"），請推薦經典暢銷品。
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              japaneseName: { type: Type.STRING },
              brand: { type: Type.STRING },
              category: { type: Type.STRING },
              description: { type: Type.STRING },
              usageGuide: { type: Type.STRING },
              material: { type: Type.STRING },
              priceRange: { type: Type.STRING },
              buyLinkName: { type: Type.STRING, description: "Name of the store e.g. Amazon JP" },
              buyLinkUrl: { type: Type.STRING, description: "Search URL" }
            },
            required: ["name", "japaneseName", "brand", "category", "description", "usageGuide", "material", "priceRange", "buyLinkName", "buyLinkUrl"]
          }
        }
      }
    });

    const data = JSON.parse(response.text || '[]');

    // Transform to our internal Product type
    return data.map((item: any, index: number) => ({
      id: `gen-${Date.now()}-${index}`,
      name: item.name,
      japaneseName: item.japaneseName,
      brand: item.brand,
      category: item.category,
      description: item.description,
      usageGuide: item.usageGuide,
      material: item.material,
      priceRange: item.priceRange,
      imageUrl: `https://picsum.photos/600/400?random=${Math.floor(Math.random() * 1000) + index}`, // Placeholder since GenAI doesn't return real images easily
      buyLinks: [
        { name: item.buyLinkName, url: item.buyLinkUrl }
      ]
    }));

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("無法取得推薦，請稍後再試。");
  }
};