// Copies the web app into www/, the folder the iPhone app is built from.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.join(root, 'www');
const files = ['index.html', 'stations.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

fs.rmSync(out, {recursive: true, force: true});
fs.mkdirSync(out);
for (const f of files) fs.copyFileSync(path.join(root, f), path.join(out, f));
console.log('Copied ' + files.length + ' files to www/');
