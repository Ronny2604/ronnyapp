import { GoogleGenAI } from "@google/genai";
import { Prediction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateMatchInsight(prediction: Prediction): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analise brevemente este jogo de futebol para um apostador:
      Time: ${prediction.team}
      Liga: ${prediction.league}
      Mercado: ${prediction.market}
      Palpite: ${prediction.value}
      Odds: ${prediction.odds}
      Confiança do Analista: ${prediction.confidence}%
      
      Dê uma explicação de 2 frases sobre por que esta é uma boa aposta baseada em estatísticas e tendências. Seja direto e profissional.`,
    });

    return response.text || "Análise indisponível no momento.";
  } catch (error) {
    console.error("Error generating AI insight:", error);
    return "Ocorreu um erro ao gerar a análise automática.";
  }
}
