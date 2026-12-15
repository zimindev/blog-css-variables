# CSS Variables: Custom Properties and a Dark Theme 🧩

![CSS Variables: Custom Properties and a Dark Theme](cover.png)

> How to declare and use CSS custom properties, set fallbacks, change them from JavaScript and build a light and dark theme.

📖 Read on the blog: [blog.zimin.dev/css-variables-custom-properties-and-dark-theme](https://blog.zimin.dev/css-variables-custom-properties-and-dark-theme/)

▶️ Live demo: [zimindev.github.io/blog-css-variables](https://zimindev.github.io/blog-css-variables/)

Hi, friends! Imagine the client asks you to change the main colour, and it appears in the code 80 times. With CSS variables you change one line.

## Declare and use

The name of a custom property starts with two hyphens, and the value is read with `var()`. Names are case-sensitive: `--Main` and `--main` are different variables.

```css
:root {
  --color-main: #1f6feb;
  --radius: 8px;
  --space: 16px;
}

.button {
  padding: var(--space) calc(var(--space) * 2);
  background: var(--color-main);
  border-radius: var(--radius);
}
```

## A fallback value

```css
.card {
  /* if --card-bg is not set, white is used */
  background: var(--card-bg, #fff);
}
```

## Variables follow the cascade

This is the main difference from Sass variables. Sass variables disappear after compilation, while CSS variables live in the browser, are inherited and can be overridden for any element.

```css
.button {
  --btn-color: #1f6feb;
  background: var(--btn-color);
}

.button--danger  { --btn-color: #cf222e; }
.button--success { --btn-color: #1a7f37; }
```

The modifiers change only the variable. All the other styles stay in one place.

## Light and dark theme

```css
:root {
  color-scheme: light;
  --bg: #ffffff;
  --text: #24292f;
}

[data-theme="dark"] {
  color-scheme: dark;
  --bg: #0d1117;
  --text: #e6edf3;
}

body {
  background: var(--bg);
  color: var(--text);
}
```

A button that switches the theme and remembers the choice:

```html
<button type="button" id="theme-toggle">Change theme</button>
```

```javascript
const root = document.documentElement;
const saved = localStorage.getItem('theme');
const prefersDark = matchMedia('(prefers-color-scheme: dark)').matches;

root.dataset.theme = saved || (prefersDark ? 'dark' : 'light');

document.querySelector('#theme-toggle').addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('theme', next);
});
```

## Reading and changing from JavaScript

```javascript
const root = document.documentElement;

// read
getComputedStyle(root).getPropertyValue('--color-main');

// change
root.style.setProperty('--color-main', '#8957e5');
```

## One limitation

Variables do not work in the conditions of media queries:

```css
:root { --tablet: 768px; }

/* this does NOT work */
@media (min-width: var(--tablet)) { }

/* write the value itself */
@media (min-width: 768px) { }
```

Tip: name variables by purpose, `--color-main`, and not by look, `--blue`. One day the main colour may become green. Read more: [Using CSS custom properties on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_cascading_variables/Using_CSS_custom_properties).

## Code examples

All snippets from the article as separate files:

- [01-declare-and-use.css](examples/01-declare-and-use.css)
- [02-a-fallback-value.css](examples/02-a-fallback-value.css)
- [03-variables-follow-the-cascade.css](examples/03-variables-follow-the-cascade.css)
- [04-light-and-dark-theme.css](examples/04-light-and-dark-theme.css)
- [05-light-and-dark-theme.html](examples/05-light-and-dark-theme.html)
- [06-light-and-dark-theme.js](examples/06-light-and-dark-theme.js)
- [07-reading-and-changing-from-javascript.js](examples/07-reading-and-changing-from-javascript.js)
- [08-one-limitation.css](examples/08-one-limitation.css)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)
