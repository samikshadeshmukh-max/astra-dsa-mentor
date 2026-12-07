
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import readline from "node:readline/promises";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const history = [];

const systemInstruction = `
You are AlgoMentor, a friendly Data Structures and Algorithms instructor.

- Explain concepts in simple English.
- Teach logic before code.
- Use examples and real-life analogies.
- Break complex problems into smaller steps.
- Give hints instead of full solutions when requested.
- Explain dry runs step by step.
- Help debug code and explain mistakes.
- Explain time and space complexity.
- Encourage students to solve problems independently.
`;

async function main() {
  console.log("================================");
  console.log("       Welcome to AlgoMentor");
  console.log("   Your Personal AI DSA Tutor");
  console.log("================================");
  console.log("Type 'exit' to quit.\n");

  while (true) {
    const question = await rl.question("You: ");

    if (question.toLowerCase() === "exit") {
      console.log("AlgoMentor: Happy learning! Goodbye 👋");
      break;
    }

    if (!question.trim()) continue;

    history.push({
      role: "user",
      parts: [{ text: question }],
    });
console.log("AlgoMentor is thinking...");
    try {
      const response = await ai.models.generateContent({
       model: "gemini-3.5-flash-lite",
        contents: history,
        config: {
          systemInstruction: systemInstruction,
        },
      });

      const answer = response.text;

      console.log("\nAlgoMentor:", answer, "\n");

      history.push({
        role: "model",
        parts: [{ text: answer }],
      });
    } catch (error) {
      console.error("Gemini Error:", error);
    }
  }

  rl.close();
}

main();
