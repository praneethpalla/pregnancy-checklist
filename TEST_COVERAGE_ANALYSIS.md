# Test Coverage Analysis

## Current State

**Test coverage: 0%** — The project has no tests, no testing framework, and no `package.json`.

All source code lives in a single file (`index.html`) containing inline CSS and JavaScript. There are **5 JavaScript functions** and **1 global variable** that handle all application logic.

---

## Inventory of Testable Code

### JavaScript Functions (`index.html:789-879`)

| Function | Line | Purpose | Complexity | Priority |
|---|---|---|---|---|
| `setGBSStatus(status)` | 794 | Toggles GBS positive/negative state, updates DOM and localStorage | Medium | High |
| `loadState()` | 826 | Reads localStorage and restores checklist item completion state on page load | Medium | High |
| `toggleItem(element)` | 838 | Toggles a checklist item's completed class and persists to localStorage | Medium | **Critical** |
| `updateProgress()` | 850 | Counts completed items and updates progress bar text/width | Low | **Critical** |
| `resetAll()` | 863 | Clears all completed items from DOM and localStorage (with confirmation) | Medium | High |

### Global State

| Variable | Line | Purpose |
|---|---|---|
| `gbsStatus` | 791 | Tracks GBS status, initialized from localStorage with `'negative'` default |

### Event Bindings

| Event | Target | Handler |
|---|---|---|
| `onclick` | Each `.checklist-item` | `toggleItem(this)` |
| `onclick` | GBS Positive button | `setGBSStatus('positive')` |
| `onclick` | GBS Negative button | `setGBSStatus('negative')` |
| `onclick` | Reset button | `resetAll()` |
| `load` | `window` | Calls `loadState()` and `setGBSStatus(gbsStatus)` |

---

## Proposed Test Areas

### 1. `toggleItem()` — Critical

This is the core user interaction. Every checklist click goes through this function.

**What to test:**
- Clicking an unchecked item adds the `completed` class
- Clicking a checked item removes the `completed` class
- The correct `item-{index}` key is written to localStorage with value `'true'` or `'false'`
- `updateProgress()` is called after toggling (progress bar updates)

**Edge cases:**
- Toggling the first item (index 0)
- Toggling the last item
- Rapid double-click (toggle on then immediately off)

### 2. `updateProgress()` — Critical

Directly controls the progress bar UI, which is the primary feedback mechanism.

**What to test:**
- Shows `0/N (0%)` when nothing is completed
- Shows `N/N (100%)` when everything is completed
- Calculates correct percentage for partial completion
- Updates both the text element (`#progress-text`) and the fill bar (`#progress-fill`)
- Progress bar width is set to the correct percentage string

**Edge cases:**
- Rounding behavior (e.g., 1/3 items = 33%, not 33.333...)
- Zero items on page (division by zero — currently unguarded)

### 3. `loadState()` — High Priority

Responsible for restoring user progress across page reloads. A bug here means users lose their progress.

**What to test:**
- Items marked `'true'` in localStorage get the `completed` class
- Items marked `'false'` or absent in localStorage do NOT get the `completed` class
- `updateProgress()` is called after loading
- Correct mapping between DOM index and localStorage key

**Edge cases:**
- Empty localStorage (fresh visit)
- localStorage has more keys than DOM items (items were removed from HTML)
- localStorage has fewer keys than DOM items (items were added to HTML)
- Corrupted localStorage values (not `'true'` or `'false'`)

### 4. `setGBSStatus(status)` — High Priority

Controls a medical information toggle — incorrect behavior could display wrong medical guidance.

**What to test:**
- Setting `'positive'` shows positive content, hides negative content
- Setting `'negative'` shows negative content, hides positive content
- Button styles update correctly for active/inactive states
- Value is persisted to localStorage under key `'gbs-status'`
- Global `gbsStatus` variable is updated

**Edge cases:**
- Invalid status value (not `'positive'` or `'negative'`)
- Calling `setGBSStatus` with the already-active status (idempotency)

### 5. `resetAll()` — High Priority

Destructive operation that clears all user progress.

**What to test:**
- All items lose the `completed` class
- All `item-{index}` keys are removed from localStorage
- `updateProgress()` is called after reset (progress goes to 0%)
- Confirmation dialog is shown before reset
- Cancelling the confirmation does NOT reset anything

**Edge cases:**
- Resetting when nothing is checked (no-op)
- Resetting when everything is checked

### 6. Page Load Integration

**What to test:**
- `loadState()` is called on the `load` event
- `setGBSStatus()` is called with the stored or default GBS status
- Progress bar reflects saved state on load

### 7. localStorage Persistence (Integration)

**What to test:**
- Full round-trip: check items → reload page → items are still checked
- GBS status survives page reload
- Reset clears state that persists across reload

---

## Gaps and Risks

### Untested behaviors that could cause real bugs

1. **Index-based localStorage keys are fragile.** If a checklist item is added or removed from the HTML, all saved indices after that point shift, corrupting user state. There is no test or safeguard for this.

2. **No input validation on `setGBSStatus`.** Passing an unexpected value silently fails to show any content panel.

3. **Division by zero in `updateProgress`.** If the page somehow has zero `.checklist-item` elements, `percentage` becomes `NaN`.

4. **No sanitization of localStorage values.** `loadState()` only checks `=== 'true'`, which is safe, but a more explicit guard would be clearer.

5. **`confirm()` is hard to test.** The `resetAll()` function uses `window.confirm()` synchronously, which requires mocking in tests.

6. **Inline `onclick` handlers.** These can't be tested via `addEventListener` inspection. Tests need to simulate clicks on actual DOM elements.

7. **No accessibility testing.** The checklist items use `div` elements with `onclick` instead of semantic `<input type="checkbox">` or `role="checkbox"` with keyboard support.

---

## Recommended Testing Strategy

### Framework: Jest + jsdom

Since this is vanilla JS with DOM manipulation, **Jest** with its built-in **jsdom** environment is the simplest setup. No bundler or transpiler is needed.

### Step 1: Extract JavaScript into a separate file

Move the `<script>` contents from `index.html` into a standalone `app.js` file so it can be imported by test files. This is a prerequisite for unit testing.

### Step 2: Create test file structure

```
pregnancy-checklist/
├── index.html
├── app.js              ← extracted from inline <script>
├── package.json
├── jest.config.js
└── __tests__/
    ├── toggleItem.test.js
    ├── updateProgress.test.js
    ├── loadState.test.js
    ├── setGBSStatus.test.js
    ├── resetAll.test.js
    └── integration.test.js
```

### Step 3: Priority order for writing tests

1. `updateProgress` — pure logic, easiest to test, highest confidence gain
2. `toggleItem` — core interaction
3. `loadState` — data integrity
4. `setGBSStatus` — medical correctness
5. `resetAll` — destructive action
6. Integration / end-to-end round-trips

---

## Summary

| Area | Current Coverage | Risk Level | Effort to Test |
|---|---|---|---|
| `toggleItem()` | None | **Critical** — core feature | Low |
| `updateProgress()` | None | **Critical** — user feedback | Low |
| `loadState()` | None | **High** — data persistence | Medium |
| `setGBSStatus()` | None | **High** — medical info | Medium |
| `resetAll()` | None | **High** — destructive | Medium |
| localStorage round-trip | None | **High** — data loss risk | Medium |
| Accessibility | None | Medium | High |
| Cross-browser compatibility | None | Medium | High |

The highest-impact improvement is extracting the JS into a testable module and writing unit tests for `toggleItem`, `updateProgress`, and `loadState`. These three functions cover the core user experience and have the highest risk of silent regressions.
