const { setupDOM, loadApp } = require('./helpers');

describe('resetAll', () => {
    let app, dom;

    beforeEach(() => {
        localStorage.clear();
        dom = setupDOM(3);
        app = loadApp();
    });

    test('removes completed class from all items when confirmed', () => {
        dom.items.forEach(item => item.classList.add('completed'));
        window.confirm = jest.fn(() => true);

        app.resetAll();

        dom.items.forEach(item => {
            expect(item.classList.contains('completed')).toBe(false);
        });
    });

    test('removes localStorage entries when confirmed', () => {
        localStorage.setItem('item-0', 'true');
        localStorage.setItem('item-1', 'true');
        localStorage.setItem('item-2', 'true');
        window.confirm = jest.fn(() => true);

        app.resetAll();

        expect(localStorage.getItem('item-0')).toBeNull();
        expect(localStorage.getItem('item-1')).toBeNull();
        expect(localStorage.getItem('item-2')).toBeNull();
    });

    test('updates progress to 0% after reset', () => {
        dom.items.forEach(item => item.classList.add('completed'));
        window.confirm = jest.fn(() => true);

        app.resetAll();

        expect(dom.progressText.textContent).toBe('0/3 (0%)');
    });

    test('does nothing when confirmation is cancelled', () => {
        dom.items.forEach(item => item.classList.add('completed'));
        localStorage.setItem('item-0', 'true');
        window.confirm = jest.fn(() => false);

        app.resetAll();

        dom.items.forEach(item => {
            expect(item.classList.contains('completed')).toBe(true);
        });
        expect(localStorage.getItem('item-0')).toBe('true');
    });

    test('shows confirmation dialog', () => {
        window.confirm = jest.fn(() => false);
        app.resetAll();
        expect(window.confirm).toHaveBeenCalledWith(
            'Are you sure you want to reset all items? This cannot be undone.'
        );
    });

    test('handles reset when nothing is checked', () => {
        window.confirm = jest.fn(() => true);
        app.resetAll();
        dom.items.forEach(item => {
            expect(item.classList.contains('completed')).toBe(false);
        });
        expect(dom.progressText.textContent).toBe('0/3 (0%)');
    });
});
