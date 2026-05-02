const express = require('express');
const router = express.Router();
const db = require('../db');

function generateQuotationNo(data) {
  const year = new Date().getFullYear();
  const existing = data.quotations.filter(q => q.quotation_no && q.quotation_no.startsWith(`SSS-${year}-`));
  const seq = existing.length + 1;
  return `SSS-${year}-${String(seq).padStart(3, '0')}`;
}

function withCustomer(q, customers) {
  const c = customers.find(c => c.id === q.customer_id) || {};
  return { ...q, customer_name: c.name || '' };
}

function withFull(q, data) {
  const c = data.customers.find(c => c.id === q.customer_id) || {};
  const items = data.quotation_items
    .filter(qi => qi.quotation_id === q.id)
    .map(qi => {
      const item = data.items.find(i => i.id === qi.item_id) || {};
      return { ...item, ...qi, id: qi.id };
    });
  return {
    ...q,
    customer_name: c.name || '', mobile: c.mobile || '', email: c.email || '',
    address: c.address || '', pin_code: c.pin_code || '', district: c.district || '',
    state: c.state || '', electricity_connection_no: c.electricity_connection_no || '',
    sanctioned_load: c.sanctioned_load || null, application_reference_no: c.application_reference_no || '',
    items,
  };
}

router.get('/', (req, res) => {
  const data = db.read();
  const result = data.quotations
    .map(q => withCustomer(q, data.customers))
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  res.json(result);
});

router.get('/:id', (req, res) => {
  const data = db.read();
  const q = data.quotations.find(q => q.id === Number(req.params.id));
  if (!q) return res.status(404).json({ error: 'Quotation not found' });
  res.json(withFull(q, data));
});

router.post('/', (req, res) => {
  const { customer_id, date, proposed_capacity, existing_capacity, system_size_kw, rate_per_kw,
    include_cleaning_kit, govt_subsidy, net_meter_cost, subsidy_app_charges, notes, items } = req.body;
  const data = db.read();
  const q = {
    id: db.nextId('quotations'),
    quotation_no: generateQuotationNo(data),
    date: date || new Date().toISOString().split('T')[0],
    customer_id: Number(customer_id),
    proposed_capacity: parseFloat(proposed_capacity) || null,
    existing_capacity: parseFloat(existing_capacity) || 0,
    system_size_kw: parseFloat(system_size_kw) || null,
    rate_per_kw: parseFloat(rate_per_kw) || null,
    include_cleaning_kit: include_cleaning_kit ? 1 : 0,
    govt_subsidy: parseFloat(govt_subsidy) ?? 78000,
    net_meter_cost: parseFloat(net_meter_cost) ?? 3700,
    subsidy_app_charges: parseFloat(subsidy_app_charges) ?? 1500,
    notes: notes || '',
    created_at: db.now(),
  };
  data.quotations.push(q);
  if (Array.isArray(items)) {
    items.forEach(it => {
      data.quotation_items.push({
        id: db.nextId('qi'), quotation_id: q.id,
        item_id: Number(it.item_id), qty: it.qty, uom: it.uom || 'Nos',
      });
    });
  }
  db.write(data);
  res.status(201).json(withCustomer(q, data.customers));
});

router.put('/:id', (req, res) => {
  const data = db.read();
  const idx = data.quotations.findIndex(q => q.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Quotation not found' });
  const { customer_id, date, proposed_capacity, existing_capacity, system_size_kw, rate_per_kw,
    include_cleaning_kit, govt_subsidy, net_meter_cost, subsidy_app_charges, notes, items } = req.body;
  data.quotations[idx] = {
    ...data.quotations[idx],
    customer_id: Number(customer_id), date,
    proposed_capacity: parseFloat(proposed_capacity) || null,
    existing_capacity: parseFloat(existing_capacity) || 0,
    system_size_kw: parseFloat(system_size_kw) || null,
    rate_per_kw: parseFloat(rate_per_kw) || null,
    include_cleaning_kit: include_cleaning_kit ? 1 : 0,
    govt_subsidy: parseFloat(govt_subsidy) ?? 78000,
    net_meter_cost: parseFloat(net_meter_cost) ?? 3700,
    subsidy_app_charges: parseFloat(subsidy_app_charges) ?? 1500,
    notes: notes || '',
  };
  data.quotation_items = data.quotation_items.filter(qi => qi.quotation_id !== Number(req.params.id));
  if (Array.isArray(items)) {
    items.forEach(it => {
      data.quotation_items.push({
        id: db.nextId('qi'), quotation_id: Number(req.params.id),
        item_id: Number(it.item_id), qty: it.qty, uom: it.uom || 'Nos',
      });
    });
  }
  db.write(data);
  res.json(data.quotations[idx]);
});

router.delete('/:id', (req, res) => {
  const data = db.read();
  const before = data.quotations.length;
  data.quotations = data.quotations.filter(q => q.id !== Number(req.params.id));
  if (data.quotations.length === before) return res.status(404).json({ error: 'Quotation not found' });
  data.quotation_items = data.quotation_items.filter(qi => qi.quotation_id !== Number(req.params.id));
  db.write(data);
  res.json({ success: true });
});

module.exports = router;
