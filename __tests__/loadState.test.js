const { setupDOM, loadApp } = require('./helpers');

describe('loadState', () => {
    let app, dom;

    beforeEach(() => {
        localStorage.clear();
        dom = setupDOM(3);
        app = loadApp();
    });

    test('marks items as completed based on localStorage', () => {
        localStorage.setItem('item-0', 'true');
        localStorage.setItem('item-2', 'true');
        app.loadState();
        expect(dom.items[0].classList.contains('completed')).toBe(true);
        expect(dom.items[1].classList.contains('completed')).toBe(false);
        expect(dom.items[2].classList.contains('completed')).toBe(true);
    });

    test('does not mark items when localStorage value is false', () => {
        localStorage.setItem('item-0', 'false');
        app.loadState();
        expect(dom.items[0].classList.contains('completed')).toBe(false);
    });

    test('handles empty localStorage (fresh visit)', () => {
        app.loadState();
        dom.items.forEach(item => {
            expect(item.classList.contains('completed')).toBe(false);
        });
    });

    test('updates progress bar after loading state', () => {
        localStorage.setItem('item-0', 'true');
        localStorage.setItem('item-1', 'true');
        app.loadState();
        expect(dom.progressText.textContent).toBe('2/3 (67%)');
    });

    test('ignores non-true values in localStorage', () => {
        localStorage.setItem('item-0', 'yes');
        localStorage.setItem('item-1', '1');
        localStorage.setItem('item-2', 'completed');
        app.loadState();
        dom.items.forEach(item => {
            expect(item.classList.contains('completed')).toBe(false);
        });
    });
});
