const fs = require('fs');
const path = require('path');
const [,, file, b64] = process.argv;
const fullPath = path.resolve(file);
fs.mkdirSync(path.dirname(fullPath), { recursive: true });
fs.writeFileSync(fullPath, Buffer.from(b64, 'base64').toString('utf8'), 'utf8');
console.log('Saved:', file);
