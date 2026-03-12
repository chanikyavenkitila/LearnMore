
/**
 * Displays a popup notification at the bottom right of the screen.
 * @param {string} message - The message to display.
 * @param {string} type - 'success', 'error', 'info' (default: 'success')
 * @param {number} duration - Duration in milliseconds (default: 10000)
 */
function showPopup(message, type = 'success', duration = 10000) {
    // Check if popup container exists, if not create it
    let container = document.getElementById('popupContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'popupContainer';
        container.className = 'popup-container';
        document.body.appendChild(container);
    }

    // Create popup element
    const popup = document.createElement('div');
    popup.className = `popup-toast popup-${type} fade-in-up`;

    // Icon based on type
    let icon = '✅';
    if (type === 'error') icon = '❌';
    if (type === 'info') icon = 'ℹ️';

    popup.innerHTML = `
        <span class="popup-icon">${icon}</span>
        <span class="popup-message">${message}</span>
        <button class="popup-close" onclick="this.parentElement.remove()">×</button>
    `;

    // Append to container
    container.appendChild(popup);

    // Auto remove after duration
    setTimeout(() => {
        if (popup.parentElement) {
            popup.style.animation = 'fadeOutDown 0.5s forwards';
            popup.addEventListener('animationend', () => {
                if (popup.parentElement) {
                    popup.remove();
                }
            });
        }
    }, duration);
}
