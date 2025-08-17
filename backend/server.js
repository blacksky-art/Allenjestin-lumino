import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
const port = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Gemini Client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Routes
app.post("/api/summarize", async (req, res) => {
  try {
    const { transcript, prompt } = req.body;

    if (!transcript || !prompt) {
      return res.status(400).json({ error: "Transcript and prompt are required" });
    }

    // Load Gemini model
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Send transcript + prompt
    const result = await model.generateContent([
      `Transcript:\n${transcript}\n\nInstruction: ${prompt}`,
    ]);

    const summary = result.response.text();
    res.json({ summary });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(port, () => {
  console.log(`✅ Gemini backend running on http://localhost:${port}`);
});
