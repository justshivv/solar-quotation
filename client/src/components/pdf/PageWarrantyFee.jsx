import React from 'react';
import PdfHeader from './PdfHeader';
import PdfFooter from './PdfFooter';

const NAVY = '#1B3A5C';
const LIGHT = '#E8F2FA';
const F = 'Arial, Helvetica, sans-serif';

const thStyle = {
  border: '1.5px solid #9BB8CC', padding: '10px 10px',
  fontWeight: 700, fontSize: 13, background: NAVY, color: '#fff', textAlign: 'center',
  fontFamily: F,
};
const tdStyle = {
  border: '1px solid #C5D8E8', padding: '10px 10px',
  fontSize: 13, textAlign: 'center', color: '#1a1a1a', verticalAlign: 'middle',
  fontFamily: F,
};
const sectionTitle = {
  background: NAVY, color: '#fff', textAlign: 'center',
  padding: '10px 16px', fontSize: 14, fontWeight: 700,
  borderRadius: '4px 4px 0 0', letterSpacing: 0.3,
  fontFamily: F,
};

export default function PageWarrantyFee({ q }) {
  const items = q.items || [];
  const systemTotal = parseFloat(q.system_size_kw || 0) * parseFloat(q.rate_per_kw || 0);
  const includeCleaning = Boolean(q.include_cleaning_kit);
  const cleaningCost = includeCleaning ? 35000 : 0;
  const grandTotal = systemTotal + cleaningCost;
  const govtSubsidy = parseFloat(q.govt_subsidy || 78000);
  const netMeter = parseFloat(q.net_meter_cost || 3700);
  const subsidyCharges = parseFloat(q.subsidy_app_charges || 1500);
  const benefitsTotal = govtSubsidy + netMeter + subsidyCharges;
  const fmt = (n) => Number(n || 0).toLocaleString('en-IN');

  return (
    <div className="pdf-page">
      <PdfHeader />
      <div className="pdf-body">

        {/* ── Warranty Details ── */}
        <div style={{ marginBottom: 18 }}>
          <div style={sectionTitle}>Warranty Details</div>
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1.5px solid #9BB8CC' }}>
            <thead>
              <tr>
                <th style={thStyle}>Product</th>
                <th style={thStyle}>Product Warranty</th>
                <th style={thStyle}>Performance Guarantee</th>
              </tr>
            </thead>
            <tbody>
              {items.length > 0 ? (
                items.map((item, idx) => (
                  <tr key={idx} style={{ background: idx % 2 === 0 ? '#fff' : LIGHT }}>
                    <td style={{ ...tdStyle, fontWeight: 700, textAlign: 'left' }}>{item.name}</td>
                    <td style={{ ...tdStyle, fontWeight: 600 }}>{item.warranty || '—'}</td>
                    <td style={tdStyle}>—</td>
                  </tr>
                ))
              ) : (
                <>
                  <tr>
                    <td style={{ ...tdStyle, fontWeight: 700 }}>Solar Panel PV Mono</td>
                    <td style={tdStyle}>—</td>
                    <td style={{ ...tdStyle, fontWeight: 700 }}>25 Years</td>
                  </tr>
                  <tr style={{ background: LIGHT }}>
                    <td style={{ ...tdStyle, fontWeight: 700 }}>Solar Inverter - On Grid</td>
                    <td style={{ ...tdStyle, fontWeight: 700 }}>10 Years</td>
                    <td style={tdStyle}>—</td>
                  </tr>
                </>
              )}
              <tr style={{ background: items.length % 2 === 0 ? LIGHT : '#fff' }}>
                <td style={{ ...tdStyle, fontWeight: 700 }}>Maintenance</td>
                <td style={{ ...tdStyle, fontWeight: 700 }} colSpan={2}>
                  5 Years as per MNRE Guidelines
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ── Fee Summary ── */}
        <div style={{ marginBottom: 18 }}>
          <div style={sectionTitle}>Fee Summary</div>
          <table style={{ width: '100%', borderCollapse: 'collapse', border: '1.5px solid #9BB8CC' }}>
            <thead>
              <tr>
                <th style={{ ...thStyle, width: '6%' }}>S No.</th>
                <th style={{ ...thStyle, textAlign: 'left', width: '34%' }}>Description</th>
                <th style={{ ...thStyle, width: '12%' }}>UOM</th>
                <th style={{ ...thStyle, width: '16%' }}>QTY kW</th>
                <th style={{ ...thStyle, width: '16%' }}>Rate per kW</th>
                <th style={{ ...thStyle, width: '16%' }}>Total RS.</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdStyle}>1</td>
                <td style={{ ...tdStyle, textAlign: 'left', fontWeight: 700 }}>On Grid Solar Power System</td>
                <td style={tdStyle}>kW</td>
                <td style={{ ...tdStyle, fontWeight: 700 }}>
                  {q.system_size_kw ? `${q.system_size_kw} kW` : '—'}
                </td>
                <td style={{ ...tdStyle, fontWeight: 700 }}>
                  {q.rate_per_kw ? fmt(q.rate_per_kw) : '—'}
                </td>
                <td style={{ ...tdStyle, fontWeight: 700, fontSize: 14, color: NAVY }}>
                  {systemTotal > 0 ? fmt(systemTotal) : '—'}
                </td>
              </tr>

              {includeCleaning && (
                <tr style={{ background: LIGHT }}>
                  <td style={tdStyle}>2</td>
                  <td style={{ ...tdStyle, textAlign: 'left', fontWeight: 700 }}>
                    Smart Automated Panel Cleaning Kit
                  </td>
                  <td style={tdStyle}>Set</td>
                  <td style={tdStyle}>1</td>
                  <td style={tdStyle}>—</td>
                  <td style={{ ...tdStyle, fontWeight: 700, fontSize: 13, color: NAVY }}>35,000</td>
                </tr>
              )}

              <tr style={{ background: '#EAF3FB' }}>
                <td colSpan={5} style={{ ...tdStyle, textAlign: 'right', fontWeight: 700, fontSize: 13 }}>
                  Grand Total
                </td>
                <td style={{ ...tdStyle, fontWeight: 700, fontSize: 15, color: NAVY }}>{fmt(grandTotal)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* ── Customer Benefits + Signature ── */}
        <div style={{ display: 'flex', gap: 16, alignItems: 'stretch' }}>

          {/* Benefits table */}
          <div style={{ flex: 1 }}>
            <div style={{ ...sectionTitle, textAlign: 'left', fontSize: 13 }}>
              Customer Benefits along with quality products
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', border: '1.5px solid #9BB8CC' }}>
              <tbody>
                <tr>
                  <td style={{ ...tdStyle, textAlign: 'left', fontWeight: 700 }}>
                    Govt. Subsidy (Max) {q.system_size_kw ? `${q.system_size_kw}kW` : ''}
                  </td>
                  <td style={{ ...tdStyle, fontWeight: 700, color: NAVY }}>{fmt(govtSubsidy)}</td>
                </tr>
                <tr style={{ background: LIGHT }}>
                  <td style={{ ...tdStyle, textAlign: 'left', fontWeight: 700 }}>Solar Net Meter (DISCOM)</td>
                  <td style={{ ...tdStyle, fontWeight: 700, color: NAVY }}>{fmt(netMeter)}</td>
                </tr>
                <tr>
                  <td style={{ ...tdStyle, textAlign: 'left', fontWeight: 700 }}>
                    Solar Subsidy Application Charges (as per applicable)
                  </td>
                  <td style={{ ...tdStyle, fontWeight: 700, color: NAVY }}>{fmt(subsidyCharges)}</td>
                </tr>
                <tr style={{ background: LIGHT }}>
                  <td style={{ ...tdStyle, textAlign: 'right', fontWeight: 700, fontSize: 14 }}>TOTAL :</td>
                  <td style={{ ...tdStyle, fontWeight: 700, fontSize: 15, color: NAVY }}>{fmt(benefitsTotal)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Signature box */}
          <div style={{
            width: 210, border: '1.5px solid #9BB8CC', borderRadius: 4,
            display: 'flex', flexDirection: 'column', overflow: 'hidden',
          }}>
            <div style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#c0c0c0', fontSize: 20, fontWeight: 700, letterSpacing: 3,
              minHeight: 90, fontFamily: F,
            }}>
              SIGN HERE
            </div>
            <div style={{
              padding: '8px 10px', fontSize: 11, color: '#444',
              borderTop: '1px solid #C5D8E8', lineHeight: 1.5, fontFamily: F,
            }}>
              I hereby accept the proposal with the stated terms &amp; conditions as per the proposal shared.
            </div>
            <div style={{
              background: NAVY, color: '#fff', textAlign: 'center',
              padding: '7px', fontSize: 12, fontWeight: 700, fontFamily: F,
            }}>
              Acceptance &amp; Signature
            </div>
          </div>
        </div>

        {/* Subsidy note */}
        <div style={{ marginTop: 14, fontSize: 11.5, color: '#c0392b', fontWeight: 600, lineHeight: 1.9 }}>
          <div>Subsidy for residential households Rs. 30,000/- per kW up to 2 kW</div>
          <div>Rs. 18,000/- per kW for additional capacity up to 3 kW</div>
          <div>Total Subsidy for systems larger than 3 kW capped at Rs 78,000</div>
        </div>

      </div>
      <PdfFooter />
    </div>
  );
}
