import { GoogleGenAI, Schema, Type } from "@google/genai";
import { ReportAnalysis } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Define the schema for the structured report analysis
const analysisSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    companyName: { type: Type.STRING, description: "Name of the company" },
    fiscalYear: { type: Type.STRING, description: "The fiscal year of the report" },
    summary: {
      type: Type.OBJECT,
      properties: {
        overview: { type: Type.STRING, description: "A simplified 2-3 sentence overview for non-experts." },
        highlights: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Key positive points." },
        challenges: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Key risks or negative points." },
        futureOutlook: { type: Type.STRING, description: "Brief summary of future goals." },
      },
      required: ["overview", "highlights", "challenges", "futureOutlook"],
    },
    keyMetrics: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          label: { type: Type.STRING },
          value: { type: Type.STRING },
          description: { type: Type.STRING, description: "Simple explanation of what this metric means." },
          trend: { type: Type.STRING, enum: ["up", "down", "neutral"] },
        },
        required: ["label", "value", "description", "trend"],
      },
    },
    // New Sections Schema
    traderAnalysis: {
      type: Type.OBJECT,
      properties: {
        ratios: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              value: { type: Type.STRING },
              interpretation: { type: Type.STRING, description: "Is this good or bad?" }
            },
            required: ["name", "value", "interpretation"]
          }
        },
        keyDecisions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Decisions impacting stock value." }
      },
      required: ["ratios", "keyDecisions"]
    },
    lenderAnalysis: {
      type: Type.OBJECT,
      properties: {
        insights: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Insights on debt repayment, liquidity, and solvency." }
      },
      required: ["insights"]
    },
    surprises: { type: Type.STRING, description: "What surprised the company (good or bad)?" },
    cashReality: {
      type: Type.OBJECT,
      properties: {
        status: { type: Type.STRING, description: "Is cash increasing or shrinking?" },
        source: { type: Type.STRING, description: "Is cash from core business or borrowing?" },
        sturdiness: { type: Type.STRING, description: "How fragile or sturdy is the business?" }
      },
      required: ["status", "source", "sturdiness"]
    },
    sideBySide: {
      type: Type.OBJECT,
      properties: {
        goodNews: { type: Type.ARRAY, items: { type: Type.STRING } },
        warningSigns: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ["goodNews", "warningSigns"]
    },
    managementBets: {
      type: Type.OBJECT,
      properties: {
        investingIn: { type: Type.ARRAY, items: { type: Type.STRING } },
        cuttingBack: { type: Type.ARRAY, items: { type: Type.STRING } },
        admittedRisks: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ["investingIn", "cuttingBack", "admittedRisks"]
    },
    honestyBadge: {
      type: Type.OBJECT,
      properties: {
        score: { type: Type.NUMBER, description: "Score 1-10" },
        label: { type: Type.STRING, description: "e.g., Transparent, Optimistic, Evasive" },
        explanation: { type: Type.STRING, description: "Why this score?" }
      },
      required: ["score", "label", "explanation"]
    },
    glossary: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          term: { type: Type.STRING },
          definition: { type: Type.STRING }
        },
        required: ["term", "definition"]
      }
    },
    bottomLine: { type: Type.STRING, description: "One final bottom-line paragraph." },
    // Charts
    charts: {
      type: Type.OBJECT,
      properties: {
        revenue: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              label: { type: Type.STRING, description: "Year or Quarter" },
              value: { type: Type.NUMBER, description: "Amount in millions/billions" },
            },
            required: ["label", "value"],
          },
        },
        profit: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              label: { type: Type.STRING },
              value: { type: Type.NUMBER },
            },
            required: ["label", "value"],
          },
        },
        expenses: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              label: { type: Type.STRING, description: "Expense Category" },
              value: { type: Type.NUMBER },
            },
            required: ["label", "value"],
          },
        },
        cashFlow: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              label: { type: Type.STRING },
              operatingCash: { type: Type.NUMBER, description: "Cash from Operations" },
              netIncome: { type: Type.NUMBER, description: "Net Income/Profit" }
            },
            required: ["label", "operatingCash", "netIncome"]
          }
        }
      },
      required: ["revenue", "profit", "expenses", "cashFlow"],
    },
  },
  required: [
    "companyName", "fiscalYear", "summary", "keyMetrics", "charts",
    "traderAnalysis", "lenderAnalysis", "surprises", "cashReality",
    "sideBySide", "managementBets", "honestyBadge", "glossary", "bottomLine"
  ],
};

export const analyzeReport = async (base64Data: string, mimeType: string): Promise<ReportAnalysis> => {
  try {
    const response = await ai.models.generateContent({
      // model: "gemini-3-pro-preview",
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data,
            },
          },
          {
            text: `Analyze this annual report. 
            Target Audience: Traders, Lenders, and Laypeople.
            
            1. **Trader Ratios & Decisions**: Extract useful ratios (P/E, ROE, Debt/Equity) if available or calculable. What strategic decisions affect stock value?
            2. **Lender/Public Info**: Focus on solvency, debt repayment ability, tax contributions, and community impact.
            3. **Cash Reality**: Check the Cash Flow Statement. Is cash increasing? Is it from operations (good) or borrowing/selling assets (bad)? Are they profitable but bleeding cash? Assess "Fragility vs Sturdiness".
            4. **Surprises**: Identify unexpected good/bad events.
            5. **Management's Bets**: What are they investing in? What are they cutting? What risks do they admit (even indirectly)?
            6. **Honesty Badge**: Rate the tone. Is it transparent about failures, or overly optimistic corporate speak?
            7. **Charts**: 
               - Revenue & Profit trends.
               - Expense breakdown.
               - **IMPORTANT**: Create a comparison for "Cash Reality" showing Net Income vs Operating Cash Flow for available years.
            
            Return the result in JSON format matching the provided schema.`,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      },
    });

    if (!response.text) {
      throw new Error("No response from Gemini");
    }

    const data = JSON.parse(response.text) as ReportAnalysis;
    return data;
  } catch (error) {
    console.error("Analysis Error:", error);
    throw error;
  }
};

export const createChatSession = (base64Data: string, mimeType: string) => {
  return ai.chats.create({
    model: "gemini-3-flash-preview",
    history: [
      {
        role: "user",
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Data,
            },
          },
          {
            text: "This is the annual report we will be discussing. Please answer my future questions based on this document. Keep answers concise, friendly, and easy to understand for non-experts.",
          },
        ],
      },
      {
        role: "model",
        parts: [
          {
            text: "Understood. I have analyzed the report and am ready to answer your questions in plain English.",
          },
        ],
      },
    ],
  });
};
