import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { SkeletonRow } from '../components/Skeleton';
import { Eye, Pencil, Trash2, FileText, Zap, Plus } from 'lucide-react';

export default function Quotations() {
  const [quotations, setQuotations] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const load = () => {
    setLoading(true);
    api.getQuotations().then(setQuotations).catch(console.error).finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  async function handleDelete(e, id) {
    e.stopPropagation();
    if (!confirm('Delete this quotation? This cannot be undone.')) return;
    await api.deleteQuotation(id);
    load();
  }

  const fmt = (n) => n ? `₹${Number(n).toLocaleString('en-IN')}` : '—';
  const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

  return (
    <div className="page-enter" style={{ padding: '22px 24px' }}>

      {/* Table card */}
      <div style={{ background: '#fff', borderRadius: 18, border: '1px solid #EAEFF6', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 6px 16px rgba(0,0,0,0.04)' }}>
        <div style={{ padding: '16px 22px', borderBottom: '1px solid #F4F6FB', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: '#0D1F38', letterSpacing: '-0.2px' }}>All Quotations</h2>
            <p style={{ margin: 0, fontSize: 11.5, color: '#9baab8', marginTop: 2 }}>
              {loading ? 'Loading…' : `${quotations.length} total`}
            </p>
          </div>
          <button onClick={() => navigate('/quotations/new')} className="btn-primary btn-sm">
            <Plus size={13} strokeWidth={2.5} /> New Quotation
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#0D1F38' }}>
                <th className="table-th">Quotation No.</th>
                <th className="table-th">Date</th>
                <th className="table-th">Customer</th>
                <th className="table-th">System</th>
                <th className="table-th">Rate/kW</th>
                <th className="table-th">Total</th>
                <th className="table-th" style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={7} style={{ padding: 0 }}>
                  {[...Array(6)].map((_, i) => <SkeletonRow key={i} cols={7} />)}
                </td></tr>
              ) : quotations.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div style={{ padding: '64px 24px', textAlign: 'center' }}>
                      <div style={{ width: 56, height: 56, borderRadius: 18, background: '#F8FAFC', border: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                        <FileText size={24} color="#cbd5e1" />
                      </div>
                      <p style={{ margin: 0, color: '#94a3b8', fontSize: 14, fontWeight: 500 }}>No quotations yet</p>
                      <p style={{ margin: '4px 0 16px', color: '#cbd5e1', fontSize: 13 }}>Create your first solar quotation</p>
                      <button onClick={() => navigate('/quotations/new')} className="btn-primary">
                        + New Quotation
                      </button>
                    </div>
                  </td>
                </tr>
              ) : quotations.map(q => {
                const total = (parseFloat(q.system_size_kw || 0) * parseFloat(q.rate_per_kw || 0)) + (q.include_cleaning_kit ? 35000 : 0);
                return (
                  <tr
                    key={q.id}
                    onClick={() => navigate(`/quotations/${q.id}`)}
                    style={{ cursor: 'pointer', transition: 'background 0.12s' }}
                    onMouseEnter={e => e.currentTarget.style.background = '#fafbff'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td className="table-td">
                      <span style={{ background: '#0F2744', color: '#fff', fontSize: 10, fontWeight: 700, padding: '3px 9px', borderRadius: 6 }}>
                        {q.quotation_no}
                      </span>
                    </td>
                    <td className="table-td" style={{ color: '#94a3b8', fontSize: 12 }}>{fmtDate(q.date)}</td>
                    <td className="table-td">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 30, height: 30, borderRadius: 8, background: '#E8F1FB', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <Zap size={13} color="#1B3A5C" />
                        </div>
                        <span style={{ fontWeight: 600, color: '#0F2744', fontSize: 13 }}>{q.customer_name || '—'}</span>
                      </div>
                    </td>
                    <td className="table-td">{q.system_size_kw ? <span style={{ background: '#f0fdf4', color: '#15803d', padding: '2px 8px', borderRadius: 6, fontSize: 12, fontWeight: 600 }}>{q.system_size_kw} kW</span> : '—'}</td>
                    <td className="table-td" style={{ fontWeight: 500 }}>{fmt(q.rate_per_kw)}</td>
                    <td className="table-td">
                      <span style={{ fontWeight: 700, color: '#F97316', fontSize: 14 }}>
                        {total > 0 ? fmt(total) : '—'}
                      </span>
                    </td>
                    <td className="table-td" style={{ textAlign: 'right' }} onClick={e => e.stopPropagation()}>
                      <div style={{ display: 'flex', gap: 4, justifyContent: 'flex-end' }}>
                        <button onClick={() => navigate(`/quotations/${q.id}`)} className="btn-ghost btn-sm" title="View">
                          <Eye size={13} />
                        </button>
                        <button onClick={() => navigate(`/quotations/${q.id}/edit`)} className="btn-ghost btn-sm" title="Edit">
                          <Pencil size={13} />
                        </button>
                        <button onClick={e => handleDelete(e, q.id)} className="btn-ghost btn-sm" title="Delete" style={{ color: '#ef4444' }}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
