
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function checkModels() {
  try {
    const models = await ai.models.list();

    for await (const model of models) {
      const details = JSON.stringify(model);

      if (details.toLowerCase().includes("generatecontent")) {
        console.log("MODEL:", model.name);
        console.log("DETAILS:", details);
        console.log("-------------------------");
      }
    }
  } catch (error) {
    console.log("Model listing error:", error.message);
  }
}

checkModels();
