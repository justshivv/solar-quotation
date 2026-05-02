const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
  const data = db.read();
  res.json(data.items.sort((a, b) => a.name.localeCompare(b.name)));
});

router.post('/', (req, res) => {
  const { name, specs, rate, gst_percent, maker_company, warranty, uom } = req.body;
  if (!name) return res.status(400).json({ error: 'Name is required' });
  const data = db.read();
  const item = {
    id: db.nextId('items'),
    name, specs: specs || '', rate: parseFloat(rate) || 0,
    gst_percent: parseFloat(gst_percent) || 0,
    maker_company: maker_company || '', warranty: warranty || '',
    uom: uom || 'Nos', created_at: db.now(),
  };
  data.items.push(item);
  db.write(data);
  res.status(201).json(item);
});

router.put('/:id', (req, res) => {
  const data = db.read();
  const idx = data.items.findIndex(i => i.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Item not found' });
  const { name, specs, rate, gst_percent, maker_company, warranty, uom } = req.body;
  data.items[idx] = { ...data.items[idx], name, specs: specs || '', rate: parseFloat(rate) || 0, gst_percent: parseFloat(gst_percent) || 0, maker_company: maker_company || '', warranty: warranty || '', uom: uom || 'Nos' };
  db.write(data);
  res.json(data.items[idx]);
});

router.delete('/:id', (req, res) => {
  const data = db.read();
  const before = data.items.length;
  data.items = data.items.filter(i => i.id !== Number(req.params.id));
  if (data.items.length === before) return res.status(404).json({ error: 'Item not found' });
  db.write(data);
  res.json({ success: true });
});

module.exports = router;
