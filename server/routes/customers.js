const express = require('express');
const router = express.Router();
const { getDb, now } = require('../db');

router.get('/', async (req, res) => {
  try {
    const search = (req.query.search || '').toLowerCase();
    const db = await getDb();
    
    let query = 'SELECT * FROM customers';
    let params = [];
    
    if (search) {
      query += ' WHERE LOWER(name) LIKE ? OR mobile LIKE ?';
      params = [`%${search}%`, `%${search}%`];
    }
    
    query += ' ORDER BY name ASC';
    const results = await db.all(query, params);
    
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const db = await getDb();
    const c = await db.get('SELECT * FROM customers WHERE id = ?', [req.params.id]);
    if (!c) return res.status(404).json({ error: 'Customer not found' });
    res.json(c);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, mobile, email, address, pin_code, district, state, electricity_connection_no, sanctioned_load, application_reference_no } = req.body;
    if (!name) return res.status(400).json({ error: 'Name is required' });
    
    const db = await getDb();
    const result = await db.run(`
      INSERT INTO customers (
        name, mobile, email, address, pin_code, district, state, 
        electricity_connection_no, sanctioned_load, application_reference_no, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      name, mobile || '', email || '', address || '', pin_code || '', district || '', state || '',
      electricity_connection_no || '', parseFloat(sanctioned_load) || null, application_reference_no || '', now()
    ]);
    
    const newCustomer = await db.get('SELECT * FROM customers WHERE id = ?', [result.lastID]);
    res.status(201).json(newCustomer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const db = await getDb();
    const { name, mobile, email, address, pin_code, district, state, electricity_connection_no, sanctioned_load, application_reference_no } = req.body;
    
    const result = await db.run(`
      UPDATE customers SET 
        name = ?, mobile = ?, email = ?, address = ?, pin_code = ?, district = ?, state = ?, 
        electricity_connection_no = ?, sanctioned_load = ?, application_reference_no = ?
      WHERE id = ?
    `, [
      name, mobile || '', email || '', address || '', pin_code || '', district || '', state || '',
      electricity_connection_no || '', parseFloat(sanctioned_load) || null, application_reference_no || '', req.params.id
    ]);
    
    if (result.changes === 0) return res.status(404).json({ error: 'Customer not found' });
    
    const updatedCustomer = await db.get('SELECT * FROM customers WHERE id = ?', [req.params.id]);
    res.json(updatedCustomer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const db = await getDb();
    const result = await db.run('DELETE FROM customers WHERE id = ?', [req.params.id]);
    if (result.changes === 0) return res.status(404).json({ error: 'Customer not found' });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
