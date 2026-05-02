const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/items', require('./routes/items'));
app.use('/api/customers', require('./routes/customers'));
app.use('/api/quotations', require('./routes/quotations'));

app.get('/api/stats', (req, res) => {
  const db = require('./db');
  const data = db.read();
  res.json({
    items: data.items.length,
    customers: data.customers.length,
    quotations: data.quotations.length,
  });
});

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../client/dist')));

// Handle React routing, return all requests to React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`SS Solar Solutions API running on http://localhost:${PORT}`));
