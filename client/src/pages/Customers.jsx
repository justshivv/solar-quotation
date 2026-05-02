import React, { useEffect, useState } from 'react';
import { api } from '../api';
import Modal from '../components/Modal';
import { SkeletonRow } from '../components/Skeleton';
import { Plus, Pencil, Trash2, Users, Search, MapPin } from 'lucide-react';

const EMPTY = { name: '', mobile: '', email: '', address: '', pin_code: '', district: '', state: 'Uttar Pradesh', electricity_connection_no: '', sanctioned_load: '', application_reference_no: '' };

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = (q = '') => {
    setLoading(true);
    api.getCustomers(q).then(setCustomers).catch(console.error).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  function openAdd() { setForm(EMPTY); setEditId(null); setError(''); setModal('add'); }
  function openEdit(c) {
    setForm({ name: c.name, mobile: c.mobile || '', email: c.email || '', address: c.address || '', pin_code: c.pin_code || '', district: c.district || '', state: c.state || 'Uttar Pradesh', electricity_connection_no: c.electricity_connection_no || '', sanctioned_load: c.sanctioned_load || '', application_reference_no: c.application_reference_no || '' });
    setEditId(c.id); setError(''); setModal('edit');
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!form.name.trim()) { setError('Name is required'); return; }
    setSaving(true);
    try {
      const payload = { ...form, sanctioned_load: parseFloat(form.sanctioned_load) || null };
      if (editId) await api.updateCustomer(editId, payload);
      else await api.createCustomer(payload);
      setModal(null); load();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this customer?')) return;
    await api.deleteCustomer(id); load();
  }

  const f = (k) => ({ value: form[k], onChange: (e) => setForm(p => ({ ...p, [k]: e.target.value })) });

  function initials(name) {
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  }

  const COLORS = ['#E8F1FB', '#fff7ed', '#f0fdf4', '#fdf4ff', '#fff1f2'];
  const TEXT_COLORS = ['#1B3A5C', '#9a3412', '#15803d', '#7e22ce', '#9f1239'];

  return (
    <div className="page-enter" style={{ padding: '22px 24px' }}>

      <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #EAEFF6', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 6px 16px rgba(0,0,0,0.04)' }}>

        {/* Header */}
        <div style={{ padding: '16px 22px', borderBottom: '1px solid #F4F6FB', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#0D1F38', letterSpacing: '-0.2px' }}>Customers</h2>
            <p style={{ margin: 0, fontSize: 11.5, color: '#9baab8', marginTop: 2 }}>
              {loading ? 'Loading…' : `${customers.length} registered`}
            </p>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Search size={13} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: '#9baab8' }} />
              <input
                style={{ paddingLeft: 32, paddingRight: 12, paddingTop: 7, paddingBottom: 7, border: '1px solid #EAEFF6', borderRadius: 10, fontSize: 12.5, background: '#F4F6FB', outline: 'none', width: 200, color: '#111827' }}
                placeholder="Search customers..."
                value={search}
                onChange={e => { setSearch(e.target.value); load(e.target.value); }}
              />
            </div>
            <button onClick={openAdd} className="btn-primary btn-sm">
              <Plus size={13} strokeWidth={2.5} /> Add Customer
            </button>
          </div>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#0D1F38' }}>
                <th className="table-th">Customer</th>
                <th className="table-th">Mobile</th>
                <th className="table-th">Email</th>
                <th className="table-th">Location</th>
                <th className="table-th">Connection No.</th>
                <th className="table-th" style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} style={{ padding: 0 }}>
                  {[...Array(5)].map((_, i) => <SkeletonRow key={i} cols={6} />)}
                </td></tr>
              ) : customers.length === 0 ? (
                <tr><td colSpan={6}>
                  <div style={{ padding: '60px 24px', textAlign: 'center' }}>
                    <div style={{ width: 52, height: 52, borderRadius: 16, background: '#F4F6FB', border: '1px solid #EAEFF6', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                      <Users size={22} color="#c4cdd9" strokeWidth={1.5} />
                    </div>
                    <p style={{ margin: 0, color: '#6b7f96', fontSize: 13.5, fontWeight: 600 }}>No customers yet</p>
                    <button onClick={openAdd} className="btn-primary btn-sm" style={{ marginTop: 14 }}>Add first customer</button>
                  </div>
                </td></tr>
              ) : customers.map((c, idx) => (
                <tr key={c.id}
                  style={{ transition: 'background 0.12s' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#fafbff'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td className="table-td">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 34, height: 34, borderRadius: 10, flexShrink: 0,
                        background: COLORS[idx % COLORS.length],
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 12, fontWeight: 700, color: TEXT_COLORS[idx % TEXT_COLORS.length],
                      }}>
                        {initials(c.name)}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, color: '#0F2744', fontSize: 13 }}>{c.name}</div>
                        {c.application_reference_no && <div style={{ fontSize: 11, color: '#94a3b8' }}>{c.application_reference_no}</div>}
                      </div>
                    </div>
                  </td>
                  <td className="table-td" style={{ fontWeight: 500 }}>{c.mobile || '—'}</td>
                  <td className="table-td" style={{ color: '#94a3b8', fontSize: 12 }}>{c.email || '—'}</td>
                  <td className="table-td">
                    {c.district ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <MapPin size={12} color="#94a3b8" />
                        <span style={{ fontSize: 12 }}>{c.district}{c.state ? `, ${c.state}` : ''}</span>
                      </div>
                    ) : '—'}
                  </td>
                  <td className="table-td" style={{ fontSize: 12, color: '#64748b' }}>{c.electricity_connection_no || '—'}</td>
                  <td className="table-td" style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: 4, justifyContent: 'flex-end' }}>
                      <button onClick={() => openEdit(c)} className="btn-ghost btn-sm" title="Edit"><Pencil size={13} /></button>
                      <button onClick={() => handleDelete(c.id)} className="btn-ghost btn-sm" title="Delete" style={{ color: '#ef4444' }}><Trash2 size={13} /></button>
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
        <Modal title={modal === 'add' ? 'Add New Customer' : 'Edit Customer'} onClose={() => setModal(null)} wide>
          <form onSubmit={handleSave} className="space-y-4">
            {error && <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', fontSize: 13, padding: '10px 14px', borderRadius: 10 }}>{error}</div>}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div style={{ gridColumn: '1 / -1' }}>
                <label className="label">Full Name *</label>
                <input className="input" placeholder="e.g. Ramesh Kumar" {...f('name')} />
              </div>
              <div>
                <label className="label">Mobile No.</label>
                <input className="input" placeholder="+91 9XXXXXXXXX" {...f('mobile')} />
              </div>
              <div>
                <label className="label">Email ID</label>
                <input className="input" type="email" placeholder="email@example.com" {...f('email')} />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label className="label">Installation Address</label>
                <textarea className="input" rows={2} placeholder="Full address..." {...f('address')} />
              </div>
              <div>
                <label className="label">PIN Code</label>
                <input className="input" placeholder="208011" {...f('pin_code')} />
              </div>
              <div>
                <label className="label">District</label>
                <input className="input" placeholder="Kanpur" {...f('district')} />
              </div>
              <div>
                <label className="label">State</label>
                <input className="input" placeholder="Uttar Pradesh" {...f('state')} />
              </div>
              <div>
                <label className="label">Electricity Connection No.</label>
                <input className="input" placeholder="KESCO-XXXX" {...f('electricity_connection_no')} />
              </div>
              <div>
                <label className="label">Sanctioned Load (kW)</label>
                <input className="input" type="number" step="0.1" min="0" placeholder="5" {...f('sanctioned_load')} />
              </div>
              <div>
                <label className="label">Application Reference No.</label>
                <input className="input" placeholder="MNRE/UP/2026/XXXX" {...f('application_reference_no')} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, paddingTop: 4 }}>
              <button type="submit" disabled={saving} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>{saving ? 'Saving…' : 'Save Customer'}</button>
              <button type="button" onClick={() => setModal(null)} className="btn-secondary" style={{ flex: 1, justifyContent: 'center' }}>Cancel</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
