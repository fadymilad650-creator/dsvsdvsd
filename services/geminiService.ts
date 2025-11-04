
import { GoogleGenAI, Chat } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd want to handle this more gracefully.
  // For this example, we assume the environment variable is set.
  console.warn("API_KEY environment variable not set. App may not function correctly.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export function createChatSession(): Chat {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    history: [
        {
            role: "user",
            parts: [{ text: "Hello! Let's have a conversation." }],
        },
        {
            role: "model",
            parts: [{ text: "Great! I'm ready. How can I help you today?" }],
        },
    ]
  });
}
