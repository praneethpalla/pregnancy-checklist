const { setupDOM, loadApp } = require('./helpers');

describe('Integration: full round-trip persistence', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    test('checked items survive a simulated page reload', () => {
        // First "page load"
        let dom = setupDOM(3);
        let app = loadApp();

        // Check items 0 and 2
        app.toggleItem(dom.items[0]);
        app.toggleItem(dom.items[2]);
        expect(localStorage.getItem('item-0')).toBe('true');
        expect(localStorage.getItem('item-2')).toBe('true');

        // Simulate page reload: rebuild DOM and re-require app
        dom = setupDOM(3);
        app = loadApp();
        app.loadState();

        expect(dom.items[0].classList.contains('completed')).toBe(true);
        expect(dom.items[1].classList.contains('completed')).toBe(false);
        expect(dom.items[2].classList.contains('completed')).toBe(true);
        expect(document.getElementById('progress-text').textContent).toBe('2/3 (67%)');
    });

    test('GBS status survives a simulated page reload', () => {
        let dom = setupDOM(1);
        let app = loadApp();

        app.setGBSStatus('positive');
        expect(localStorage.getItem('gbs-status')).toBe('positive');

        // Simulate page reload
        dom = setupDOM(1);
        app = loadApp();
        // On real load, gbsStatus is read from localStorage in module init
        app.setGBSStatus(localStorage.getItem('gbs-status'));

        expect(dom.gbsPositiveContent.style.display).toBe('block');
        expect(dom.gbsNegativeContent.style.display).toBe('none');
    });

    test('reset clears state that persists across reload', () => {
        let dom = setupDOM(3);
        let app = loadApp();

        // Check all items
        dom.items.forEach(item => app.toggleItem(item));

        // Reset
        window.confirm = jest.fn(() => true);
        app.resetAll();

        // Simulate page reload
        dom = setupDOM(3);
        app = loadApp();
        app.loadState();

        dom.items.forEach(item => {
            expect(item.classList.contains('completed')).toBe(false);
        });
        expect(document.getElementById('progress-text').textContent).toBe('0/3 (0%)');
    });

    test('toggling items updates progress incrementally', () => {
        const dom = setupDOM(4);
        const app = loadApp();
        const getText = () => document.getElementById('progress-text').textContent;

        app.updateProgress();
        expect(getText()).toBe('0/4 (0%)');

        app.toggleItem(dom.items[0]);
        expect(getText()).toBe('1/4 (25%)');

        app.toggleItem(dom.items[1]);
        expect(getText()).toBe('2/4 (50%)');

        app.toggleItem(dom.items[2]);
        expect(getText()).toBe('3/4 (75%)');

        app.toggleItem(dom.items[3]);
        expect(getText()).toBe('4/4 (100%)');

        // Uncheck one
        app.toggleItem(dom.items[0]);
        expect(getText()).toBe('3/4 (75%)');
    });
});
