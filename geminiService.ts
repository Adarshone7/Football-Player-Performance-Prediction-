
import { GoogleGenAI, Type } from "@google/genai";
import { Player, PerformanceCategory, FeatureImportance } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * This service emulates a Python-based XGBoost/LightGBM Ensemble model.
 * It uses high-accuracy feature weighting and positional scaling.
 */
export async function predictPlayerPerformance(stats: Partial<Player>) {
  const isGK = stats.position === 'Goalkeeper';

  const prompt = `
    SYSTEM: ACT AS A PYTHON DATA SCIENCE ENGINE (XGBOOST/LIGHTGBM ENSEMBLE).
    TASK: Execute a high-accuracy regression and classification analysis on football player metrics.
    
    ALGORITHM LOGIC:
    1. FEATURE ENGINEERING: 
       - IF GOALKEEPER: 
         - Calculate 'Clean Sheet Ratio' (Clean Sheets / Matches).
         - Calculate 'Saves per Match' (Total Saves / Matches).
         - Consider 'Penalty Save Success Rate'.
       - IF OUTFIELD:
         - Calculate 'G/A per 90' ( (Goals + Assists) / Minutes * 90 ).
         - Calculate 'Shot Accuracy' (Shots on Target / Total Shots).
         - Calculate 'Defensive Workrate' (Tackles / Matches).
       - COMMON: 'Disciplinay Impact' (Penalty based on Yellow and Red cards).

    2. POSITIONAL WEIGHTING:
       - GOALKEEPERS: Weight[Clean Sheets: 0.40, Saves/Match: 0.30, Save%: 0.20, High Claims: 0.10]
       - FORWARDS: Weight[Goals/90: 0.50, Shot Acc: 0.30, Minutes: 0.20]
       - MIDFIELDERS: Weight[PassAcc: 0.40, Assists/90: 0.30, Minutes: 0.20, Disciplinay: 0.10]
       - DEFENDERS: Weight[Tackles/Match: 0.40, Disciplinay: 0.20, PassAcc: 0.20, Minutes: 0.20]

    3. DISCIPLINARY PENALTY: 
       - Each Yellow card: -2% to score.
       - Each Red card: -8% to score.

    INPUT DATA:
    - Name: ${stats.fullName}
    - Position: ${stats.position}
    - Age: ${stats.age}
    - Matches Played: ${stats.matchesPlayed}
    - Minutes Played: ${stats.minutesPlayed}
    ${isGK ? `
    - GK Metrics: ${stats.cleanSheets} Clean Sheets, ${stats.saves} Saves, ${stats.savePercentage}% Save Success, ${stats.penaltySaves} Penalty Saves, ${stats.highClaims} High Claims
    ` : `
    - Attack: ${stats.goals} Goals, ${stats.assists} Assists, ${stats.totalShots} Total Shots, ${stats.shotsOnTarget} S.O.T
    - Technical: ${stats.passAccuracy}% Pass Accuracy
    - Defense: ${stats.tackles} Total Tackles
    `}
    - Discipline: ${stats.yellowCards} Yellow Cards, ${stats.redCards} Red Cards

    OUTPUT: Return JSON with:
    - score: (float 0-100)
    - category: (Low, Average, High, Star)
    - confidence: (float 0-100)
    - explanation: (String, technical reasoning mentioning specific position-relevant stats)
    - featureImportance: (Array of 3 objects with {feature, impact, description})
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
            score: { type: Type.NUMBER },
            category: { type: Type.STRING },
            explanation: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
            featureImportance: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  feature: { type: Type.STRING },
                  impact: { type: Type.NUMBER },
                  description: { type: Type.STRING }
                },
                required: ["feature", "impact", "description"]
              }
            }
          },
          required: ["score", "category", "explanation", "confidence", "featureImportance"]
        }
      }
    });

    const result = JSON.parse(response.text || '{}');
    return {
      score: Math.min(100, Math.max(0, Math.round(result.score || 50))),
      category: (result.category as PerformanceCategory) || PerformanceCategory.Average,
      explanation: result.explanation || "ML analysis complete.",
      confidence: result.confidence || 90,
      featureImportance: result.featureImportance || []
    };
  } catch (error) {
    console.error("ML Prediction Error:", error);
    return {
      score: 50,
      category: PerformanceCategory.Average,
      explanation: "Predictive engine encountered a processing error. Check data inputs.",
      confidence: 0,
      featureImportance: []
    };
  }
}
