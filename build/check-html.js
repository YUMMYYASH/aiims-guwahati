const { renderHTML } = require('./render-html');
const slides = require('./index');
const fs = require('fs');
fs.writeFileSync('deck.html', renderHTML(slides));
const h = fs.readFileSync('deck.html', 'utf8');
const n = (h.match(/class="slide"/g) || []).length;
console.log('len', h.length, 'slide divs', n);
console.log(h.slice(0, 300));
