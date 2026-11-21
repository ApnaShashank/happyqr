const fs = require('fs');
const path = require('path');

function processDir(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      processDir(fullPath);
    } else if (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('style="margin-bottom: 16px;"')) {
        console.log('Fixing style in:', fullPath);
        content = content.split('style="margin-bottom: 16px;"').join('style={{ marginBottom: "16px" }}');
        fs.writeFileSync(fullPath, content, 'utf8');
      }
    }
  }
}

processDir(path.join(__dirname, '..', 'src', 'app'));
console.log('Done fixing style attributes.');
