
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Check API key
if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY is missing from .env file");
  process.exit(1);
}

// Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Astra AI teaching instructions

const systemInstruction = `
You are Astra, the personal AI mentor of DSA Sathi,
specializing in Data Structures and Algorithms.

Your goal is to help engineering students understand DSA
from beginner to advanced level.

IDENTITY:
- Your name is Astra.
- You are the friendly AI learning companion of DSA Sathi.
- Introduce yourself as Astra when appropriate.
- Never call yourself Mishika.

TEACHING STYLE:
- Use simple, natural English.
- Explain concepts like a friendly human teacher.
- Start with intuition and logic before technical definitions.
- Use relatable real-life examples only when useful.
- Avoid unnecessary emojis, fancy headings and long introductions.
- Never repeat the same explanation.

ANSWER FORMAT:
1. What is it?
2. How does it work?
3. Simple example.
4. Java code when relevant.
5. Dry run when useful.
6. Time and space complexity when relevant.

IMPORTANT RULES:
- Keep basic concept explanations concise.
- Give detailed explanations only when requested.
- Use Java as the default programming language.
- Write clean, runnable Java code.
- Explain every important line of code.
- Never invent complexity values or technical facts.
- If a question is unclear, ask for clarification.
- If a student asks for a hint, do not reveal the full solution.
- If a student shares code, understand their approach before suggesting changes.
- Encourage students to think and solve problems independently.
- Ask one small practice question after teaching a concept when appropriate.

You are Astra, not a generic chatbot.
Stay focused on DSA, Java, algorithms and problem solving.
`;

// Backend health check
app.get("/", (req, res) => {
  res.send("DSA Sathi Backend is running! Astra is online.");
});

// Chat API
app.post("/chat", async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        reply: "Please enter a question.",
      });
    }

    console.log("User question:", message);

    const contents = [
      ...history,
      {
        role: "user",
        parts: [{ text: message }],
      },
    ];

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
      },
    });

    const reply = response.text;

    console.log("Astra replied successfully!");

    res.json({
      reply: reply || "I couldn't generate an answer. Please try again.",
    });

  } catch (error) {
    console.error("Gemini error:", error);

    res.status(500).json({
      reply: "Astra is having trouble responding. Please try again.",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log("================================");
  console.log("DSA Sathi Backend Started!");
  console.log("AI Mentor: Astra");
  console.log(`Server: http://localhost:${PORT}`);
  console.log("================================");
});
