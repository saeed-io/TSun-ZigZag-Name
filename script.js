document.addEventListener('DOMContentLoaded', () => {
  // ==================== DOM Elements ====================
  const nameContainer = document.getElementById('zigzag-name');
  const nameInput = document.getElementById('name-input');
  const charCount = document.getElementById('char-count');
  const updateBtn = document.getElementById('update-name-btn');
  const copyBtn = document.getElementById('copy-name-btn');
  const shareBtn = document.getElementById('share-name-btn');
  const downloadBtn = document.getElementById('download-btn');
  const effectChips = document.querySelectorAll('.effect-chip');
  const effectNameEl = document.getElementById('effect-name');
  const prevEffectBtn = document.getElementById('prev-effect-btn');
  const nextEffectBtn = document.getElementById('next-effect-btn');
  const changelogBtn = document.getElementById('changelog-btn');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const modalOverlay = document.getElementById('changelog-modal');
  const chatbotToggleBtn = document.getElementById('chatbot-toggle-btn');
  const chatbotWindow = document.getElementById('chatbot-window');
  const chatbotHeader = document.getElementById('chatbot-header');
  const chatbotBody = document.getElementById('chatbot-body');
  const chatbotInput = document.getElementById('chatbot-input');
  const chatbotSendBtn = document.getElementById('chatbot-send-btn');
  const chatbotCloseBtn = document.getElementById('chatbot-close-btn');
  const clearChatBtn = document.getElementById('clear-chat-btn');
  const historyBtn = document.getElementById('history-btn');
  const historyPanel = document.getElementById('history-panel');
  const closeHistoryBtn = document.getElementById('close-history-btn');
  const historyList = document.getElementById('history-list');
  const settingsBtn = document.getElementById('settings-btn');
  const settingsPanel = document.getElementById('settings-panel');
  const closeSettingsBtn = document.getElementById('close-settings-btn');
  const clearHistoryBtn = document.getElementById('clear-history-btn');
  const resetSettingsBtn = document.getElementById('reset-settings-btn');
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');

  // Settings inputs
  const primaryColorInput = document.getElementById('primary-color');
  const primaryColorSettings = document.getElementById('primary-color-settings');
  const bgThemeInput = document.getElementById('bg-theme');
  const bgThemeSettings = document.getElementById('bg-theme-settings');
  const glassIntensityInput = document.getElementById('glass-intensity');
  const glassIntensitySettings = document.getElementById('glass-intensity-settings');
  const animSpeedInput = document.getElementById('anim-speed');
  const animSpeedSettings = document.getElementById('anim-speed-settings');
  const fontSizeInput = document.getElementById('font-size');
  const fontSizeSettings = document.getElementById('font-size-settings');

  // ==================== State ====================
  const effects = ['default', 'pulse', 'shake', 'flip', 'glow', 'wave', 'bounce', 'float', 'neon', 'matrix'];
  let currentEffectIndex = 0;
  let isDragging = false;
  let dragOffset = { x: 0, y: 0 };
  let nameHistory = JSON.parse(localStorage.getItem('zigzagHistory') || '[]');
  let settings = JSON.parse(localStorage.getItem('zigzagSettings') || 'null') || {
    primaryColor: '#00ff99',
    bgTheme: 'gradient',
    glassIntensity: 'normal',
    animSpeed: 'normal',
    fontSize: 'medium'
  };

  // ==================== Initialization ====================
  function init() {
    applySettings();
    createZigZagName('TSun Studio');
    renderHistory();
    setupEventListeners();
    setupKeyboardShortcuts();
  }

  // ==================== ZigZag Name Generation ====================
  function createZigZagName(name) {
    nameContainer.innerHTML = '';
    const upperName = name.toUpperCase();
    
    upperName.split('').forEach((char, index) => {
      const item = document.createElement('div');
      item.style.animationDelay = `${index * 0.05}s`;

      if (char.trim() === '') {
        item.className = 'zigzag__space';
      } else {
        item.className = 'zigzag__item';
        item.innerHTML = `<span><b>${char}</b></span>`;
      }
      nameContainer.appendChild(item);
    });

    // Re-apply current effect
    applyEffect(currentEffectIndex);
  }

  // ==================== Effects System ====================
  function applyEffect(index) {
    nameContainer.classList.remove(`effect-${effects[currentEffectIndex]}`);
    currentEffectIndex = index;
    const effect = effects[currentEffectIndex];
    
    if (effect !== 'default') {
      nameContainer.classList.add(`effect-${effect}`);
    }
    
    effectNameEl.textContent = effect.charAt(0).toUpperCase() + effect.slice(1);
    
    effectChips.forEach(chip => {
      chip.classList.toggle('active', chip.dataset.effect === effect);
    });

    if (effect !== 'default') {
      nameContainer.offsetHeight;
    }
  }

  function cycleEffect(direction) {
    let newIndex = currentEffectIndex + direction;
    if (newIndex < 0) newIndex = effects.length - 1;
    if (newIndex >= effects.length) newIndex = 0;
    applyEffect(newIndex);
  }

  // ==================== Name History ====================
  function saveToHistory(name) {
    const entry = {
      name: name,
      date: new Date().toISOString(),
      effect: effects[currentEffectIndex]
    };
    
    // Remove duplicates
    nameHistory = nameHistory.filter(h => h.name.toLowerCase() !== name.toLowerCase());
    nameHistory.unshift(entry);
    
    // Keep only last 20
    if (nameHistory.length > 20) nameHistory = nameHistory.slice(0, 20);
    
    localStorage.setItem('zigzagHistory', JSON.stringify(nameHistory));
    renderHistory();
  }

  function renderHistory() {
    if (nameHistory.length === 0) {
      historyList.innerHTML = '<p class="empty-state">No names generated yet. Create your first ZigZag name!</p>';
      return;
    }

    historyList.innerHTML = nameHistory.map((entry, index) => {
      const date = new Date(entry.date);
      const dateStr = date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      return `
        <div class="history-item" data-name="${entry.name}" data-effect="${entry.effect}" data-index="${index}">
          <span class="history-name">${entry.name}</span>
          <span class="history-date">${dateStr}</span>
        </div>
      `;
    }).join('');

    // Add click handlers
    historyList.querySelectorAll('.history-item').forEach(item => {
      item.addEventListener('click', () => {
        const name = item.dataset.name;
        const effect = item.dataset.effect;
        const effectIndex = effects.indexOf(effect);
        
        nameInput.value = name;
        charCount.textContent = `${name.length}/15`;
        createZigZagName(name);
        if (effectIndex !== -1) applyEffect(effectIndex);
        saveToHistory(name);
        showToast(`Loaded: ${name}`);
      });
    });
  }

  function clearHistory() {
    if (confirm('Clear all name history?')) {
      nameHistory = [];
      localStorage.removeItem('zigzagHistory');
      renderHistory();
      showToast('History cleared');
    }
  }

  // ==================== Settings ====================
  function applySettings() {
    // Primary color
    document.documentElement.style.setProperty('--primary', settings.primaryColor);
    document.documentElement.style.setProperty('--primary-rgb', hexToRgb(settings.primaryColor));
    primaryColorInput.value = settings.primaryColor;
    primaryColorSettings.value = settings.primaryColor;

    // Background theme
    document.body.classList.remove('theme-dark', 'theme-animated');
    if (settings.bgTheme === 'dark') {
      document.body.classList.add('theme-dark');
    } else if (settings.bgTheme === 'animated') {
      document.body.classList.add('theme-animated');
    }
    bgThemeInput.value = settings.bgTheme;
    bgThemeSettings.value = settings.bgTheme;

    // Glass intensity
    document.body.classList.remove('glass-light', 'glass-heavy');
    if (settings.glassIntensity === 'light') {
      document.body.classList.add('glass-light');
    } else if (settings.glassIntensity === 'heavy') {
      document.body.classList.add('glass-heavy');
    }
    glassIntensityInput.value = settings.glassIntensity;
    glassIntensitySettings.value = settings.glassIntensity;

    // Animation speed
    document.body.classList.remove('speed-slow', 'speed-fast');
    if (settings.animSpeed === 'slow') {
      document.body.classList.add('speed-slow');
    } else if (settings.animSpeed === 'fast') {
      document.body.classList.add('speed-fast');
    }
    animSpeedInput.value = settings.animSpeed;
    animSpeedSettings.value = settings.animSpeed;

    // Font size
    document.body.classList.remove('font-small', 'font-large');
    if (settings.fontSize === 'small') {
      document.body.classList.add('font-small');
    } else if (settings.fontSize === 'large') {
      document.body.classList.add('font-large');
    }
    if (fontSizeInput) fontSizeInput.value = settings.fontSize;
    if (fontSizeSettings) fontSizeSettings.value = settings.fontSize;
  }

  function saveSettings() {
    settings = {
      primaryColor: primaryColorInput.value,
      bgTheme: bgThemeInput.value,
      glassIntensity: glassIntensityInput.value,
      animSpeed: animSpeedInput.value,
      fontSize: fontSizeInput ? fontSizeInput.value : 'medium'
    };
    localStorage.setItem('zigzagSettings', JSON.stringify(settings));
    applySettings();
  }

  function resetSettings() {
    if (confirm('Reset all settings to defaults?')) {
      settings = {
        primaryColor: '#00ff99',
        bgTheme: 'gradient',
        glassIntensity: 'normal',
        animSpeed: 'normal',
        fontSize: 'medium'
      };
      localStorage.setItem('zigzagSettings', JSON.stringify(settings));
      applySettings();
      showToast('Settings reset');
    }
  }

  function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result 
      ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
      : '0, 255, 153';
  }

  // ==================== Chatbot ====================
  async function handleSendMessage() {
    const userMessage = chatbotInput.value.trim();
    if (userMessage === '') return;

    addChatMessage(userMessage, 'user-message');
    chatbotInput.value = '';

    // Show typing indicator
    const loadingId = addLoadingIndicator();

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMessage })
      });
      
      const data = await response.json();
      
      // Remove loading indicator
      removeLoadingIndicator(loadingId);
      
      if (data.reply) {
        addChatMessage(data.reply, 'bot-message');
      } else {
        addChatMessage('Sorry, I could not process that request.', 'bot-message');
      }
    } catch (error) {
      removeLoadingIndicator(loadingId);
      addChatMessage('Connection error. Please try again.', 'bot-message');
    }
  }

  function addChatMessage(text, className) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${className}`;
    
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    messageDiv.innerHTML = `
      <p>${escapeHtml(text)}</p>
      <span class="message-time">${time}</span>
    `;
    
    chatbotBody.appendChild(messageDiv);
    chatbotBody.scrollTop = chatbotBody.scrollHeight;
  }

  function addLoadingIndicator() {
    const id = 'loading-' + Date.now();
    const messageDiv = document.createElement('div');
    messageDiv.id = id;
    messageDiv.className = 'message bot-message loading';
    messageDiv.innerHTML = `
      <div class="typing-indicator">
        <span></span>
        <span></span>
        <span></span>
      </div>
    `;
    chatbotBody.appendChild(messageDiv);
    chatbotBody.scrollTop = chatbotBody.scrollHeight;
    return id;
  }

  function removeLoadingIndicator(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
  }

  function clearChat() {
    chatbotBody.innerHTML = `
      <div class="welcome-message">
        <p>Chat cleared. How can I help you?</p>
        <span class="msg-time">Just now</span>
      </div>
    `;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // ==================== Actions ====================
  async function copyToClipboard() {
    const name = nameInput.value.trim();
    if (!name) {
      showToast('Please enter a name first');
      return;
    }
    
    try {
      await navigator.clipboard.writeText(name.toUpperCase());
      showToast('Copied to clipboard!');
    } catch (err) {
      showToast('Failed to copy');
    }
  }

  async function shareName() {
    const name = nameInput.value.trim();
    if (!name) {
      showToast('Please enter a name first');
      return;
    }

    const shareData = {
      title: 'ZigZag Name',
      text: `Check out my ZigZag name: ${name.toUpperCase()}`
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${name.toUpperCase()} - Created with ZigZag Studio`);
        showToast('Link copied to clipboard!');
      }
    } catch (err) {
      // User cancelled or error
    }
  }

  function exportAsImage() {
    const name = nameInput.value.trim();
    if (!name) {
      showToast('Please enter a name first');
      return;
    }

    // Create a canvas-based export
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const size = 800;
    canvas.width = size;
    canvas.height = size;

    // Background
    ctx.fillStyle = '#0a0a0f';
    ctx.fillRect(0, 0, size, size);

    // Draw gradient orbs
    const gradient = ctx.createRadialGradient(size * 0.3, size * 0.3, 0, size * 0.3, size * 0.3, size * 0.5);
    gradient.addColorStop(0, 'rgba(0, 255, 153, 0.15)');
    gradient.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);

    const gradient2 = ctx.createRadialGradient(size * 0.7, size * 0.7, 0, size * 0.7, size * 0.7, size * 0.5);
    gradient2.addColorStop(0, 'rgba(99, 102, 241, 0.15)');
    gradient2.addColorStop(1, 'transparent');
    ctx.fillStyle = gradient2;
    ctx.fillRect(0, 0, size, size);

    // Draw characters
    const chars = name.toUpperCase().split('');
    const cellSize = 90;
    const gap = 20;
    const startX = (size - (chars.length * (cellSize + gap))) / 2 + cellSize / 2;
    const centerY = size / 2;

    ctx.font = 'bold 36px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    chars.forEach((char, i) => {
      if (char === ' ') return;
      
      const x = startX + i * (cellSize + gap);
      
      ctx.save();
      ctx.translate(x, centerY);
      ctx.rotate(-45 * Math.PI / 180);
      
      // Card background
      ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
      ctx.lineWidth = 1;
      roundRect(ctx, -cellSize/2 + 4, -cellSize/2 + 4, cellSize - 8, cellSize - 8, 10);
      ctx.fill();
      ctx.stroke();
      
      // Character
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = 'rgba(0, 255, 153, 0.5)';
      ctx.shadowBlur = 15;
      ctx.fillText(char, 0, 0);
      ctx.shadowBlur = 0;
      
      ctx.restore();
    });

    // Watermark
    ctx.font = '16px Inter, sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.textAlign = 'center';
    ctx.fillText('ZigZag Studio', size / 2, size - 30);

    // Download
    const link = document.createElement('a');
    link.download = `zigzag-${name.toLowerCase().replace(/\s+/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    
    showToast('Image exported!');
  }

  function roundRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  // ==================== UI Helpers ====================
  function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('show');
    
    setTimeout(() => {
      toast.classList.remove('show');
      toast.classList.add('hidden');
    }, 2500);
  }

  function togglePanel(panel, show) {
    if (show) {
      panel.classList.remove('hidden');
    } else {
      panel.classList.add('hidden');
    }
  }

  // ==================== Event Listeners ====================
  function setupEventListeners() {
    // Name input
    updateBtn.addEventListener('click', () => {
      const name = nameInput.value.trim();
      if (name) {
        createZigZagName(name);
        saveToHistory(name);
        showToast(`Generated: ${name.toUpperCase()}`);
      }
    });

    nameInput.addEventListener('keyup', (e) => {
      if (e.key === 'Enter') updateBtn.click();
    });

    nameInput.addEventListener('input', () => {
      charCount.textContent = `${nameInput.value.length}/15`;
    });

    // Actions
    copyBtn.addEventListener('click', copyToClipboard);
    shareBtn.addEventListener('click', shareName);
    downloadBtn.addEventListener('click', exportAsImage);

    // Effects
    effectChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const effect = chip.dataset.effect;
        const index = effects.indexOf(effect);
        applyEffect(index);
      });
    });

    prevEffectBtn.addEventListener('click', () => cycleEffect(-1));
    nextEffectBtn.addEventListener('click', () => cycleEffect(1));

    // Modal
    changelogBtn.addEventListener('click', () => togglePanel(modalOverlay, true));
    closeModalBtn.addEventListener('click', () => togglePanel(modalOverlay, false));
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) togglePanel(modalOverlay, false);
    });

    // History Panel
    historyBtn.addEventListener('click', () => {
      togglePanel(historyPanel, !historyPanel.classList.contains('hidden'));
      if (!historyPanel.classList.contains('hidden')) {
        settingsPanel.classList.add('hidden');
        chatbotWindow.classList.add('hidden');
      }
    });
    closeHistoryBtn.addEventListener('click', () => togglePanel(historyPanel, false));

    // Settings Panel
    settingsBtn.addEventListener('click', () => {
      togglePanel(settingsPanel, !settingsPanel.classList.contains('hidden'));
      if (!settingsPanel.classList.contains('hidden')) {
        historyPanel.classList.add('hidden');
        chatbotWindow.classList.add('hidden');
      }
    });
    closeSettingsBtn.addEventListener('click', () => togglePanel(settingsPanel, false));

    // Settings inputs
    primaryColorInput.addEventListener('input', saveSettings);
    primaryColorSettings.addEventListener('input', (e) => {
      primaryColorInput.value = e.target.value;
      saveSettings();
    });
    bgThemeInput.addEventListener('change', saveSettings);
    bgThemeSettings.addEventListener('change', (e) => {
      bgThemeInput.value = e.target.value;
      saveSettings();
    });
    glassIntensityInput.addEventListener('change', saveSettings);
    glassIntensitySettings.addEventListener('change', (e) => {
      glassIntensityInput.value = e.target.value;
      saveSettings();
    });
    animSpeedInput.addEventListener('change', saveSettings);
    animSpeedSettings.addEventListener('change', (e) => {
      animSpeedInput.value = e.target.value;
      saveSettings();
    });
    if (fontSizeInput) {
      fontSizeInput.addEventListener('change', saveSettings);
    }
    if (fontSizeSettings) {
      fontSizeSettings.addEventListener('change', (e) => {
        fontSizeInput.value = e.target.value;
        saveSettings();
      });
    }

    clearHistoryBtn.addEventListener('click', clearHistory);
    resetSettingsBtn.addEventListener('click', resetSettings);

    // Chatbot
    chatbotToggleBtn.addEventListener('click', () => {
      chatbotWindow.classList.toggle('hidden');
      if (!chatbotWindow.classList.contains('hidden')) {
        historyPanel.classList.add('hidden');
        settingsPanel.classList.add('hidden');
        chatbotWindow.style.left = '';
        chatbotWindow.style.top = '';
        chatbotWindow.style.right = '30px';
      }
    });

    chatbotCloseBtn.addEventListener('click', () => chatbotWindow.classList.add('hidden'));
    clearChatBtn.addEventListener('click', clearChat);

    chatbotSendBtn.addEventListener('click', handleSendMessage);
    chatbotInput.addEventListener('keyup', (e) => {
      if (e.key === 'Enter') handleSendMessage();
    });

    // Dragging
    chatbotHeader.addEventListener('mousedown', (e) => {
      isDragging = true;
      dragOffset = {
        x: e.clientX - chatbotWindow.offsetLeft,
        y: e.clientY - chatbotWindow.offsetTop
      };
      chatbotHeader.style.cursor = 'grabbing';
      chatbotWindow.style.right = 'auto';
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
      chatbotWindow.style.left = `${e.clientX - dragOffset.x}px`;
      chatbotWindow.style.top = `${e.clientY - dragOffset.y}px`;
    });

    document.addEventListener('mouseup', () => {
      isDragging = false;
      chatbotHeader.style.cursor = 'grab';
    });

    // Touch support for mobile
    chatbotHeader.addEventListener('touchstart', (e) => {
      isDragging = true;
      const touch = e.touches[0];
      dragOffset = {
        x: touch.clientX - chatbotWindow.offsetLeft,
        y: touch.clientY - chatbotWindow.offsetTop
      };
      chatbotWindow.style.right = 'auto';
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      const touch = e.touches[0];
      chatbotWindow.style.left = `${touch.clientX - dragOffset.x}px`;
      chatbotWindow.style.top = `${touch.clientY - dragOffset.y}px`;
    }, { passive: true });

    document.addEventListener('touchend', () => {
      isDragging = false;
    });
  }

  // ==================== Keyboard Shortcuts ====================
  function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      // Escape to close panels
      if (e.key === 'Escape') {
        modalOverlay.classList.add('hidden');
        historyPanel.classList.add('hidden');
        settingsPanel.classList.add('hidden');
        chatbotWindow.classList.add('hidden');
      }
      
      // Ctrl+Enter to generate name
      if (e.ctrlKey && e.key === 'Enter') {
        updateBtn.click();
      }
      
      // Ctrl+Shift+C to copy
      if (e.ctrlKey && e.shiftKey && e.key === 'C') {
        copyToClipboard();
      }
    });
  }

  // ==================== Start ====================
  init();
});
