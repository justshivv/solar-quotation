import React from 'react';
import PdfHeader from './PdfHeader';
import PdfFooter from './PdfFooter';

export default function PageCleaningKit() {
  const th = { border: '1px solid #ccc', padding: '10px 8px', fontWeight: 700, fontSize: 13, background: '#1B3A5C', color: 'white', textAlign: 'center' };
  const td = { border: '1px solid #ccc', padding: '10px 8px', fontSize: 13, textAlign: 'center' };
  return (
    <div className="pdf-page">
      <PdfHeader />
      <div className="pdf-body">
        <h2 style={{ fontSize: 16, fontWeight: 900, textDecoration: 'underline', marginBottom: 12 }}>
          Optional Upgrade: Smart Automated Panel Cleaning System
        </h2>
        <p style={{ textAlign: 'justify', lineHeight: 1.8, marginBottom: 10, fontSize: 13 }}>
          Dust, bird droppings, and environmental debris can bake onto your solar panels, reducing power generation by up to 30% over time. To ensure your system operates at absolute peak performance year-round, SS SOLAR SOLUTIONS proudly offers our state-of-the-art Automated Cleaning Accessory.
        </p>
        <p style={{ textAlign: 'justify', lineHeight: 1.8, marginBottom: 18, fontSize: 13 }}>
          Unlike basic systems that only rinse the panels, our advanced system combines pressurized water with an active brush mechanism for a deep, thorough clean—all controlled effortlessly from your smartphone.
        </p>

        <h3 style={{ fontWeight: 800, fontSize: 14, textDecoration: 'underline', marginBottom: 8 }}>How it Works</h3>
        <ul style={{ paddingLeft: 18, marginBottom: 16, lineHeight: 2, fontSize: 13 }}>
          <li><strong>Smart App Scheduling:</strong> Set precise cleaning times via dedicated mobile application.</li>
          <li><strong>Pre-Wash Spray Initiation:</strong> Integrated nozzles automatically spray water to loosen dirt.</li>
          <li><strong>Active Brush Scrubbing:</strong> Automated brush activates to remove stubborn baked-on grime.</li>
        </ul>

        <h3 style={{ fontWeight: 800, fontSize: 14, textDecoration: 'underline', marginBottom: 8 }}>Key Features & Benefits</h3>
        <ul style={{ paddingLeft: 18, marginBottom: 20, lineHeight: 2, fontSize: 13 }}>
          <li><strong>Guaranteed Peak Efficiency:</strong> Prevent generation losses with thorough physical cleaning.</li>
          <li><strong>Total Convenience & Safety:</strong> Eliminate roof climbing risks and manual labour costs.</li>
          <li><strong>Water-Efficient Design:</strong> Optimized water-to-brush ratio for eco-friendly cleaning.</li>
          <li><strong>Custom Control:</strong> Trigger manual wash cycles anytime via the app.</li>
        </ul>

        <div style={{ border: '1px solid #1B3A5C', borderRadius: 4, overflow: 'hidden' }}>
          <div style={{ background: '#1B3A5C', color: 'white', textAlign: 'center', padding: '10px', fontSize: 14, fontWeight: 800 }}>Fee Summary</div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th style={th}>S No.</th>
                <th style={{ ...th, textAlign: 'left' }}>Description</th>
                <th style={th}>UOM</th>
                <th style={th}>QTY</th>
                <th style={th}>Total RS.</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={td}>1</td>
                <td style={{ ...td, textAlign: 'left', fontWeight: 600 }}>Automatic Solar Panel Cleaning Kit</td>
                <td style={td}>Set</td>
                <td style={td}>1</td>
                <td style={{ ...td, fontWeight: 800, fontSize: 15 }}>35,000</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <PdfFooter />
    </div>
  );
}
