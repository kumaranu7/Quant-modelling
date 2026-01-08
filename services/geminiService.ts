
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const performDeepAnalysis = async (symbol: string): Promise<AnalysisResult> => {
  const model = 'gemini-3-pro-preview';
  
  const prompt = `Act as a senior quantitative analyst and investment researcher. Perform a deep modeling and multi-dimensional analysis for the company: ${symbol}. 
  Focus on finding if it is worth investing at present with high upside potential.
  
  You MUST use Google Search to get the latest real-time data including:
  1. Current price, recent earnings reports, and historical price targets.
  2. Latest news for sentiment analysis.
  3. Balance sheet, P/L, and cash flow data.
  4. Macro trends in robotics, warehouse automation, and AI sectors.

  Provide the output strictly in the following JSON format:
  {
    "symbol": string,
    "companyName": string,
    "overallScore": number (1-100),
    "recommendation": "STRONG_BUY" | "BUY" | "HOLD" | "SELL" | "STRONG_SELL",
    "proofOfVerdict": string (a comprehensive multi-paragraph explanation of why/why not to invest),
    "quantitative": {
      "score": number,
      "label": "Quantitative & Modeling",
      "summary": string,
      "details": string[],
      "modeling": {
        "pricePrediction": { "low": number, "median": number, "high": number, "timeframe": "12 months" },
        "factorAnalysis": { "momentum": number, "volatility": number, "quality": number, "value": number }
      }
    },
    "valuation": { "score": number, "label": "Valuation (Integrated)", "summary": string, "details": string[] },
    "sentiment": { "score": number, "label": "Sentiment Analysis", "summary": string, "details": string[] },
    "fundamental": { "score": number, "label": "Fundamental Analysis", "summary": string, "details": string[] },
    "technical": { "score": number, "label": "Technical Analysis", "summary": string, "details": string[] },
    "risk": { "score": number, "label": "Risk Assessment", "summary": string, "details": string[] },
    "macro": { "score": number, "label": "Macro & Sector", "summary": string, "details": string[] },
    "qualitative": { "score": number, "label": "Qualitative Analysis", "summary": string, "details": string[] }
  }

  Be rigorous. If Symbotic Inc (SYM) is overvalued despite growth, say so. If the cash burn is a risk, quantify it.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
      },
    });

    const resultText = response.text || "{}";
    const data: AnalysisResult = JSON.parse(resultText);
    
    // Extract sources from grounding metadata
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => ({
        title: chunk.web?.title || 'Source',
        url: chunk.web?.uri || '#'
      }))
      .filter((s: any) => s.url !== '#') || [];

    return { ...data, sources };
  } catch (error) {
    console.error("Analysis Error:", error);
    throw error;
  }
};
