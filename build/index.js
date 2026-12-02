const fs = require('fs');
const path = require('path');

let slides = [];
for (const f of ['slides-a.js', 'slides-b.js', 'slides-c.js', 'slides-d.js']) {
  const p = path.join(__dirname, f);
  if (fs.existsSync(p)) slides = slides.concat(require(p));
}

slides.sort((a, b) => a.n - b.n);

module.exports = slides;
