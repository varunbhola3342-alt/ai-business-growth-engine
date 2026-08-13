import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateBusinessAudit(metrics: {
  monthlyRevenue: number;
  monthlyExpenses: number;
  customerCount: number;
  primaryGoal: string;
  biggestChallenge: string;
}) {
  try {
    const prompt = `
      You are an expert AI business growth strategist. Analyze this business:
      - Monthly Revenue: $${metrics.monthlyRevenue}
      - Monthly Expenses: $${metrics.monthlyExpenses}
      - Active Customers: ${metrics.customerCount}
      - Primary Goal: ${metrics.primaryGoal}
      - Biggest Challenge: ${metrics.biggestChallenge}

      Return a valid JSON object with exactly these keys:
      - "auditTitle": A punchy summary title of their primary bottleneck.
      - "auditDescription": A sharp, personalized 2-sentence analysis of their financial situation and how to fix it.
      - "actionPlan": An array of 3 distinct, high-impact, tactical action steps they should execute immediately.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    return JSON.parse(response.text || "{}");
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error("Detailed Gemini Error:", errorMessage);
    return {
      auditTitle: `Primary Challenge Identified: ${metrics.biggestChallenge}`,
      auditDescription: `Based on your revenue and expenses, optimizing your financial levers around ${metrics.biggestChallenge.toLowerCase()} will drive your target to ${metrics.primaryGoal.toLowerCase()}.`,
      actionPlan: [
        "Audit your current website conversion funnel for traffic drop-offs.",
        "Set up automated email nurturing sequences for incoming leads.",
        "Review high-cost monthly expenses to optimize profit margins.",
      ],
    };
  }
}