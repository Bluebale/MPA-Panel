import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY as string;
export const ai = new GoogleGenAI({ apiKey: API_KEY });
