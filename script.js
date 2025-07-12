document.addEventListener('DOMContentLoaded', () => {
    // --- Element Selections ---
    const nameContainer = document.getElementById('zigzag-name');
    const nameInput = document.getElementById('name-input');
    const updateBtn = document.getElementById('update-name-btn');
    const changelogBtn = document.getElementById('changelog-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const modalOverlay = document.getElementById('changelog-modal');

    // --- Core Function ---
    const createZigZagName = (name) => {
        // Clear any previous name
        nameContainer.innerHTML = '';
        
        // Create an array of letters from the name
        const nameArray = name.toUpperCase().split('');
        
        // Create a zigzag item for each letter
        nameArray.forEach((letter) => {
            // Skip empty spaces
            if (letter.trim() === '') return; 
            
            const item = document.createElement('div');
            item.className = 'zigzag__item';
            
            const span = document.createElement('span');
            const bold = document.createElement('b');
            bold.textContent = letter;
            
            span.appendChild(bold);
            item.appendChild(span);
            nameContainer.appendChild(item);
        });

        // Re-initialize Lucide icons if any were added dynamically (good practice)
        lucide.createIcons();
    };

    // --- Event Listeners ---
    // Update name when "ZigZag It!" button is clicked
    updateBtn.addEventListener('click', () => {
        if (nameInput.value.trim() !== '') {
            createZigZagName(nameInput.value);
        }
    });

    // Also update name when Enter is pressed in the input field
    nameInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            updateBtn.click();
        }
    });

    // Show/Hide Changelog Modal
    changelogBtn.addEventListener('click', () => {
        modalOverlay.classList.remove('hidden');
    });

    closeModalBtn.addEventListener('click', () => {
        modalOverlay.classList.add('hidden');
    });

    // Close modal if user clicks on the background overlay
    modalOverlay.addEventListener('click', (event) => {
        if (event.target === modalOverlay) {
            modalOverlay.classList.add('hidden');
        }
    });

    // --- Initial Page Load ---
    // Display the default name when the page first loads
    createZigZagName('TSun Studio');
    // Initialize all Lucide icons on the page
    lucide.createIcons();
});
