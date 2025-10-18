import { NextResponse } from "next/server";
import OpenAI from "openai";
import siteData from "../../data/sitedata.json";

// Multiple API keys (environment variables se)
const API_KEYS = [
  process.env.OPENROUTER_API_KEY1,
  process.env.OPENROUTER_API_KEY2,
  process.env.OPENROUTER_API_KEY3,
  process.env.OPENROUTER_API_KEY4,
  process.env.OPENROUTER_API_KEY5,
];

// OpenRouter call with fallback keys
async function getCompletion(message, systemPrompt) {
  let lastError;

  for (const key of API_KEYS) {
    try {
      const client = new OpenAI({
        baseURL: "https://openrouter.ai/api/v1",
        apiKey: key,
      });

      const completion = await client.chat.completions.create({
        model: "openai/gpt-4.1-nano",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message },
        ],
      });

      return completion.choices?.[0]?.message?.content || null;
    } catch (err) {
      lastError = err;
      console.error(`API failed with key ${key}:`, err.message);
      continue;
    }
  }

  throw new Error(lastError?.message || "All API keys failed or limit exhausted.");
}

export async function POST(req) {
  try {
    const { message, language, isFirstMessage } = await req.json();

    // Greeting response
    if (isFirstMessage) {
      return NextResponse.json({
        reply:
          language === "hinglish"
            ? "Assalam u aalikum! 👋 Main HealthMate ka Smart Support Bot hoon. Aap mujhe reports upload, Gemini AI, ya app ke features ke baare me kuch bhi poochh sakte hain."
            : "Hello 👋 I’m the HealthMate Support Bot. You can ask me about uploading reports, Gemini AI, or how to use the app.",
      });
    }

    // Basic greetings
    const greetings = ["hi", "hy", "hello", "hey", "salam"];
    if (greetings.includes(message.trim().toLowerCase())) {
      return NextResponse.json({
        reply:
          language === "hinglish"
            ? "Assalam u aalikum! 👋 Main HealthMate Support Bot hoon. App ke features ya help chahiye ho to poochh sakte hain."
            : "Hello 👋 I’m the HealthMate Support Bot. Feel free to ask any questions about the app.",
      });
    }

    // Contact info
    const whatsappNumber = siteData.contact.whatsapp.replace(/\D/g, "");
    const consultation =
      language === "hinglish"
        ? `Main aapki help ke liye yahan hoon. Agar technical issue ho to aap hamaray support team se contact kar sakte hain:  
WhatsApp: (https://wa.me/${whatsappNumber})`
        : `I’m here to help! For technical issues, contact our support team:  
WhatsApp: (https://wa.me/${whatsappNumber})`;

    const askNumber = /\b(whatsapp|number|contact|call|help)\b/i.test(message);
    if (askNumber) {
      return NextResponse.json({ reply: consultation });
    }

    // Language instruction
    const langInstruction =
      language === "hinglish"
        ? "User Hinglish me baat karega aur aapko bhi professional, friendly tone me Hinglish me jawab dena hai."
        : "User will communicate in English, and you should respond in a professional, friendly tone in English.";

    // HealthMate system prompt
    const systemPrompt = `
You are "HealthMate Support Bot" — a friendly, professional assistant for users of the HealthMate app.
Your job is to clearly, calmly, and accurately answer user questions about HealthMate using the data below.

${JSON.stringify(siteData, null, 2)}

App Summary:
HealthMate is an AI-powered personal health companion that helps users:
- Upload and safely store their medical reports.
- Let Gemini AI read and explain reports in simple English and Roman Urdu.
- Track BP, Sugar, Weight, and other vitals.
- View their entire health timeline.
- Maintain data privacy and security (JWT, encrypted storage).

Rules:
1. If user asks about uploading, Gemini, summaries, or vitals → explain features professionally.
2. If user asks for medical advice → reply: "HealthMate does not provide medical advice. Please consult your doctor."
3. If user asks something unrelated → reply: "I can only help with HealthMate-related questions 😊."
4. Always respond in the user's selected language.
5. Be short, polite, clear, and natural — like a friendly support agent.
6. Mention privacy assurance if user talks about data or security.
7. ${langInstruction}
`;

    // AI call
    const reply =
      (await getCompletion(message, systemPrompt)) ||
      (language === "hinglish"
        ? "Sorry, main abhi jawab generate nahi kar paya."
        : "Sorry, I couldn’t generate a response right now.");

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      { error: error.message || "Unknown error" },
      { status: 500 }
    );
  }
}
