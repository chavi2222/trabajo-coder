const fs = require('fs').promises;
const path = require('path');

async function ensureFile(filePath, initial = '[]') {
  try {
    await fs.access(filePath);
  } catch {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, initial);
  }
}

module.exports = { ensureFile };
