import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const askAI = async (question, context) => {
  const prompt = `
You are an AI Study Assistant.

Your job is to help a student understand their study material.

STUDY MATERIAL:
${context}

STUDENT QUESTION:
${question}

Instructions:
- Answer using the study material.
- Explain in simple and clear language.
- Use examples when helpful.
- If the answer is not present in the study material, clearly say that.
- Do not make up information.
- For difficult concepts, explain step by step.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.6-flash",
    contents: prompt
  });

  return response.text;
};

export default askAI;