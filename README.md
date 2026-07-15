# StoreFront — Responsive Product Catalog (Vanilla JS)

A responsive product catalog with live search, category filtering, and a
slide-out shopping cart — built with plain HTML5, CSS3, and JavaScript
(no frameworks, no build step).

## What this demonstrates
- DOM manipulation: dynamically rendering product cards and cart contents from JS state
- Event-driven programming: search input (debounced), category filter chips, add-to-cart, quantity +/-, checkout
- Responsive design: CSS Grid layout that reflows from 4 → 2 → 1 columns via media queries
- Basic client-side state management without a framework

## Run it
No build step needed — just open `index.html` in a browser, or serve it locally:
```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Files
- `index.html` — page structure
- `style.css` — responsive styling, cart panel, animations
- `script.js` — product rendering, search/filter logic, cart state and events
