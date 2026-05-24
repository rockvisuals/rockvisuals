const fs = require('fs');
const path = require('path');

const replacements = [
  [/emerald-950\/60/g, 'green-950/60'],
  [/emerald-950\/10/g, 'green-950/10'],
  [/emerald-950\/90/g, 'green-950/90'],
  [/emerald-950\/20/g, 'green-950/20'],
  [/emerald-950\/30/g, 'green-950/30'],
  [/emerald-100/g, 'green-800'],
  [/border-emerald-950/g, 'border-green-950'],
];

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  for (const [regex, replacement] of replacements) {
    if (regex.test(content)) {
      content = content.replace(regex, replacement);
      changed = true;
    }
  }

  if (changed) {
    fs.writeFileSync(filePath, content);
    console.log('Updated:', filePath);
  }
}

function walk(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walk(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      processFile(fullPath);
    }
  }
}

walk(path.join(__dirname, 'app'));

