// api/server.js

const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

// Load environment variables from .env file
dotenv.config();

const app = express();
app.use(cors()); // Allow requests from your front-end
app.use(express.json()); // Allow server to read JSON data

// This is your new API endpoint
app.post('/api/chat', async (req, res) => {
    try {
        const userMessage = req.body.message;

        // Securely get the API key from environment variables
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return res.status(500).json({ error: "API key is not configured." });
        }

        // Here, you would make the actual call to the Google Gemini API
        // using the 'apiKey' and 'userMessage'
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

        // For now, we'll send a placeholder response
        const botReply = `Backend received your message: "${userMessage}". The API key is ready to be used!`;

        res.json({ reply: botReply });

    } catch (error) {
        console.error("Error in /api/chat:", error);
        res.status(500).json({ error: 'Something went wrong on the server.' });
    }
});

// Start the server (for local testing)
// Vercel will handle this automatically when deployed
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app; // Export for Vercel
