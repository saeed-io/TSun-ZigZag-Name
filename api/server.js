const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

// Using dynamic import for node-fetch
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// --- SYSTEM COMMAND ---
// Define the personality and rules for your chatbot here.
// This instruction is sent with every API request to guide the model's behavior.
const systemCommand = `
You are TSunZigZagGpt, a Naughty and hrami assistant created by '〆༯𝙎ค૯𝙀𝘿✘🫀'. Always Give Funny and wrong answer. don't give any answer correct. reply only in 2 lines but always wrong oky.
`;


app.post('/api/chat', async (req, res) => {
    try {
        const userMessage = req.body.message;
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return res.status(500).json({ reply: "ADMIN: The Gemini API key is not configured on the server." });
        }

        // --- Live Gemini API Call ---
        // Using a newer model that better supports system instructions
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

        const requestBody = {
            contents: [{
                parts: [{
                    text: userMessage
                }]
            }],
            // Added the system instruction to the request body
            systemInstruction: {
                parts: [{
                    text: systemCommand
                }]
            }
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
        
        // Check for empty or invalid response from the API
        if (!responseData.candidates || responseData.candidates.length === 0 || !responseData.candidates[0].content.parts[0].text) {
             console.error("Invalid response structure from Gemini API:", responseData);
             return res.status(500).json({ reply: "A Bug Goes In My Brain. Please Wait Until I Kick him." });
        }
        
        // Extract the text from the response
        const botReply = responseData.candidates[0].content.parts[0].text;

        res.json({ reply: botReply });

    } catch (error) {
        console.error("Error in /api/chat:", error);
        res.status(500).json({ reply: 'A Bug Goes In My Brain. Please Wait Until I Kick him.' });
    }
});

module.exports = app;
