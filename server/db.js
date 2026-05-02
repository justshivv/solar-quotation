const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');

const FILE = path.join(__dirname, 'database.sqlite');

let dbPromise;

async function initDb() {
  if (dbPromise) return dbPromise;
  dbPromise = open({
    filename: FILE,
    driver: sqlite3.Database
  });

  const db = await dbPromise;

  await db.exec(`
    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      mobile TEXT,
      email TEXT,
      address TEXT,
      pin_code TEXT,
      district TEXT,
      state TEXT,
      electricity_connection_no TEXT,
      sanctioned_load REAL,
      application_reference_no TEXT,
      created_at TEXT
    );

    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      specs TEXT,
      rate REAL DEFAULT 0,
      gst_percent REAL DEFAULT 0,
      maker_company TEXT,
      warranty TEXT,
      uom TEXT DEFAULT 'Nos',
      created_at TEXT
    );

    CREATE TABLE IF NOT EXISTS quotations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      quotation_no TEXT,
      date TEXT,
      customer_id INTEGER,
      proposed_capacity REAL,
      existing_capacity REAL DEFAULT 0,
      system_size_kw REAL,
      rate_per_kw REAL,
      include_cleaning_kit INTEGER DEFAULT 0,
      govt_subsidy REAL DEFAULT 78000,
      net_meter_cost REAL DEFAULT 3700,
      subsidy_app_charges REAL DEFAULT 1500,
      notes TEXT,
      created_at TEXT,
      FOREIGN KEY(customer_id) REFERENCES customers(id)
    );

    CREATE TABLE IF NOT EXISTS quotation_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      quotation_id INTEGER,
      item_id INTEGER,
      qty REAL,
      uom TEXT DEFAULT 'Nos',
      FOREIGN KEY(quotation_id) REFERENCES quotations(id),
      FOREIGN KEY(item_id) REFERENCES items(id)
    );
  `);

  return db;
}

const getDb = async () => {
  if (!dbPromise) await initDb();
  return await dbPromise;
};

module.exports = {
  initDb,
  getDb,
  now: () => new Date().toISOString(),
};
