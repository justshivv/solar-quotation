const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, 'data.json');

const EMPTY = { items: [], customers: [], quotations: [], quotation_items: [], seq: {} };

function read() {
  try { return JSON.parse(fs.readFileSync(FILE, 'utf8')); }
  catch { return JSON.parse(JSON.stringify(EMPTY)); }
}

function write(data) {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

function nextId(table) {
  const db = read();
  db.seq[table] = (db.seq[table] || 0) + 1;
  write(db);
  return db.seq[table];
}

// Minimal API used by routes
const db = {
  read,
  write,
  nextId,
  now: () => new Date().toISOString(),
};

module.exports = db;
