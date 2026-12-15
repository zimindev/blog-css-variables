const root = document.documentElement;

// read
getComputedStyle(root).getPropertyValue('--color-main');

// change
root.style.setProperty('--color-main', '#8957e5');
