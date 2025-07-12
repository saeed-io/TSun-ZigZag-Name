document.addEventListener('DOMContentLoaded', () => {
    // --- Element Selections for ZigZag Name & Modal ---
    const nameContainer = document.getElementById('zigzag-name');
    const nameInput = document.getElementById('name-input');
    const updateBtn = document.getElementById('update-name-btn');
    const changelogBtn = document.getElementById('changelog-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const modalOverlay = document.getElementById('changelog-modal');

    // --- Element Selections for Chatbot ---
    const chatbotToggleBtn = document.getElementById('chatbot-toggle-btn');
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotHeader = document.getElementById('chatbot-header');
    const chatbotBody = document.getElementById('chatbot-body');
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotSendBtn = document.getElementById('chatbot-send-btn');

    // --- ZigZag Name Logic ---
    const createZigZagName = (name) => {
        nameContainer.innerHTML = '';
        name.toUpperCase().split('').forEach((letter, index) => {
            if (letter.trim() === '') return;
            const item = document.createElement('div');
            item.className = 'zigzag__item';
            item.style.animationDelay = `${index * 0.05}s`;
            item.innerHTML = `<span><b>${letter}</b></span>`;
            nameContainer.appendChild(item);
        });
        // This is important: Re-initialize Lucide icons after creating new elements
        lucide.createIcons();
    };
    updateBtn.addEventListener('click', () => { if (nameInput.value.trim() !== '') createZigZagName(nameInput.value); });
    nameInput.addEventListener('keyup', (e) => e.key === 'Enter' && updateBtn.click());

    // --- Modal Logic ---
    changelogBtn.addEventListener('click', () => modalOverlay.classList.remove('hidden'));
    closeModalBtn.addEventListener('click', () => modalOverlay.classList.add('hidden'));
    modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) modalOverlay.classList.add('hidden'); });

    // --- Chatbot Logic ---
    chatbotToggleBtn.addEventListener('click', () => chatbotWindow.classList.toggle('hidden'));

    let isDragging = false, offset = { x: 0, y: 0 };
    chatbotHeader.addEventListener('mousedown', (e) => {
        isDragging = true;
        offset = { x: e.clientX - chatbotWindow.offsetLeft, y: e.clientY - chatbotWindow.offsetTop };
        chatbotHeader.style.cursor = 'grabbing';
    });
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        let newX = e.clientX - offset.x;
        let newY = e.clientY - offset.y;
        chatbotWindow.style.left = `${newX}px`;
        chatbotWindow.style.top = `${newY}px`;
    });
    document.addEventListener('mouseup', () => { isDragging = false; chatbotHeader.style.cursor = 'grab'; });

    const handleSendMessage = async () => {
        const userMessage = chatbotInput.value.trim();
        if (userMessage === '') return;
        appendMessage(userMessage, 'user-message');
        chatbotInput.value = '';
        const botResponse = await getBotResponse(userMessage);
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

    async function getBotResponse(message) {
        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: message })
            });
            if (!response.ok) {
                const errorData = await response.json();
                return `Error from server: ${errorData.error}`;
            }
            const data = await response.json();
            return data.reply;
        } catch (error) {
            console.error("Error fetching bot response:", error);
            return "Sorry, I couldn't connect to the backend server.";
        }
    }

    // --- Initial Page Load ---
    createZigZagName('TSun Studio');
    // We already have Lucide icons in the HTML, so this re-call ensures any new ones are also rendered.
    lucide.createIcons();
});
