import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

export default function Modal({ title, onClose, children, wide }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);

    /* Lock scroll on both body and the <main> scroller inside App */
    const prevBody = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const main = document.querySelector('main');
    const prevMain = main ? main.style.overflow : '';
    if (main) main.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevBody;
      if (main) main.style.overflow = prevMain;
    };
  }, [onClose]);

  /*
    createPortal renders the modal as a direct child of <body>.
    This bypasses the App root div's overflow:hidden entirely —
    the modal can never be clipped by any ancestor.
  */
  return createPortal(
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
        background: 'rgba(11,15,26,0.54)',
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          maxWidth: wide ? 640 : 480,
          maxHeight: 'calc(100vh - 48px)',
          background: '#fff',
          borderRadius: 20,
          boxShadow: '0 24px 80px rgba(0,0,0,0.25), 0 0 0 1px rgba(0,0,0,0.06)',
          overflow: 'hidden',
        }}
      >
        {/* Header — fixed, never scrolls */}
        <div style={{
          flexShrink: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '16px 22px',
          borderBottom: '1px solid #F0F4FA',
        }}>
          <h2 style={{
            margin: 0, fontSize: 15, fontWeight: 700,
            color: '#0D1F38', letterSpacing: '-0.2px',
          }}>
            {title}
          </h2>
          <button
            onClick={onClose}
            style={{
              width: 30, height: 30, borderRadius: 8,
              border: '1px solid #EAEFF6', background: '#F4F6FB',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: '#9baab8', transition: 'all 0.14s',
              flexShrink: 0,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = '#fee2e2';
              e.currentTarget.style.color = '#dc2626';
              e.currentTarget.style.borderColor = '#fecaca';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = '#F4F6FB';
              e.currentTarget.style.color = '#9baab8';
              e.currentTarget.style.borderColor = '#EAEFF6';
            }}
          >
            <X size={14} strokeWidth={2.5} />
          </button>
        </div>

        {/*
          Body — scrollable when content exceeds the panel height.
          minHeight:0 overrides flexbox's default min-height:auto so the
          panel's maxHeight cap is actually respected.
        */}
        <div style={{
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          padding: '20px 22px 24px',
        }}>
          {children}
        </div>
      </div>
    </div>,
    document.body   /* ← portal target: escapes all parent clipping */
  );
}
