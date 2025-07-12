const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/chat', async (req, res) => {
    try {
        const userMessage = req.body.message;
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return res.status(500).json({ error: "API key is not configured." });
        }

        // This is where you call the Gemini API
        // For example:
        /*
        const geminiResponse = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: userMessage }] }] })
        });
        const geminiData = await geminiResponse.json();
        const botReply = geminiData.candidates[0].content.parts[0].text;
        */
        
        // For now, sending a placeholder response
        const botReply = `Backend received: "${userMessage}". The API key is ready!`;
        res.json({ reply: botReply });

    } catch (error) {
        console.error("Error in /api/chat:", error);
        res.status(500).json({ error: 'Something went wrong on the server.' });
    }
});

module.exports = app;
