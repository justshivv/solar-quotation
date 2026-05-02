const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
  const search = (req.query.search || '').toLowerCase();
  const data = db.read();
  const results = data.customers
    .filter(c => !search || c.name.toLowerCase().includes(search) || (c.mobile || '').includes(search))
    .sort((a, b) => a.name.localeCompare(b.name));
  res.json(results);
});

router.get('/:id', (req, res) => {
  const data = db.read();
  const c = data.customers.find(c => c.id === Number(req.params.id));
  if (!c) return res.status(404).json({ error: 'Customer not found' });
  res.json(c);
});

router.post('/', (req, res) => {
  const { name, mobile, email, address, pin_code, district, state, electricity_connection_no, sanctioned_load, application_reference_no } = req.body;
  if (!name) return res.status(400).json({ error: 'Name is required' });
  const data = db.read();
  const customer = {
    id: db.nextId('customers'),
    name, mobile: mobile || '', email: email || '', address: address || '',
    pin_code: pin_code || '', district: district || '', state: state || '',
    electricity_connection_no: electricity_connection_no || '',
    sanctioned_load: parseFloat(sanctioned_load) || null,
    application_reference_no: application_reference_no || '',
    created_at: db.now(),
  };
  data.customers.push(customer);
  db.write(data);
  res.status(201).json(customer);
});

router.put('/:id', (req, res) => {
  const data = db.read();
  const idx = data.customers.findIndex(c => c.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Customer not found' });
  const { name, mobile, email, address, pin_code, district, state, electricity_connection_no, sanctioned_load, application_reference_no } = req.body;
  data.customers[idx] = { ...data.customers[idx], name, mobile: mobile || '', email: email || '', address: address || '', pin_code: pin_code || '', district: district || '', state: state || '', electricity_connection_no: electricity_connection_no || '', sanctioned_load: parseFloat(sanctioned_load) || null, application_reference_no: application_reference_no || '' };
  db.write(data);
  res.json(data.customers[idx]);
});

router.delete('/:id', (req, res) => {
  const data = db.read();
  const before = data.customers.length;
  data.customers = data.customers.filter(c => c.id !== Number(req.params.id));
  if (data.customers.length === before) return res.status(404).json({ error: 'Customer not found' });
  db.write(data);
  res.json({ success: true });
});

module.exports = router;
