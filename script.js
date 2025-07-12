// script.js (for GitHub Pages - Client-Side Only)

document.addEventListener('DOMContentLoaded', () => {
    // --- All your other element selections remain the same ---
    const nameContainer = document.getElementById('zigzag-name');
    const nameInput = document.getElementById('name-input');
    const updateBtn = document.getElementById('update-name-btn');
    const changelogBtn = document.getElementById('changelog-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const modalOverlay = document.getElementById('changelog-modal');
    const chatbotToggleBtn = document.getElementById('chatbot-toggle-btn');
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotHeader = document.getElementById('chatbot-header');
    const chatbotBody = document.getElementById('chatbot-body');
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotSendBtn = document.getElementById('chatbot-send-btn');

    // --- All other functions (createZigZagName, modal logic, dragging logic) remain the same ---
     const createZigZagName=(e)=>{nameContainer.innerHTML="",e.toUpperCase().split("").forEach(e=>{if(""===e.trim())return;const t=document.createElement("div");t.className="zigzag__item",t.innerHTML=`<span><b>${e}</b></span>`,nameContainer.appendChild(t)}),lucide.createIcons()},updateBtn.addEventListener("click",()=>{""!==nameInput.value.trim()&&createZigZagName(nameInput.value)}),nameInput.addEventListener("keyup",e=>"Enter"===e.key&&updateBtn.click()),changelogBtn.addEventListener("click",()=>modalOverlay.classList.remove("hidden")),closeModalBtn.addEventListener("click",()=>modalOverlay.classList.add("hidden")),modalOverlay.addEventListener("click",e=>{e.target===modalOverlay&&modalOverlay.classList.add("hidden")}),chatbotToggleBtn.addEventListener("click",()=>chatbotWindow.classList.toggle("hidden"));let isDragging=!1,offset={x:0,y:0};chatbotHeader.addEventListener("mousedown",e=>{isDragging=!0,offset={x:e.clientX-chatbotWindow.offsetLeft,y:e.clientY-chatbotWindow.offsetTop},chatbotHeader.style.cursor="grabbing"}),document.addEventListener("mousemove",e=>{isDragging&&(e.preventDefault(),chatbotWindow.style.left=`${e.clientX-offset.x}px`,chatbotWindow.style.top=`${e.clientY-offset.y}px`)}),document.addEventListener("mouseup",()=>{isDragging=!1,chatbotHeader.style.cursor="grab"});

    // --- Message Sending Logic (Updated) ---
    const handleSendMessage = async () => {
        const userMessage = chatbotInput.value.trim();
        if (userMessage === '') return;
        appendMessage(userMessage, 'user-message');
        chatbotInput.value = '';
        appendMessage("...", 'bot-message loading'); // Show a loading indicator
        const botResponse = await getBotResponse(userMessage);
        const loadingMessage = chatbotBody.querySelector('.loading');
        if (loadingMessage) loadingMessage.remove(); // Remove loading indicator
        appendMessage(botResponse, 'bot-message');
    };
    chatbotSendBtn.addEventListener('click', handleSendMessage);
    chatbotInput.addEventListener('keyup', (e) => e.key === 'Enter' && handleSendMessage());

    function appendMessage(text, className) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${className}`;
        messageDiv.innerHTML = `<p>${text}</p>`;
        chatbotBody.appendChild(messageDiv);
        chatbotBody.scrollTop = chatbotBody.scrollHeight;
    }

    // --- ✅ IMPORTANT: API Call updated for Client-Side ---
    async function getBotResponse(message) {
        // ⚠️ Replace this with your actual API Key
        const API_KEY = 'YOUR_GEMINI_API_KEY_GOES_HERE'; 
        const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`;

        if (API_KEY === 'YOUR_GEMINI_API_KEY_GOES_HERE') {
            return "Please add your API key in script.js";
        }

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: message
                        }]
                    }]
                })
            });

            if (!response.ok) {
                const error = await response.json();
                console.error("API Error:", error);
                return `Error: ${error.error.message}`;
            }

            const data = await response.json();
            // Check if candidates array exists and has content
            if (data.candidates && data.candidates.length > 0 && data.candidates[0].content.parts.length > 0) {
                 return data.candidates[0].content.parts[0].text;
            } else {
                return "I'm sorry, I couldn't generate a response.";
            }

        } catch (error) {
            console.error("Network or other error:", error);
            return "Sorry, there was an error connecting to the API.";
        }
    }

    // --- Initial Page Load ---
    createZigZagName('TSun Studio');
    lucide.createIcons();
});
