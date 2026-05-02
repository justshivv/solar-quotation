import React from 'react';
import PdfHeader from './PdfHeader';
import PdfFooter from './PdfFooter';

function StepBox({ num, label, color, side }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, justifyContent: side === 'left' ? 'flex-end' : 'flex-start', marginBottom: 16, paddingRight: side === 'left' ? 20 : 0, paddingLeft: side === 'right' ? 20 : 0 }}>
      {side === 'right' && <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#1B3A5C', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 18, flexShrink: 0, border: '3px dashed #666' }}>{num}</div>}
      <div style={{ background: color, color: 'white', padding: '10px 20px', borderRadius: 6, fontWeight: 700, fontSize: 14, minWidth: 200, textAlign: 'center' }}>{label}</div>
      {side === 'left' && <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#1B3A5C', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 18, flexShrink: 0, border: '3px dashed #666' }}>{num}</div>}
    </div>
  );
}

export default function PageExecutiveSummary() {
  return (
    <div className="pdf-page">
      <PdfHeader />
      <div className="pdf-body">
        <h2 style={{ textAlign: 'center', fontSize: 17, fontWeight: 800, marginBottom: 16 }}>Executive Summary :</h2>
        <p style={{ textAlign: 'justify', lineHeight: 1.9, marginBottom: 10, fontSize: 13 }}>
          SS SOLAR SOLUTIONS specializes in delivering comprehensive solar Engineering, Procurement, and Construction (EPC) solutions, expertly catering to a diverse range of energy needs. Our core offerings encompass grid-connected and off-grid solar PV systems, large-scale solar power plants, commercial rooftop installations, and fully integrated PV systems.
        </p>
        <p style={{ textAlign: 'justify', lineHeight: 1.9, marginBottom: 10, fontSize: 13 }}>
          Backed by extensive experience in engineering and installing premium solar power infrastructure, and driven by an unwavering commitment to exceptional service, SS SOLAR SOLUTIONS has established itself as a trusted industry leader.
        </p>
        <p style={{ textAlign: 'justify', lineHeight: 1.9, marginBottom: 24, fontSize: 13 }}>
          We prioritize rigorous project monitoring, ensuring meticulous attention to detail through every stage of development—from initial site assessment to final commissioning. Our dedication to on-time delivery and steadfast accountability across the entire lifespan of your system is what truly sets us apart in the renewable energy sector. Focused entirely on professionalism and reliability, SS SOLAR SOLUTIONS is your dedicated partner for seamless, sustainable, and forward-thinking solar energy solutions.
        </p>

        <h2 style={{ textAlign: 'center', fontSize: 17, fontWeight: 800, marginBottom: 24 }}>Project Schedule :</h2>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0 }}>
          <StepBox num="1" label="Government Approval" color="#1B3A5C" side="right" />
          <StepBox num="2" label="Project Design / Material Delivery" color="#F97316" side="left" />
          <StepBox num="3" label="Installation" color="#1B3A5C" side="right" />
          <StepBox num="4" label="Commissioning" color="#F97316" side="left" />
        </div>
      </div>
      <PdfFooter />
    </div>
  );
}
