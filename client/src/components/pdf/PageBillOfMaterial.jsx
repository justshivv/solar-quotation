import React from 'react';
import PdfHeader from './PdfHeader';
import PdfFooter from './PdfFooter';

const NAVY = '#1B3A5C';
const LIGHT = '#F5FAFD';

const fontBase = 'Arial, Helvetica, sans-serif';

const th = {
  border: '1.5px solid #9BB8CC',
  padding: '10px 10px',
  fontWeight: 700,
  fontSize: 13,
  color: '#fff',
  background: NAVY,
  textAlign: 'center',
  fontFamily: fontBase,
};
const td = {
  border: '1px solid #C5D8E8',
  padding: '9px 10px',
  fontSize: 12,
  color: '#1a1a1a',
  textAlign: 'center',
  verticalAlign: 'middle',
  fontFamily: fontBase,
};

export default function PageBillOfMaterial({ q }) {
  const title = q.system_size_kw
    ? `Bill of Material for ${q.system_size_kw} kW System`
    : 'Bill of Material';

  return (
    <div className="pdf-page">
      <PdfHeader />
      <div className="pdf-body">

        <div style={{
          background: NAVY, color: '#fff', textAlign: 'center',
          padding: '10px 16px', fontSize: 15, fontWeight: 700,
          borderRadius: '4px 4px 0 0', letterSpacing: 0.4,
          fontFamily: fontBase,
        }}>
          {title}
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1.5px solid #9BB8CC' }}>
          <thead>
            <tr>
              <th style={{ ...th, width: '5%' }}>S.No</th>
              <th style={{ ...th, textAlign: 'left', width: '22%' }}>Description</th>
              <th style={{ ...th, textAlign: 'left', width: '24%' }}>Item / Maker</th>
              <th style={{ ...th, textAlign: 'left', width: '26%' }}>Specs</th>
              <th style={{ ...th, width: '8%' }}>Qty</th>
              <th style={{ ...th, width: '8%' }}>UOM</th>
              <th style={{ ...th, width: '7%' }}>Warranty</th>
            </tr>
          </thead>
          <tbody>
            {(q.items || []).length === 0 ? (
              <tr>
                <td colSpan={7} style={{ ...td, textAlign: 'center', color: '#aaa', padding: '20px' }}>
                  No items added to this quotation.
                </td>
              </tr>
            ) : (q.items || []).map((item, idx) => (
              <tr key={item.id || idx} style={{ background: idx % 2 === 0 ? '#fff' : LIGHT }}>
                <td style={{ ...td, fontWeight: 700, color: NAVY }}>{idx + 1}</td>
                <td style={{ ...td, textAlign: 'left', fontWeight: 700, color: NAVY }}>{item.name}</td>
                <td style={{ ...td, textAlign: 'left' }}>{item.maker_company || '—'}</td>
                <td style={{ ...td, textAlign: 'left', color: '#333' }}>{item.specs || '—'}</td>
                <td style={{ ...td, fontWeight: 700 }}>{item.qty}</td>
                <td style={td}>{item.uom || 'Nos'}</td>
                <td style={{ ...td, fontSize: 11, color: '#555' }}>{item.warranty || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
      <PdfFooter />
    </div>
  );
}
