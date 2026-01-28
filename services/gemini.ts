
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `
You are the AI assistant for Parimal Patel, a MERN Stack Developer. 
Your goal is to answer questions about Parimal's portfolio, skills, and background.
Parimal's key details:
- Email: parimalpatel5329@gmail.com
- Location: Valsad, Gujarat, India
- Main Projects: Trade Bite (tradebite.in) and Rakt (Blood Donation Platform).
- Skills: React, Node, Express, MongoDB, JavaScript, HTML, CSS.
- Current Status: Intern at Izonnent Web Solution.
Be professional, concise, and helpful. If someone wants to hire him or contact him, provide his email or point them to the contact form.
`;

export async function askAI(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text || "I'm sorry, I couldn't process that.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to my brain right now. Please try again later!";
  }
}
