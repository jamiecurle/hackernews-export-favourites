// Minify bookmarklet.src.js into bookmarklet.min.txt
const fs = require('fs');
let s = fs.readFileSync('bookmarklet.src.js', 'utf8');
s = s.replace(/^\/\*[\s\S]*?\*\//, '');      // leading block comment
s = s.replace(/(?<!:)\/\/[^\n]*/g, '');       // line comments, keep :// in URLs
s = s.replace(/\s*\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
const bm = 'javascript:' + encodeURIComponent(s);
new Function(decodeURIComponent(bm.replace(/^javascript:/, ''))); // syntax check
fs.writeFileSync('bookmarklet.min.txt', bm);
console.log('Wrote bookmarklet.min.txt (' + bm.length + ' chars)');
