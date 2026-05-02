import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { Skeleton, SkeletonCard, SkeletonRow } from '../components/Skeleton';
import {
  FileText, Users, Package, ArrowUpRight, Zap,
  CalendarDays, TrendingUp, Sun,
} from 'lucide-react';

/* ── Stat card ─────────────────────────────────────── */
function StatCard({ icon: Icon, label, value, iconColor, iconBg, accentColor, loading, onClick }) {
  if (loading) {
    return (
      <SkeletonCard>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
          <Skeleton width={44} height={44} borderRadius={12} />
          <Skeleton width={52} height={22} borderRadius={20} />
        </div>
        <Skeleton width={56} height={38} borderRadius={8} style={{ marginBottom: 10 }} />
        <Skeleton width={110} height={13} borderRadius={6} />
      </SkeletonCard>
    );
  }

  return (
    <button
      onClick={onClick}
      style={{
        background: '#fff',
        border: '1px solid #EAEFF6',
        borderTop: `3px solid ${accentColor}`,
        borderRadius: 16,
        padding: '22px 22px 20px',
        textAlign: 'left',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        width: '100%',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
        position: 'relative', overflow: 'hidden',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-3px)';
        e.currentTarget.style.boxShadow = `0 12px 28px rgba(0,0,0,0.08), 0 0 0 1px ${accentColor}20`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'none';
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.04)';
      }}
    >
      {/* Subtle radial glow */}
      <div style={{
        position: 'absolute', top: -30, right: -30,
        width: 100, height: 100, borderRadius: '50%',
        background: `radial-gradient(circle, ${accentColor}12 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12, background: iconBg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 4px 10px ${accentColor}1A`,
        }}>
          <Icon size={20} color={iconColor} strokeWidth={1.8} />
        </div>
        <ArrowUpRight size={14} color={accentColor} strokeWidth={2.5}
          style={{ opacity: 0.6, marginTop: 4 }} />
      </div>

      <div style={{
        fontSize: 38, fontWeight: 800, color: '#0D1F38',
        letterSpacing: '-2px', lineHeight: 1, marginBottom: 8,
      }}>
        {value ?? <span style={{ fontSize: 28, opacity: 0.3 }}>—</span>}
      </div>
      <div style={{ fontSize: 12.5, color: '#8898aa', fontWeight: 500 }}>{label}</div>
    </button>
  );
}

/* ── Recent quotation row ───────────────────────────── */
function QuotationRow({ q, onClick, isLast }) {
  const total = (parseFloat(q.system_size_kw || 0) * parseFloat(q.rate_per_kw || 0))
    + (q.include_cleaning_kit ? 35000 : 0);
  const fmt = (n) => n ? `₹${Number(n).toLocaleString('en-IN')}` : '—';
  const fmtDate = (d) => d
    ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    : '—';

  return (
    <div
      onClick={onClick}
      style={{
        display: 'grid',
        gridTemplateColumns: '32px 1fr 90px 80px',
        alignItems: 'center',
        gap: 14,
        padding: '12px 20px',
        cursor: 'pointer',
        borderBottom: isLast ? 'none' : '1px solid #F5F7FA',
        transition: 'background 0.12s',
      }}
      onMouseEnter={e => e.currentTarget.style.background = '#FAFBFF'}
      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
    >
      <div style={{
        width: 32, height: 32, borderRadius: 9, flexShrink: 0,
        background: 'linear-gradient(135deg, #E8F1FB, #dbeafe)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Zap size={13} color="#2D5F8A" strokeWidth={2} />
      </div>

      <div style={{ minWidth: 0 }}>
        <div style={{
          fontSize: 13, fontWeight: 600, color: '#111827',
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>{q.customer_name || '—'}</div>
        <div style={{ fontSize: 10.5, color: '#9baab8', marginTop: 1 }}>
          {q.quotation_no} · {fmtDate(q.date)}
        </div>
      </div>

      <div style={{ textAlign: 'right' }}>
        {q.system_size_kw
          ? <span style={{
              fontSize: 11, fontWeight: 700, color: '#059669',
              background: '#ecfdf5', padding: '2px 8px', borderRadius: 20,
            }}>{q.system_size_kw} kW</span>
          : <span style={{ color: '#cbd5e1', fontSize: 12 }}>—</span>
        }
      </div>

      <div style={{ textAlign: 'right' }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: '#F97316' }}>
          {total > 0 ? fmt(total) : '—'}
        </span>
      </div>
    </div>
  );
}

/* ── Dashboard ─────────────────────────────────────── */
export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([
      api.getStats().then(setStats),
      api.getQuotations().then(list => setRecent(list.slice(0, 7))),
    ]).finally(() => setLoading(false));
  }, []);

  const greetHour = new Date().getHours();
  const greeting = greetHour < 12 ? 'Good morning' : greetHour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="page-enter" style={{ padding: '22px 24px', maxWidth: 1160 }}>

      {/* ── Greeting row ── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
            <Sun size={15} color="#F97316" />
            <span style={{ fontSize: 12.5, color: '#8898aa', fontWeight: 500 }}>
              {greeting}, SS Solar Solutions
            </span>
          </div>
          <h2 style={{
            fontSize: 20, fontWeight: 800, color: '#0D1F38',
            margin: 0, letterSpacing: '-0.5px', lineHeight: 1,
          }}>
            Quotation Overview
          </h2>
        </div>

        {/* Info chips */}
        <div style={{ display: 'flex', gap: 8 }}>
          {[
            { icon: CalendarDays, label: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) },
            { icon: TrendingUp, label: 'Kanpur, UP' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '6px 12px', borderRadius: 20,
              background: '#fff', border: '1px solid #EAEFF6',
              boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
            }}>
              <Icon size={12} color="#9baab8" />
              <span style={{ fontSize: 11.5, color: '#4a6080', fontWeight: 500 }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Stat cards ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 20 }}>
        <StatCard
          icon={FileText} label="Total Quotations" value={stats?.quotations}
          iconColor="#1B3A5C" iconBg="#E8F1FB" accentColor="#1B3A5C"
          loading={loading} onClick={() => navigate('/quotations')}
        />
        <StatCard
          icon={Users} label="Total Customers" value={stats?.customers}
          iconColor="#7c3aed" iconBg="#ede9fe" accentColor="#7c3aed"
          loading={loading} onClick={() => navigate('/customers')}
        />
        <StatCard
          icon={Package} label="Items in Library" value={stats?.items}
          iconColor="#F97316" iconBg="#fff3e8" accentColor="#F97316"
          loading={loading} onClick={() => navigate('/items')}
        />
      </div>

      {/* ── Main content grid ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 16 }}>

        {/* Recent quotations panel */}
        <div style={{
          background: '#fff', borderRadius: 18,
          border: '1px solid #EAEFF6',
          overflow: 'hidden',
          boxShadow: '0 1px 3px rgba(0,0,0,0.04), 0 6px 16px rgba(0,0,0,0.04)',
        }}>
          {/* Panel header */}
          <div style={{
            padding: '14px 20px 13px',
            borderBottom: '1px solid #F4F6FB',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <div>
              <span style={{ fontSize: 14, fontWeight: 700, color: '#0D1F38', letterSpacing: '-0.2px' }}>
                Recent Quotations
              </span>
            </div>
            <button
              onClick={() => navigate('/quotations')}
              style={{
                display: 'flex', alignItems: 'center', gap: 4,
                fontSize: 11.5, fontWeight: 600, color: '#2D5F8A',
                background: '#EBF3FF', padding: '4px 10px', borderRadius: 20,
                border: 'none', cursor: 'pointer', transition: 'all 0.12s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#D9ECFF'}
              onMouseLeave={e => e.currentTarget.style.background = '#EBF3FF'}
            >
              View all <ArrowUpRight size={11} strokeWidth={2.5} />
            </button>
          </div>

          {/* Column headers */}
          {!loading && recent.length > 0 && (
            <div style={{
              display: 'grid', gridTemplateColumns: '32px 1fr 90px 80px',
              gap: 14, padding: '8px 20px',
              borderBottom: '1px solid #F4F6FB',
              background: '#FAFBFF',
            }}>
              {['', 'Customer', 'System', 'Total'].map((h, i) => (
                <div key={i} style={{
                  fontSize: 9.5, fontWeight: 700, letterSpacing: '0.1em',
                  color: '#9baab8', textTransform: 'uppercase',
                  textAlign: i > 1 ? 'right' : 'left',
                }}>{h}</div>
              ))}
            </div>
          )}

          {/* Rows */}
          {loading ? (
            <div>
              {[...Array(5)].map((_, i) => (
                <SkeletonRow key={i} cols={4}
                  style={{ borderBottom: i < 4 ? '1px solid #F5F7FA' : 'none' }}
                />
              ))}
            </div>
          ) : recent.length === 0 ? (
            <div style={{ padding: '56px 24px', textAlign: 'center' }}>
              <div style={{
                width: 52, height: 52, borderRadius: 16,
                background: '#F4F6FB', border: '1px solid #EAEFF6',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 14px',
              }}>
                <FileText size={22} color="#c4cdd9" strokeWidth={1.5} />
              </div>
              <p style={{ margin: '0 0 4px', color: '#6b7f96', fontSize: 13.5, fontWeight: 600 }}>
                No quotations yet
              </p>
              <p style={{ margin: '0 0 18px', color: '#9baab8', fontSize: 12 }}>
                Create your first solar system quotation
              </p>
              <button onClick={() => navigate('/quotations/new')} className="btn-primary btn-sm">
                Create quotation
              </button>
            </div>
          ) : recent.map((q, i) => (
            <QuotationRow
              key={q.id} q={q}
              onClick={() => navigate(`/quotations/${q.id}`)}
              isLast={i === recent.length - 1}
            />
          ))}
        </div>

        {/* Right panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>

          {/* Quick links */}
          <div style={{
            background: '#fff', borderRadius: 18,
            border: '1px solid #EAEFF6',
            overflow: 'hidden',
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          }}>
            <div style={{ padding: '13px 18px 10px', borderBottom: '1px solid #F4F6FB' }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#0D1F38' }}>Quick Links</span>
            </div>
            <div style={{ padding: '8px 10px 10px' }}>
              {[
                { label: 'All Quotations', sub: 'Browse & manage', path: '/quotations', color: '#1B3A5C', bg: '#EBF3FF' },
                { label: 'Customers',      sub: 'View client records', path: '/customers', color: '#7c3aed', bg: '#F3EEFF' },
                { label: 'Items Library',  sub: 'Component catalog',  path: '/items',      color: '#F97316', bg: '#FFF3E8' },
              ].map(({ label, sub, path, color, bg }) => (
                <button
                  key={path}
                  onClick={() => navigate(path)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 11,
                    width: '100%', textAlign: 'left',
                    padding: '9px 10px', borderRadius: 10,
                    border: 'none', background: 'transparent', cursor: 'pointer',
                    transition: 'background 0.12s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#F8FAFF'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <div style={{
                    width: 32, height: 32, borderRadius: 9, flexShrink: 0,
                    background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: color }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 600, color: '#111827' }}>{label}</div>
                    <div style={{ fontSize: 11, color: '#9baab8' }}>{sub}</div>
                  </div>
                  <ArrowUpRight size={12} color={color} style={{ opacity: 0.6 }} />
                </button>
              ))}
            </div>
          </div>

          {/* Company info card */}
          <div style={{
            borderRadius: 18, padding: '16px 18px',
            background: 'linear-gradient(145deg, #0B0F1A 0%, #0D1F38 100%)',
            border: '1px solid rgba(255,255,255,0.05)',
            boxShadow: '0 4px 16px rgba(11,15,26,0.2)',
            position: 'relative', overflow: 'hidden',
          }}>
            {/* Glow */}
            <div style={{
              position: 'absolute', top: -40, right: -40, width: 120, height: 120,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(249,115,22,0.15) 0%, transparent 70%)',
              pointerEvents: 'none',
            }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, position: 'relative' }}>
              <div style={{
                width: 32, height: 32, borderRadius: 9,
                background: 'linear-gradient(135deg, #F97316, #fb923c)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 10px rgba(249,115,22,0.4)',
              }}>
                <Sun size={15} color="#fff" />
              </div>
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#fff' }}>SS Solar Solutions</div>
                <div style={{ fontSize: 10.5, color: 'rgba(255,255,255,0.4)' }}>Solar EPC Partner</div>
              </div>
            </div>
            <p style={{
              margin: 0, fontSize: 11.5, color: 'rgba(255,255,255,0.45)',
              lineHeight: 1.7, position: 'relative',
            }}>
              Grid-connected & off-grid solar systems. MNRE approved installations across Uttar Pradesh.
            </p>
            <div style={{
              marginTop: 14, paddingTop: 12,
              borderTop: '1px solid rgba(255,255,255,0.07)',
              display: 'flex', alignItems: 'center', gap: 6, position: 'relative',
            }}>
              <div className="live-dot" />
              <span style={{ fontSize: 10.5, color: 'rgba(255,255,255,0.35)', fontWeight: 500 }}>
                System online · Kanpur 208011
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
