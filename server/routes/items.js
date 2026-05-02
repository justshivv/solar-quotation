const express = require('express');
const router = express.Router();
const { getDb, now } = require('../db');

router.get('/', async (req, res) => {
  try {
    const db = await getDb();
    const results = await db.all('SELECT * FROM items ORDER BY name ASC');
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, specs, rate, gst_percent, maker_company, warranty, uom } = req.body;
    if (!name) return res.status(400).json({ error: 'Name is required' });
    
    const db = await getDb();
    const result = await db.run(`
      INSERT INTO items (name, specs, rate, gst_percent, maker_company, warranty, uom, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      name, specs || '', parseFloat(rate) || 0, parseFloat(gst_percent) || 0,
      maker_company || '', warranty || '', uom || 'Nos', now()
    ]);
    
    const newItem = await db.get('SELECT * FROM items WHERE id = ?', [result.lastID]);
    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const db = await getDb();
    const { name, specs, rate, gst_percent, maker_company, warranty, uom } = req.body;
    
    const result = await db.run(`
      UPDATE items SET 
        name = ?, specs = ?, rate = ?, gst_percent = ?, maker_company = ?, warranty = ?, uom = ?
      WHERE id = ?
    `, [
      name, specs || '', parseFloat(rate) || 0, parseFloat(gst_percent) || 0,
      maker_company || '', warranty || '', uom || 'Nos', req.params.id
    ]);
    
    if (result.changes === 0) return res.status(404).json({ error: 'Item not found' });
    
    const updatedItem = await db.get('SELECT * FROM items WHERE id = ?', [req.params.id]);
    res.json(updatedItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const db = await getDb();
    const result = await db.run('DELETE FROM items WHERE id = ?', [req.params.id]);
    if (result.changes === 0) return res.status(404).json({ error: 'Item not found' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
