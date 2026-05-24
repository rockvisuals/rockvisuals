const fs = require('fs');
const path = require('path');

const replacements = [
  [/bg-red-500\/10/g, 'bg-yellow-500/10'],
  [/text-red-400/g, 'text-yellow-500'],
  [/bg-red-500/g, 'bg-yellow-600'],
  [/bg-red-600/g, 'bg-yellow-700'],
  [/bg-red-50/g, 'bg-green-800'],
  [/text-red-600/g, 'text-yellow-500'],
  [/text-red-500/g, 'text-yellow-400'],
  [/border-red-100/g, 'border-yellow-500'],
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
