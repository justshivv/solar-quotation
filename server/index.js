const express = require('express');
const cors = require('cors');
const path = require('path');
const { initDb } = require('./db');
const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/items', require('./routes/items'));
app.use('/api/customers', require('./routes/customers'));
app.use('/api/quotations', require('./routes/quotations'));

app.get('/api/stats', async (req, res) => {
  try {
    const { getDb } = require('./db');
    const db = await getDb();
    
    const itemsCount = await db.get('SELECT COUNT(*) as count FROM items');
    const customersCount = await db.get('SELECT COUNT(*) as count FROM customers');
    const quotationsCount = await db.get('SELECT COUNT(*) as count FROM quotations');
    
    res.json({
      items: itemsCount.count,
      customers: customersCount.count,
      quotations: quotationsCount.count,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../client/dist')));

// Handle React routing, return all requests to React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

const PORT = process.env.PORT || 3001;

// Initialize DB then start server
initDb().then(() => {
  app.listen(PORT, () => console.log(`SS Solar Solutions API running on http://localhost:${PORT}`));
}).catch(err => {
  console.error('Failed to initialize database:', err);
});
