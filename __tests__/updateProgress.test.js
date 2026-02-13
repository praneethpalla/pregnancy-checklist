const { setupDOM, loadApp } = require('./helpers');

describe('updateProgress', () => {
    let app, dom;

    beforeEach(() => {
        localStorage.clear();
        dom = setupDOM(5);
        app = loadApp();
    });

    test('shows 0/5 (0%) when no items are completed', () => {
        app.updateProgress();
        expect(dom.progressText.textContent).toBe('0/5 (0%)');
        expect(dom.progressFill.style.width).toBe('0%');
        expect(dom.progressFill.textContent).toBe('0%');
    });

    test('shows 5/5 (100%) when all items are completed', () => {
        dom.items.forEach(item => item.classList.add('completed'));
        app.updateProgress();
        expect(dom.progressText.textContent).toBe('5/5 (100%)');
        expect(dom.progressFill.style.width).toBe('100%');
    });

    test('calculates correct percentage for partial completion', () => {
        dom.items[0].classList.add('completed');
        dom.items[1].classList.add('completed');
        app.updateProgress();
        expect(dom.progressText.textContent).toBe('2/5 (40%)');
        expect(dom.progressFill.style.width).toBe('40%');
    });

    test('rounds percentage correctly', () => {
        // 1/3 = 33.33...% → should round to 33%
        const dom3 = setupDOM(3);
        app = loadApp();
        dom3.items[0].classList.add('completed');
        app.updateProgress();
        expect(document.getElementById('progress-text').textContent).toBe('1/3 (33%)');
    });
});
