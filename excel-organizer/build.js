const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const css = fs.readFileSync('styles.css', 'utf8');
const jsXlsx = fs.readFileSync('xlsx.full.min.js', 'utf8');
const jsApp = fs.readFileSync('app.js', 'utf8');

let resultHtml = html.replace('<link rel="stylesheet" href="styles.css">', `<style>${css}</style>`);
resultHtml = resultHtml.replace('<script src="xlsx.full.min.js"></script>', `<script>${jsXlsx}</script>`);
resultHtml = resultHtml.replace('<script src="app.js"></script>', `<script>${jsApp}</script>`);

fs.writeFileSync('무설치_단일파일_엑셀정리기.html', resultHtml, 'utf8');
console.log('Done!');
