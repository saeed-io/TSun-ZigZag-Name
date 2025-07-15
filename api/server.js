@@ -1,61 +1,61 @@
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

// Using dynamic import for node-fetch
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/chat', async (req, res) => {
    try {
        const userMessage = req.body.message;
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return res.status(500).json({ reply: "ADMIN: The Gemini API key is not configured on the server." });
                  }

        // --- Live Gemini API Call ---
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

        const requestBody = {
            contents: [{
                parts: [{
                    text: userMessage
                }]
            }]
        };

        const apiResponse = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody),
        });

        if (!apiResponse.ok) {
            const errorText = await apiResponse.text();
            console.error("Gemini API Error:", errorText);
            return res.status(apiResponse.status).json({ reply: "Sorry, I'm having trouble connecting to my brain right now." });
        }

        const responseData = await apiResponse.json();

        // Extract the text from the response
        const botReply = responseData.candidates[0].content.parts[0].text;

        res.json({ reply: botReply });

    } catch (error) {
        console.error("Error in /api/chat:", error);
        res.status(500).json({ reply: 'Sorry, a server error occurred.' });
    }
});

module.exports = app;
