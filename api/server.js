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

// Helper function for retrying fetch requests with a delay
const fetchWithRetry = async (url, options, retries = 3, delay = 1000) => {
    for (let i = 0; i < retries; i++) {
        try {
            const response = await fetch(url, options);
            // If the response is a 503, we want to retry.
            if (response.status === 503 && i < retries - 1) {
                console.log(`Attempt ${i + 1}: Received 503, retrying after ${delay}ms...`);
                await new Promise(resolve => setTimeout(resolve, delay));
                continue; // Go to the next iteration to retry
            }
            return response; // Return the response if it's not a 503 or if it's the last retry
        } catch (error) {
            // This catches network errors. We'll throw it on the last attempt.
            if (i === retries - 1) throw error;
            console.log(`Attempt ${i + 1}: Network error, retrying after ${delay}ms...`);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
};


app.post('/api/chat', async (req, res) => {
    try {
        const userMessage = req.body.message;
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return res.status(500).json({ reply: "ADMIN: The Gemini API key is not configured on the server." });
        }

        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

        const requestBody = {
            contents: [{
                parts: [{ text: userMessage }]
            }],
            systemInstruction: {
                parts: [{ text: systemCommand }]
            }
        };

        const fetchOptions = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(requestBody),
        };

        // Using the new fetchWithRetry function
        const apiResponse = await fetchWithRetry(apiUrl, fetchOptions);

        if (!apiResponse.ok) {
            const errorText = await apiResponse.text();
            console.error(`Gemini API Error (Status: ${apiResponse.status}):`, errorText);
            // Provide a more specific error message for overload
            if (apiResponse.status === 503) {
                 return res.status(503).json({ reply: "My brain is a bit overloaded. Please try again in a moment." });
            }
            return res.status(apiResponse.status).json({ reply: "A Bug Goes In My Brain. Please Wait Until I Kick him." });
        }

        const responseData = await apiResponse.json();
        
        if (!responseData.candidates || responseData.candidates.length === 0 || !responseData.candidates[0].content.parts[0].text) {
             console.error("Invalid response structure from Gemini API:", responseData);
             return res.status(500).json({ reply: "A Bug Goes In My Brain. Please Wait Until I Kick him." });
        }
        
        const botReply = responseData.candidates[0].content.parts[0].text;

        res.json({ reply: botReply });

    } catch (error) {
        console.error("Error in /api/chat:", error);
        res.status(500).json({ reply: 'A Bug Goes In My Brain. Please Wait Until I Kick him.' });
    }
});

module.exports = app;
