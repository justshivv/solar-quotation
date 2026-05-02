const express = require('express');
const router = express.Router();
const { getDb, now } = require('../db');

async function generateQuotationNo(db) {
  const year = new Date().getFullYear();
  const prefix = `SSS-${year}-`;
  
  const result = await db.get(
    "SELECT COUNT(*) as count FROM quotations WHERE quotation_no LIKE ?",
    [`${prefix}%`]
  );
  
  const seq = (result ? result.count : 0) + 1;
  return `${prefix}${String(seq).padStart(3, '0')}`;
}

router.get('/', async (req, res) => {
  try {
    const db = await getDb();
    
    const query = `
      SELECT q.*, c.name as customer_name 
      FROM quotations q 
      LEFT JOIN customers c ON q.customer_id = c.id
      ORDER BY q.created_at DESC
    `;
    const results = await db.all(query);
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const db = await getDb();
    const qId = req.params.id;
    
    const qQuery = `
      SELECT q.*, 
        c.name as customer_name, c.mobile, c.email, c.address, c.pin_code, 
        c.district, c.state, c.electricity_connection_no, c.sanctioned_load, c.application_reference_no
      FROM quotations q 
      LEFT JOIN customers c ON q.customer_id = c.id
      WHERE q.id = ?
    `;
    const quotation = await db.get(qQuery, [qId]);
    
    if (!quotation) return res.status(404).json({ error: 'Quotation not found' });
    
    const itemsQuery = `
      SELECT qi.id as qi_id, qi.quotation_id, qi.qty, qi.uom as qi_uom,
        i.id as item_id, i.name, i.specs, i.rate, i.gst_percent, i.maker_company, i.warranty, i.uom as item_uom
      FROM quotation_items qi
      JOIN items i ON qi.item_id = i.id
      WHERE qi.quotation_id = ?
    `;
    const items = await db.all(itemsQuery, [qId]);
    
    // Map items back to original expected structure
    quotation.items = items.map(row => ({
      id: row.qi_id,
      quotation_id: row.quotation_id,
      item_id: row.item_id,
      qty: row.qty,
      uom: row.qi_uom || row.item_uom,
      name: row.name,
      specs: row.specs,
      rate: row.rate,
      gst_percent: row.gst_percent,
      maker_company: row.maker_company,
      warranty: row.warranty
    }));
    
    res.json(quotation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { customer_id, date, proposed_capacity, existing_capacity, system_size_kw, rate_per_kw,
      include_cleaning_kit, govt_subsidy, net_meter_cost, subsidy_app_charges, notes, items } = req.body;
      
    const db = await getDb();
    const quotation_no = await generateQuotationNo(db);
    const created_at = now();
    const qDate = date || new Date().toISOString().split('T')[0];
    
    // Start transaction
    await db.run('BEGIN TRANSACTION');
    
    const result = await db.run(`
      INSERT INTO quotations (
        quotation_no, date, customer_id, proposed_capacity, existing_capacity, 
        system_size_kw, rate_per_kw, include_cleaning_kit, govt_subsidy, 
        net_meter_cost, subsidy_app_charges, notes, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      quotation_no, qDate, Number(customer_id), parseFloat(proposed_capacity) || null,
      parseFloat(existing_capacity) || 0, parseFloat(system_size_kw) || null, parseFloat(rate_per_kw) || null,
      include_cleaning_kit ? 1 : 0, parseFloat(govt_subsidy) ?? 78000, parseFloat(net_meter_cost) ?? 3700,
      parseFloat(subsidy_app_charges) ?? 1500, notes || '', created_at
    ]);
    
    const qId = result.lastID;
    
    if (Array.isArray(items)) {
      for (const it of items) {
        await db.run(`
          INSERT INTO quotation_items (quotation_id, item_id, qty, uom)
          VALUES (?, ?, ?, ?)
        `, [qId, Number(it.item_id), it.qty, it.uom || 'Nos']);
      }
    }
    
    await db.run('COMMIT');
    
    const newQuotation = await db.get(`
      SELECT q.*, c.name as customer_name 
      FROM quotations q 
      LEFT JOIN customers c ON q.customer_id = c.id
      WHERE q.id = ?
    `, [qId]);
    
    res.status(201).json(newQuotation);
  } catch (error) {
    const db = await getDb();
    await db.run('ROLLBACK');
    res.status(500).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { customer_id, date, proposed_capacity, existing_capacity, system_size_kw, rate_per_kw,
      include_cleaning_kit, govt_subsidy, net_meter_cost, subsidy_app_charges, notes, items } = req.body;
    const qId = req.params.id;
      
    const db = await getDb();
    
    const exists = await db.get('SELECT id FROM quotations WHERE id = ?', [qId]);
    if (!exists) return res.status(404).json({ error: 'Quotation not found' });
    
    await db.run('BEGIN TRANSACTION');
    
    await db.run(`
      UPDATE quotations SET 
        customer_id = ?, date = ?, proposed_capacity = ?, existing_capacity = ?, 
        system_size_kw = ?, rate_per_kw = ?, include_cleaning_kit = ?, govt_subsidy = ?, 
        net_meter_cost = ?, subsidy_app_charges = ?, notes = ?
      WHERE id = ?
    `, [
      Number(customer_id), date, parseFloat(proposed_capacity) || null,
      parseFloat(existing_capacity) || 0, parseFloat(system_size_kw) || null, parseFloat(rate_per_kw) || null,
      include_cleaning_kit ? 1 : 0, parseFloat(govt_subsidy) ?? 78000, parseFloat(net_meter_cost) ?? 3700,
      parseFloat(subsidy_app_charges) ?? 1500, notes || '', qId
    ]);
    
    // Replace items
    await db.run('DELETE FROM quotation_items WHERE quotation_id = ?', [qId]);
    
    if (Array.isArray(items)) {
      for (const it of items) {
        await db.run(`
          INSERT INTO quotation_items (quotation_id, item_id, qty, uom)
          VALUES (?, ?, ?, ?)
        `, [qId, Number(it.item_id), it.qty, it.uom || 'Nos']);
      }
    }
    
    await db.run('COMMIT');
    
    const updatedQuotation = await db.get(`
      SELECT q.*, c.name as customer_name 
      FROM quotations q 
      LEFT JOIN customers c ON q.customer_id = c.id
      WHERE q.id = ?
    `, [qId]);
    
    res.json(updatedQuotation);
  } catch (error) {
    const db = await getDb();
    await db.run('ROLLBACK');
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const db = await getDb();
    const qId = req.params.id;
    
    await db.run('BEGIN TRANSACTION');
    
    const result = await db.run('DELETE FROM quotations WHERE id = ?', [qId]);
    if (result.changes === 0) {
      await db.run('ROLLBACK');
      return res.status(404).json({ error: 'Quotation not found' });
    }
    
    await db.run('DELETE FROM quotation_items WHERE quotation_id = ?', [qId]);
    
    await db.run('COMMIT');
    
    res.json({ success: true });
  } catch (error) {
    const db = await getDb();
    await db.run('ROLLBACK');
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
