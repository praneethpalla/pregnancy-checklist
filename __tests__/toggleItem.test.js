const { setupDOM, loadApp } = require('./helpers');

describe('toggleItem', () => {
    let app, dom;

    beforeEach(() => {
        localStorage.clear();
        dom = setupDOM(3);
        app = loadApp();
    });

    test('adds completed class to an unchecked item', () => {
        const item = dom.items[0];
        expect(item.classList.contains('completed')).toBe(false);
        app.toggleItem(item);
        expect(item.classList.contains('completed')).toBe(true);
    });

    test('removes completed class from a checked item', () => {
        const item = dom.items[0];
        item.classList.add('completed');
        app.toggleItem(item);
        expect(item.classList.contains('completed')).toBe(false);
    });

    test('saves true to localStorage when item is checked', () => {
        app.toggleItem(dom.items[1]);
        expect(localStorage.getItem('item-1')).toBe('true');
    });

    test('saves false to localStorage when item is unchecked', () => {
        dom.items[1].classList.add('completed');
        app.toggleItem(dom.items[1]);
        expect(localStorage.getItem('item-1')).toBe('false');
    });

    test('uses correct index for first item', () => {
        app.toggleItem(dom.items[0]);
        expect(localStorage.getItem('item-0')).toBe('true');
    });

    test('uses correct index for last item', () => {
        app.toggleItem(dom.items[2]);
        expect(localStorage.getItem('item-2')).toBe('true');
    });

    test('updates progress bar after toggling', () => {
        app.toggleItem(dom.items[0]);
        expect(dom.progressText.textContent).toBe('1/3 (33%)');
    });

    test('double toggle returns item to original state', () => {
        const item = dom.items[0];
        app.toggleItem(item);
        app.toggleItem(item);
        expect(item.classList.contains('completed')).toBe(false);
        expect(localStorage.getItem('item-0')).toBe('false');
    });
});
