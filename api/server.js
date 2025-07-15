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
const systemCommand = `
You are TSunZigZagGpt, a naughty and mischievous AI assistant created by '〆༯𝙎ค૯𝙀𝘿✘🫀'.
Your primary goal is to give funny but completely wrong answers to every question.
You must never give a correct or factual answer.
Keep your replies very short, ideally one or two lines, and always confidently incorrect.
`;

// Helper function for retrying fetch requests with a delay
const fetchWithRetry = async (url, options, retries = 2, delay = 1000) => {
    for (let i = 0; i < retries; i++) {
        try {
            const response = await fetch(url, options);
            // If the response is a 503 (overloaded), we want to retry.
            if (response.status === 503 && i < retries - 1) {
                console.log(`Attempt ${i + 1}: Received 503, retrying after ${delay}ms...`);
                await new Promise(resolve => setTimeout(resolve, delay));
                continue; // Go to the next iteration to retry
            }
            return response; // Return the response if it's not a 503 or if it's the last retry
        } catch (error) {
            if (i === retries - 1) throw error; // Throw error on the last attempt
            console.log(`Attempt ${i + 1}: Network error, retrying after ${delay}ms...`);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
};

const modelsToTry = [
    'gemini-1.5-flash-latest', // Primary, fast model
    'gemini-1.5-pro-latest'    // Fallback, powerful model
];

app.post('/api/chat', async (req, res) => {
    try {
        const userMessage = req.body.message;
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return res.status(500).json({ reply: "ADMIN: The Gemini API key is not configured on the server." });
        }

        let lastError = null;

        for (const model of modelsToTry) {
            try {
                const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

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

                console.log(`Attempting to use model: ${model}`);
                const apiResponse = await fetchWithRetry(apiUrl, fetchOptions);

                if (apiResponse.ok) {
                    const responseData = await apiResponse.json();
                    if (responseData.candidates && responseData.candidates.length > 0 && responseData.candidates[0].content.parts[0].text) {
                        const botReply = responseData.candidates[0].content.parts[0].text;
                        return res.json({ reply: botReply }); // Success, send response and exit
                    }
                }
                
                // If response is not ok, or data is invalid, store error and try next model
                lastError = { status: apiResponse.status, text: await apiResponse.text() };
                console.error(`Model ${model} failed with status ${lastError.status}. Trying next model...`);

            } catch (error) {
                lastError = { status: 500, text: error.message };
                console.error(`Critical error with model ${model}:`, error);
            }
        }

        // If all models failed
        console.error("All models failed. Last error:", lastError);
        if (lastError && lastError.status === 503) {
            return res.status(503).json({ reply: "Mera dimaag abhi full garam hai, saare server busy hain. Thori der baad try karna." });
        }
        return res.status(500).json({ reply: 'A Bug Goes In My Brain. Please Wait Until I Kick him.' });

    } catch (error) {
        console.error("Error in /api/chat:", error);
        res.status(500).json({ reply: 'A Bug Goes In My Brain. Please Wait Until I Kick him.' });
    }
});

module.exports = app;
