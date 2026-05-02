import React, { useEffect, useState } from 'react';
import { api } from '../api';
import Modal from '../components/Modal';
import { SkeletonRow } from '../components/Skeleton';
import { Plus, Pencil, Trash2, Package, Search } from 'lucide-react';

const EMPTY = { name: '', specs: '', rate: '', gst_percent: '', maker_company: '', warranty: '', uom: 'Nos' };
const UOM_OPTIONS = ['Nos', 'Mts', 'Mtr', 'Pair', 'Bag', 'Set', 'kW', 'kWp', 'Sq.mm'];

export default function Items() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    api.getItems().then(setItems).catch(console.error).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const filtered = items.filter(i =>
    i.name.toLowerCase().includes(search.toLowerCase()) ||
    (i.maker_company || '').toLowerCase().includes(search.toLowerCase())
  );

  function openAdd() { setForm(EMPTY); setEditId(null); setError(''); setModal('add'); }
  function openEdit(item) {
    setForm({ name: item.name, specs: item.specs || '', rate: item.rate, gst_percent: item.gst_percent, maker_company: item.maker_company || '', warranty: item.warranty || '', uom: item.uom || 'Nos' });
    setEditId(item.id); setError(''); setModal('edit');
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!form.name.trim()) { setError('Name is required'); return; }
    setSaving(true);
    try {
      const payload = { ...form, rate: parseFloat(form.rate) || 0, gst_percent: parseFloat(form.gst_percent) || 0 };
      if (editId) await api.updateItem(editId, payload);
      else await api.createItem(payload);
      setModal(null); load();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this item?')) return;
    await api.deleteItem(id); load();
  }

  const f = (k) => ({ value: form[k], onChange: (e) => setForm(p => ({ ...p, [k]: e.target.value })) });

  return (
    <div className="page-enter" style={{ padding: '22px 24px' }}>

      <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #EAEFF6', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 6px 16px rgba(0,0,0,0.04)' }}>

        {/* Header */}
        <div style={{ padding: '16px 22px', borderBottom: '1px solid #F4F6FB', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#0D1F38', letterSpacing: '-0.2px' }}>Items Library</h2>
            <p style={{ margin: 0, fontSize: 11.5, color: '#9baab8', marginTop: 2 }}>
              {loading ? 'Loading…' : `${filtered.length} components`}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Search size={13} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#9baab8' }} />
              <input
                style={{ paddingLeft: 32, paddingRight: 12, paddingTop: 7, paddingBottom: 7, border: '1px solid #EAEFF6', borderRadius: 10, fontSize: 12.5, background: '#F4F6FB', outline: 'none', width: 200, color: '#111827' }}
                placeholder="Search items..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <button onClick={openAdd} className="btn-primary btn-sm">
              <Plus size={13} strokeWidth={2.5} /> Add Item
            </button>
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#0D1F38' }}>
                <th className="table-th">#</th>
                <th className="table-th">Name</th>
                <th className="table-th">Specs</th>
                <th className="table-th">Maker</th>
                <th className="table-th">Rate (₹)</th>
                <th className="table-th">GST</th>
                <th className="table-th">Warranty</th>
                <th className="table-th">UOM</th>
                <th className="table-th" style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={9} style={{ padding: 0 }}>
                  {[...Array(6)].map((_, i) => <SkeletonRow key={i} cols={9} />)}
                </td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={9}>
                  <div style={{ padding: '60px 24px', textAlign: 'center' }}>
                    <div style={{ width: 52, height: 52, borderRadius: 16, background: '#F8FAFC', border: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                      <Package size={22} color="#cbd5e1" />
                    </div>
                    <p style={{ margin: 0, color: '#94a3b8', fontSize: 14 }}>No items found</p>
                    <button onClick={openAdd} className="btn-primary btn-sm" style={{ marginTop: 12 }}>Add first item</button>
                  </div>
                </td></tr>
              ) : filtered.map((item, idx) => (
                <tr key={item.id}
                  style={{ transition: 'background 0.12s' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#fafbff'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td className="table-td" style={{ color: '#cbd5e1', fontWeight: 600, width: 48 }}>{idx + 1}</td>
                  <td className="table-td" style={{ fontWeight: 600, color: '#0F2744' }}>{item.name}</td>
                  <td className="table-td" style={{ maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.specs}</td>
                  <td className="table-td">{item.maker_company || '—'}</td>
                  <td className="table-td" style={{ fontWeight: 600, color: '#F97316' }}>₹{Number(item.rate).toLocaleString('en-IN')}</td>
                  <td className="table-td">
                    <span style={{ background: '#f0fdf4', color: '#15803d', padding: '2px 8px', borderRadius: 6, fontSize: 12, fontWeight: 600 }}>{item.gst_percent}%</span>
                  </td>
                  <td className="table-td" style={{ fontSize: 12 }}>{item.warranty || '—'}</td>
                  <td className="table-td">
                    <span style={{ background: '#F8FAFC', border: '1px solid #e2e8f0', color: '#64748b', padding: '2px 8px', borderRadius: 6, fontSize: 12, fontWeight: 600 }}>{item.uom}</span>
                  </td>
                  <td className="table-td" style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: 4, justifyContent: 'flex-end' }}>
                      <button onClick={() => openEdit(item)} className="btn-ghost btn-sm" title="Edit"><Pencil size={13} /></button>
                      <button onClick={() => handleDelete(item.id)} className="btn-ghost btn-sm" title="Delete" style={{ color: '#ef4444' }}><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {modal && (
        <Modal title={modal === 'add' ? 'Add New Item' : 'Edit Item'} onClose={() => setModal(null)}>
          <form onSubmit={handleSave} className="space-y-4">
            {error && <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', fontSize: 13, padding: '10px 14px', borderRadius: 10 }}>{error}</div>}
            <div>
              <label className="label">Item Name *</label>
              <input className="input" placeholder="e.g. Monocrystalline Solar Panel" {...f('name')} />
            </div>
            <div>
              <label className="label">Specs / Description</label>
              <input className="input" placeholder="e.g. 610W DCR, MNRE Approved" {...f('specs')} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div>
                <label className="label">Rate (₹)</label>
                <input className="input" type="number" min="0" step="0.01" placeholder="0.00" {...f('rate')} />
              </div>
              <div>
                <label className="label">GST %</label>
                <input className="input" type="number" min="0" max="100" step="0.01" placeholder="5" {...f('gst_percent')} />
              </div>
            </div>
            <div>
              <label className="label">Maker / Brand</label>
              <input className="input" placeholder="e.g. Loom Solar / Rhine" {...f('maker_company')} />
            </div>
            <div>
              <label className="label">Warranty</label>
              <input className="input" placeholder="e.g. 25 Years Performance" {...f('warranty')} />
            </div>
            <div>
              <label className="label">Unit of Measure (UOM)</label>
              <select className="input" {...f('uom')}>
                {UOM_OPTIONS.map(u => <option key={u} value={u}>{u}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', gap: 10, paddingTop: 4 }}>
              <button type="submit" disabled={saving} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>{saving ? 'Saving…' : 'Save Item'}</button>
              <button type="button" onClick={() => setModal(null)} className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
