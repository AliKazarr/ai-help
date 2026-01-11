import express from "express";
import OpenAI from "openai";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

console.log("API KEY:", process.env.OPENAI_API_KEY ? "OK" : "NOT FOUND");

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

let chatHistory = [];

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    chatHistory.push({ role: "user", content: message });

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Doğal bir yapay zeka gibi konuş." },
        ...chatHistory,
      ],
    });

    const aiMessage = response.choices[0].message.content;

    chatHistory.push({ role: "assistant", content: aiMessage });

    res.json({ reply: aiMessage });
  } catch (error) {
    console.error("OpenAI HATASI:", error);
    res.status(500).json({ reply: "API HATASI" });
  }
});

app.listen(5000, () => console.log("Server çalışıyor: 5000"));
