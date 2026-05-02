import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, Users, FileText, Plus, Phone, Globe, Zap } from 'lucide-react';

const NAV = [
  { to: '/',           label: 'Dashboard',     Icon: LayoutDashboard },
  { to: '/items',      label: 'Items Library',  Icon: Package },
  { to: '/customers',  label: 'Customers',      Icon: Users },
  { to: '/quotations', label: 'Quotations',     Icon: FileText },
];

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside style={{
      width: 240, minWidth: 240, height: '100vh',
      background: '#0B0F1A',
      display: 'flex', flexDirection: 'column', overflow: 'hidden',
      borderRight: '1px solid rgba(255,255,255,0.04)',
    }}>

      {/* ── Brand ── */}
      <div style={{ padding: '20px 16px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, flexShrink: 0,
            background: 'linear-gradient(135deg, #F97316 0%, #fb923c 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(249,115,22,0.4)',
          }}>
            <Zap size={17} color="#fff" fill="#fff" />
          </div>
          <div>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 13, lineHeight: 1.3, letterSpacing: '-0.2px' }}>
              SS Solar Solutions
            </div>
            <div style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10.5, letterSpacing: '0.2px' }}>
              Quotation Manager
            </div>
          </div>
        </div>
      </div>

      {/* ── Divider ── */}
      <div style={{ height: 1, background: 'rgba(255,255,255,0.05)', margin: '0 14px 12px' }} />

      {/* ── Nav ── */}
      <nav style={{ flex: 1, padding: '0 12px', overflowY: 'auto' }}>
        <div style={{
          fontSize: 9, fontWeight: 700, letterSpacing: '0.12em',
          color: 'rgba(255,255,255,0.2)', padding: '0 4px', marginBottom: 6,
          textTransform: 'uppercase',
        }}>
          Main Menu
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 1, paddingLeft: 2 }}>
          {NAV.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `sidebar-item${isActive ? ' active' : ''}`}
            >
              <span className="icon-wrap">
                <Icon size={14} />
              </span>
              {label}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* ── New Quotation CTA ── */}
      <div style={{ padding: '0 12px 12px' }}>
        <div style={{ height: 1, background: 'rgba(255,255,255,0.05)', marginBottom: 12 }} />
        <button
          onClick={() => navigate('/quotations/new')}
          style={{
            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
            padding: '10px 16px', borderRadius: 11,
            background: 'linear-gradient(135deg, #F97316 0%, #fb923c 100%)',
            color: '#fff', fontWeight: 700, fontSize: 12.5, border: 'none', cursor: 'pointer',
            transition: 'all 0.15s ease',
            boxShadow: '0 4px 12px rgba(249,115,22,0.4)',
            letterSpacing: '-0.1px',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(249,115,22,0.55)';
            e.currentTarget.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(249,115,22,0.4)';
            e.currentTarget.style.transform = 'none';
          }}
        >
          <Plus size={14} strokeWidth={2.5} />
          New Quotation
        </button>
      </div>

      {/* ── Footer ── */}
      <div style={{
        padding: '12px 16px 14px',
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Phone size={10} color="rgba(255,255,255,0.22)" />
            <span style={{ color: 'rgba(255,255,255,0.28)', fontSize: 10.5 }}>+91 9415154460</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Globe size={10} color="rgba(255,255,255,0.22)" />
            <span style={{ color: 'rgba(255,255,255,0.28)', fontSize: 10.5 }}>sssolarsolutions.org</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
