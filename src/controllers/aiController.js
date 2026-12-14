import { GoogleGenAI, Type } from "@google/genai";

const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const schema = {
  type: Type.OBJECT,
  properties: {
    description: { type: Type.STRING },
    category: { type: Type.STRING },
  },
  required: ["description", "category"],
};

export const generateProductText = async (req, res, next) => {
  try {
    const { name, facts, language } = req.body;

    if (!name || !String(name).trim()) throw new Error("Product name is required");
    const cleanFacts = (Array.isArray(facts) ? facts : [])
      .map((f) => String(f).trim().slice(0, 150))
      .filter(Boolean)
      .slice(0, 10);
    if (cleanFacts.length === 0) throw new Error("Add at least one product feature");

    const lang = language === "Roman Urdu" ? "Roman Urdu (Urdu written in English letters)" : "English";
    const prompt = `Write a product description.

Product name: ${String(name).trim().slice(0, 100)}
Known facts (use ONLY these):
${cleanFacts.map((f) => `- ${f}`).join("\n")}

Rules:
- Write the description only in ${lang}.
- Length: 40 to 60 words.
- Use only the known facts. Do not invent any feature, price or claim.
- Do not repeat the same word needlessly.
- category: one word, for example Electronics.`;

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    let result;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        result = await ai.models.generateContent({
          model: MODEL,
          contents: prompt,
          config: {
            systemInstruction: "You are an e-commerce copywriter.",
            temperature: 0.5,
            responseMimeType: "application/json",
            responseSchema: schema,
          },
        });
        break;
      } catch (err) {
        if ((err.status !== 503 && err.status !== 429) || attempt === 3) throw err;
        await sleep(attempt * 1500);
      }
    }

    const data = JSON.parse(result.text);
    res.status(200).json({
      status: "True",
      message: "Generated",
      data: { description: data.description, category: data.category },
    });
  } catch (err) {
    next(err.status === 503 || err.status === 429 ? "AI is busy right now. Please try again." : err.message);
  }
};