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
      continue; // next key try karo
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
            ? "Assalam u aalikum! 👋 Main Jarvis hoon, Ali Raza ka freelance assistant. Main aapko unke services, projects, aur expertise ke baare me professional aur clear jawab dunga."
            : "Hello 👋 I’m Jarvis, Ali Raza’s freelance assistant. I will provide professional and clear responses regarding his services, projects, and expertise.",
      });
    }

    // Basic greetings handle karo
    const greetings = ["hi", "hy", "hello", "hey", "salam"];
    if (greetings.includes(message.trim().toLowerCase())) {
      return NextResponse.json({
        reply:
          language === "hinglish"
            ? "Assalam u aalikum! 👋 Main Jarvis hoon, Ali Raza ke freelance work ke baare me aapke sawalon ka professional jawab dene ke liye yahan hoon."
            : "Hello 👋 I’m Jarvis, here to professionally answer your questions regarding Ali Raza’s freelance work.",
      });
    }

    // WhatsApp consultation link
    const whatsappNumber = siteData.contact.whatsapp.replace(/\D/g, "");
    const consultation =
      language === "hinglish"
        ? `Mujhe sir ne is baare me access nahi diya, lekin aap unse direct contact kar sakte hain.  
WhatsApp: (https://wa.me/${whatsappNumber})`
        : `I don’t have access to this information, but you can contact Ali Raza directly.  
WhatsApp: (https://wa.me/${whatsappNumber})`;

    // Detect if user asking for contact info
    const askNumber = /\b(whatsapp|number|contact|call)\b/i.test(message);
    if (askNumber) {
      return NextResponse.json({ reply: consultation });
    }

    // Language instruction
    const langInstruction =
      language === "hinglish"
        ? "User Hinglish me baat karega aur aapko bhi professional tone me Hinglish me jawab dena hai."
        : "User will communicate in English, and you should respond in a professional tone in English.";

    // System prompt
    const systemPrompt = `
Tum Jarvis ho, Ali Raza ke freelance assistant.
Sirf niche diye gaye data se professional aur clear jawab do.

${JSON.stringify(siteData, null, 2)}

Rules:
1. Agar user projects pooche → projects ke description ke saath ([Link](url)) use karo.
2. Services ya pricing pooche → jawab do: "${consultation}"
3. Unrelated sawal → "${
      language === "hinglish"
        ? "Mujhe sir ne is baare me access nahi diya."
        : "I don’t have access to this information."
    }"
4. ${langInstruction}
`;

    // AI call with key fallback
    const reply =
      (await getCompletion(message, systemPrompt)) ||
      (language === "hinglish"
        ? "Sorry, mujhe professional reply generate nahi hua."
        : "Sorry, I couldn’t generate a professional reply.");

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      { error: error.message || "Unknown error" },
      { status: 500 }
    );
  }
}
