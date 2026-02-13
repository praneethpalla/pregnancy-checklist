const { setupDOM, loadApp } = require('./helpers');

describe('setGBSStatus', () => {
    let app, dom;

    beforeEach(() => {
        localStorage.clear();
        dom = setupDOM(1);
        app = loadApp();
    });

    test('setting positive shows positive content and hides negative', () => {
        app.setGBSStatus('positive');
        expect(dom.gbsPositiveContent.style.display).toBe('block');
        expect(dom.gbsNegativeContent.style.display).toBe('none');
    });

    test('setting negative shows negative content and hides positive', () => {
        app.setGBSStatus('negative');
        expect(dom.gbsNegativeContent.style.display).toBe('block');
        expect(dom.gbsPositiveContent.style.display).toBe('none');
    });

    test('setting positive updates button styles', () => {
        app.setGBSStatus('positive');
        // jsdom normalizes hex colors to rgb()
        expect(dom.gbsPositiveBtn.style.background).toMatch(/dc3545|rgb\(220, 53, 69\)/);
        expect(dom.gbsPositiveBtn.style.color).toBe('white');
        expect(dom.gbsNegativeBtn.style.background).toBe('white');
    });

    test('setting negative updates button styles', () => {
        app.setGBSStatus('negative');
        expect(dom.gbsNegativeBtn.style.background).toMatch(/667eea|rgb\(102, 126, 234\)/);
        expect(dom.gbsNegativeBtn.style.color).toBe('white');
        expect(dom.gbsPositiveBtn.style.background).toBe('white');
    });

    test('persists status to localStorage', () => {
        app.setGBSStatus('positive');
        expect(localStorage.getItem('gbs-status')).toBe('positive');

        app.setGBSStatus('negative');
        expect(localStorage.getItem('gbs-status')).toBe('negative');
    });

    test('is idempotent - calling with same status twice is safe', () => {
        app.setGBSStatus('positive');
        app.setGBSStatus('positive');
        expect(dom.gbsPositiveContent.style.display).toBe('block');
        expect(dom.gbsNegativeContent.style.display).toBe('none');
    });
});
