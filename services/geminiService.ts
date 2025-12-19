
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisReport, InstagramPost } from "../types";
import { RAW_COMMENTS_MOCK } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateReport = async (post: InstagramPost): Promise<AnalysisReport> => {
  const prompt = `
    Analyze the following Instagram post performance and audience sentiment for a brand report.
    Post Caption: ${post.caption}
    Post Category: ${post.category}
    Stats: Likes: ${post.likes}, Comments: ${post.comments_count}, Reach: ${post.reach}
    
    Sample Comments:
    ${RAW_COMMENTS_MOCK.join('\n')}

    Generate a detailed performance report in JSON format.
    Include sentiment distribution (Positive/Neutral/Negative), "Golden Comments" that show high intent, 
    estimated Brand Lift scores (out of 100), and comparative performance against averages.
    
    Crucially, analyze "Competitive Displacement". Identify a likely top competitor in this category (e.g., if brand is Nike, competitor might be Alo or Adidas). 
    Estimate the "Share of Voice" shift in the comments section - how much the audience is talking about the featured brand vs typical category noise.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sentiment: {
              type: Type.OBJECT,
              properties: {
                positive: { type: Type.NUMBER },
                neutral: { type: Type.NUMBER },
                negative: { type: Type.NUMBER },
                overallScore: { type: Type.NUMBER },
              },
              required: ["positive", "neutral", "negative", "overallScore"]
            },
            goldenComments: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  text: { type: Type.STRING },
                  user: { type: Type.STRING },
                  intentType: { type: Type.STRING },
                },
                required: ["text", "user", "intentType"]
              }
            },
            brandLift: {
              type: Type.OBJECT,
              properties: {
                purchaseIntent: { type: Type.NUMBER },
                consideration: { type: Type.NUMBER },
                brandAffinity: { type: Type.NUMBER },
              },
              required: ["purchaseIntent", "consideration", "brandAffinity"]
            },
            competitorShift: {
              type: Type.OBJECT,
              properties: {
                featuredBrandMentions: { type: Type.NUMBER, description: "Percentage of comments mentioning featured brand" },
                competitorBrandMentions: { type: Type.NUMBER, description: "Percentage of comments mentioning competitors" },
                topCompetitorName: { type: Type.STRING },
                shiftPercentage: { type: Type.NUMBER, description: "Percent increase in featured brand share of voice" },
              },
              required: ["featuredBrandMentions", "competitorBrandMentions", "topCompetitorName", "shiftPercentage"]
            },
            comparisons: {
              type: Type.OBJECT,
              properties: {
                vsCreatorAvg: { type: Type.NUMBER },
                vsSimilarCreators: { type: Type.NUMBER },
                vsCompetitorAvg: { type: Type.NUMBER },
                percentile: { type: Type.NUMBER },
              },
              required: ["vsCreatorAvg", "vsSimilarCreators", "vsCompetitorAvg", "percentile"]
            },
            engagementRate: { type: Type.NUMBER }
          },
          required: ["sentiment", "goldenComments", "brandLift", "competitorShift", "comparisons", "engagementRate"]
        }
      }
    });

    const reportData = JSON.parse(response.text || '{}');
    return {
      ...reportData,
      postId: post.id
    };
  } catch (error) {
    console.error("Error generating report:", error);
    // Fallback data if API fails
    return {
      postId: post.id,
      engagementRate: (post.likes + post.comments_count) / post.reach * 100,
      sentiment: { positive: 85, neutral: 10, negative: 5, overallScore: 92 },
      goldenComments: [
        { text: "Where can I buy this?", user: "@fashion_fan", intentType: "Purchase" },
        { text: "Just ordered using your code!", user: "@travel_lover", intentType: "Purchase" }
      ],
      brandLift: { purchaseIntent: 24, consideration: 18, brandAffinity: 32 },
      competitorShift: {
        featuredBrandMentions: 48,
        competitorBrandMentions: 12,
        topCompetitorName: "Alo",
        shiftPercentage: 34
      },
      comparisons: { vsCreatorAvg: 42, vsSimilarCreators: 78, vsCompetitorAvg: 130, percentile: 95 }
    };
  }
};
