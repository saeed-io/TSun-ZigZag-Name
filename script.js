document.addEventListener('DOMContentLoaded', () => {
    const nameContainer = document.getElementById('zigzag-name');
    const nameInput = document.getElementById('name-input');
    const updateBtn = document.getElementById('update-name-btn');
    const changelogBtn = document.getElementById('changelog-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const modalOverlay = document.getElementById('changelog-modal');

    const createZigZagName = (name) => {
        nameContainer.innerHTML = '';
        const nameArray = name.toUpperCase().split('');
        nameArray.forEach((letter) => {
            if (letter === ' ') return; // Skip spaces
            const item = document.createElement('div');
            item.className = 'zigzag__item';
            item.innerHTML = `<span><b>${letter}</b></span>`;
            nameContainer.appendChild(item);
        });
        lucide.createIcons();
    };

    updateBtn.addEventListener('click', () => {
        if (nameInput.value.trim() !== '') {
            createZigZagName(nameInput.value);
        }
    });

    nameInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            updateBtn.click();
        }
    });

    changelogBtn.addEventListener('click', () => {
        modalOverlay.classList.remove('hidden');
    });

    closeModalBtn.addEventListener('click', () => {
        modalOverlay.classList.add('hidden');
    });

    modalOverlay.addEventListener('click', (event) => {
        if (event.target === modalOverlay) {
            modalOverlay.classList.add('hidden');
        }
    });

    // Initial load
    createZigZagName('TSun Studio');
    lucide.createIcons();
});
