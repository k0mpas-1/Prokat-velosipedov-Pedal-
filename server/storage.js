const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'data', 'rentals.json');

function loadRentals() {
  if (!fs.existsSync(filePath)) {
    return [];
  }
  const content = fs.readFileSync(filePath, 'utf-8');
  return content.trim() ? JSON.parse(content) : [];
}

function saveRentals(rentals) {
  fs.writeFileSync(filePath, JSON.stringify(rentals, null, 2), 'utf-8');
}

module.exports = { loadRentals, saveRentals };
