const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

// This line loads your .env file variables
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// This is the endpoint your front-end will call
app.post('/api/chat', async (req, res) => {
    try {
        const userMessage = req.body.message;
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return res.status(500).json({ error: "Server Error: API key is not configured in Vercel." });
        }

        // ---
        // This is where you would normally call the real Gemini API.
        // For now, we will send the success message you requested.
        // ---
        
        const botReply = `Backend received: "${userMessage}". The API key is ready!`;

        // Send the successful reply back to the front-end
        res.json({ reply: botReply });

    } catch (error) {
        console.error("Error in /api/chat:", error);
        res.status(500).json({ error: 'The server encountered an unhandled error.' });
    }
});

// This makes the file work with Vercel's serverless environment
module.exports = app;
