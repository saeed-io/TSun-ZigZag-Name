document.addEventListener('DOMContentLoaded', () => {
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

    const createZigZagName = (name) => {
        nameContainer.innerHTML = '';
        name.toUpperCase().split('').forEach((char, index) => {
            const item = document.createElement('div');
            item.style.animationDelay = `${index * 0.05}s`;

            if (char.trim() === '') {
                // If character is a space, add a spacer element
                item.className = 'zigzag__space';
            } else {
                // Otherwise, create the letter
                item.className = 'zigzag__item';
                item.innerHTML = `<span><b>${char}</b></span>`;
            }
            nameContainer.appendChild(item);
        });
        lucide.createIcons();
    };

    updateBtn.addEventListener('click', () => { if (nameInput.value !== '') createZigZagName(nameInput.value); });
    nameInput.addEventListener('keyup', (e) => e.key === 'Enter' && updateBtn.click());
    changelogBtn.addEventListener('click', () => modalOverlay.classList.remove('hidden'));
    closeModalBtn.addEventListener('click', () => modalOverlay.classList.add('hidden'));
    modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) modalOverlay.classList.add('hidden'); });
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
        chatbotWindow.style.left = `${e.clientX - offset.x}px`;
        chatbotWindow.style.top = `${e.clientY - offset.y}px`;
    });
    document.addEventListener('mouseup', () => { isDragging = false; chatbotHeader.style.cursor = 'grab'; });

    const handleSendMessage = async () => {
        const userMessage = chatbotInput.value.trim();
        if (userMessage === '') return;
        appendMessage(userMessage, 'user-message');
        chatbotInput.value = '';
        appendMessage("...", 'bot-message loading'); // Typing indicator
        const botResponse = await getBotResponse(userMessage);
        const loadingMessage = chatbotBody.querySelector('.loading');
        if (loadingMessage) loadingMessage.remove();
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
            const data = await response.json();
            return data.reply;
        } catch (error) {
            return "Sorry, there was an error connecting to the server.";
        }
    }

    createZigZagName('TSun Studio');
});
