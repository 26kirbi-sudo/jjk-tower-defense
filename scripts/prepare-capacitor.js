const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'www');

fs.mkdirSync(output, { recursive: true });
const target = path.join(output, 'index.html');
fs.rmSync(target, { force: true });
fs.copyFileSync(path.join(root, 'index.html'), target);
