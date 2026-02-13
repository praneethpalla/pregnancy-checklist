// Initialize GBS status
let gbsStatus = localStorage.getItem('gbs-status') || 'negative';

// Set GBS Status
function setGBSStatus(status) {
    gbsStatus = status;
    localStorage.setItem('gbs-status', status);

    // Update button styles
    const positiveBtn = document.getElementById('gbs-positive-btn');
    const negativeBtn = document.getElementById('gbs-negative-btn');
    const positiveContent = document.getElementById('gbs-positive-content');
    const negativeContent = document.getElementById('gbs-negative-content');

    if (status === 'positive') {
        positiveBtn.style.background = '#dc3545';
        positiveBtn.style.color = 'white';
        positiveBtn.style.borderColor = '#dc3545';
        negativeBtn.style.background = 'white';
        negativeBtn.style.color = 'black';
        negativeBtn.style.borderColor = '#ccc';
        positiveContent.style.display = 'block';
        negativeContent.style.display = 'none';
    } else {
        negativeBtn.style.background = '#667eea';
        negativeBtn.style.color = 'white';
        negativeBtn.style.borderColor = '#667eea';
        positiveBtn.style.background = 'white';
        positiveBtn.style.color = 'black';
        positiveBtn.style.borderColor = '#ccc';
        negativeContent.style.display = 'block';
        positiveContent.style.display = 'none';
    }
}

// Load saved state from localStorage
function loadState() {
    const items = document.querySelectorAll('.checklist-item');
    items.forEach((item, index) => {
        const isCompleted = localStorage.getItem(`item-${index}`) === 'true';
        if (isCompleted) {
            item.classList.add('completed');
        }
    });
    updateProgress();
}

// Toggle item completion
function toggleItem(element) {
    element.classList.toggle('completed');

    // Save state
    const items = Array.from(document.querySelectorAll('.checklist-item'));
    const index = items.indexOf(element);
    localStorage.setItem(`item-${index}`, element.classList.contains('completed'));

    updateProgress();
}

// Update progress bar
function updateProgress() {
    const items = document.querySelectorAll('.checklist-item');
    const completed = document.querySelectorAll('.checklist-item.completed');
    const total = items.length;
    const completedCount = completed.length;
    const percentage = Math.round((completedCount / total) * 100);

    document.getElementById('progress-text').textContent = `${completedCount}/${total} (${percentage}%)`;
    document.getElementById('progress-fill').style.width = `${percentage}%`;
    document.getElementById('progress-fill').textContent = `${percentage}%`;
}

// Reset all items
function resetAll() {
    if (confirm('Are you sure you want to reset all items? This cannot be undone.')) {
        const items = document.querySelectorAll('.checklist-item');
        items.forEach((item, index) => {
            item.classList.remove('completed');
            localStorage.removeItem(`item-${index}`);
        });
        updateProgress();
    }
}

// Load state when page loads
window.addEventListener('load', function() {
    loadState();
    setGBSStatus(gbsStatus);
});

// Export for testing (if running in Node/test environment)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { setGBSStatus, loadState, toggleItem, updateProgress, resetAll };
}
