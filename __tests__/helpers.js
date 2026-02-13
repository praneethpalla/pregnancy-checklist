/**
 * Shared test helpers for setting up a minimal DOM and loading app.js
 */

/**
 * Creates a minimal DOM structure matching index.html and loads app.js.
 * @param {number} itemCount - Number of checklist items to create
 * @returns {object} References to key DOM elements
 */
function setupDOM(itemCount = 3) {
    document.body.innerHTML = `
        <div id="progress-text">0/0 (0%)</div>
        <div id="progress-fill" style="width: 0%">0%</div>
        <div id="gbs-positive-btn" style="padding: 8px; border: 2px solid #ccc; background: white; color: black;"></div>
        <div id="gbs-negative-btn" style="padding: 8px; border: 2px solid #667eea; background: #667eea; color: white;"></div>
        <div id="gbs-positive-content" style="display: none;"></div>
        <div id="gbs-negative-content" style="display: block;"></div>
        <div id="items-container">
            ${Array.from({ length: itemCount }, (_, i) =>
                `<div class="checklist-item" onclick="toggleItem(this)">
                    <div class="checkbox"></div>
                    <div class="item-text">Item ${i + 1}</div>
                </div>`
            ).join('\n')}
        </div>
    `;

    return {
        progressText: document.getElementById('progress-text'),
        progressFill: document.getElementById('progress-fill'),
        gbsPositiveBtn: document.getElementById('gbs-positive-btn'),
        gbsNegativeBtn: document.getElementById('gbs-negative-btn'),
        gbsPositiveContent: document.getElementById('gbs-positive-content'),
        gbsNegativeContent: document.getElementById('gbs-negative-content'),
        items: document.querySelectorAll('.checklist-item'),
    };
}

/**
 * Loads app.js fresh by clearing the require cache.
 */
function loadApp() {
    const modulePath = require.resolve('../app');
    delete require.cache[modulePath];
    return require('../app');
}

module.exports = { setupDOM, loadApp };
