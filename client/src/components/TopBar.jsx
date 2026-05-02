import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const TITLES = {
  '/':               { label: 'Dashboard',     sub: 'Overview & quick access' },
  '/items':          { label: 'Items Library',  sub: 'Solar components catalog' },
  '/customers':      { label: 'Customers',      sub: 'Client records & details' },
  '/quotations':     { label: 'Quotations',     sub: 'All generated quotations' },
  '/quotations/new': { label: 'New Quotation',  sub: 'Build a solar system quotation' },
};

function useClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(t);
  }, []);
  return time;
}

export default function TopBar() {
  const { pathname } = useLocation();
  const now = useClock();

  const isEdit = pathname.match(/^\/quotations\/\d+\/edit$/);
  const isView = pathname.match(/^\/quotations\/\d+$/) && !isEdit;

  const info = TITLES[pathname]
    || (isEdit ? { label: 'Edit Quotation',    sub: 'Update quotation details' } : null)
    || (isView ? { label: 'Quotation Details', sub: 'Preview & export PDF' } : null)
    || { label: 'SS Solar Solutions', sub: '' };

  const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  const dateStr = now.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });

  return (
    <header style={{
      height: 56, flexShrink: 0,
      background: '#fff',
      borderBottom: '1px solid #EAEFF6',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 24px',
      boxShadow: '0 1px 0 #EAEFF6',
      zIndex: 10,
    }}>
      {/* Left: breadcrumb + title */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 1 }}>
          <span style={{ fontSize: 10, color: '#b0bbc9', fontWeight: 500, letterSpacing: '0.2px' }}>
            SS Solar Solutions
          </span>
          <ChevronRight size={10} color="#cdd6e0" strokeWidth={2} />
          <span style={{ fontSize: 10, color: '#7a8da0', fontWeight: 600 }}>{info.label}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
          <h1 style={{
            fontSize: 15, fontWeight: 700, color: '#0D1F38', margin: 0,
            lineHeight: 1, letterSpacing: '-0.3px',
          }}>
            {info.label}
          </h1>
          {info.sub && (
            <span style={{ fontSize: 11.5, color: '#9baab8', fontWeight: 400 }}>{info.sub}</span>
          )}
        </div>
      </div>

      {/* Right: live clock + avatar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>

        {/* Clock pill */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '5px 12px', borderRadius: 20,
          background: '#F4F6FB',
          border: '1px solid #EAEFF6',
        }}>
          <div className="live-dot" />
          <span style={{ fontSize: 11.5, color: '#4a6080', fontWeight: 600, letterSpacing: '0.2px' }}>
            {timeStr}
          </span>
          <span style={{ fontSize: 10.5, color: '#9baab8' }}>{dateStr}</span>
        </div>

        {/* Avatar */}
        <div style={{
          width: 32, height: 32, borderRadius: 9, flexShrink: 0, cursor: 'default',
          background: 'linear-gradient(135deg, #F97316 0%, #fb923c 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 2px 8px rgba(249,115,22,0.3)',
        }}>
          <span style={{ color: '#fff', fontSize: 11, fontWeight: 800, letterSpacing: '-0.5px' }}>SS</span>
        </div>
      </div>
    </header>
  );
}
