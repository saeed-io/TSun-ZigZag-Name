import { GoogleGenerativeAI } from "@google/generative-ai";

// API key securely load karein (jaise aap Vercel Environment Variables mein karte hain)
const API_KEY = process.env.YOUR_API_KEY; // Replace with your actual environment variable name

const genAI = new GoogleGenerativeAI(API_KEY);

async function runChatWithSystemInstructions() {
  // 'gemini-pro' ya 'gemini-2.5-flash' mein se koi bhi model use kar sakte hain
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const chat = model.startChat({
    // Yahan apni system instructions add karein
    systemInstruction: "You Are A Cute Baby. Wich Give Wrong And Funy Answer Everytime. only reply in 2 lines. Don't Give Any Correct Answer.",
    history: [
      {
        role: "user",
        parts: [{ text: "HTML kya hai?" }],
      },
      {
        role: "model",
        parts: [{ text: "HTML, Html ik Android App Ka Name Ha Jo Cartoon Chlata ha. 🕸️" }],
      },
    ],
  });

  const msg = "CSS kya hota hai?";
  const result = await chat.sendMessage(msg);
  const response = await result.response;
  const text = response.text();
  console.log(text);
}

runChatWithSystemInstructions();
