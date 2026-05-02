import React from 'react';
import PdfHeader from './PdfHeader';
import PdfFooter from './PdfFooter';

export default function PagePaymentTerms() {
  return (
    <>
      {/* Page 8: Testing & Commissioning */}
      <div className="pdf-page">
        <PdfHeader />
        <div className="pdf-body" style={{ fontSize: 12.5 }}>
          <h3 style={{ fontWeight: 800, fontSize: 14, textDecoration: 'underline', marginBottom: 8 }}>Testing, Commissioning, & Handover</h3>
          <p style={{ textAlign: 'justify', lineHeight: 1.8, marginBottom: 12 }}>
            The final stage of an SS SOLAR SOLUTIONS project ensures that your new energy asset operates flawlessly, safely, and exactly as engineered.
          </p>
          <ul style={{ paddingLeft: 20, lineHeight: 1.9, marginBottom: 16, fontSize: 12.5 }}>
            <li style={{ marginBottom: 10 }}><strong>Comprehensive Pre-Commissioning Inspections</strong> — Before any system goes live, our certified engineers conduct an exhaustive series of pre-commissioning checks including insulation resistance, continuity, and voltage checks across all DC and AC components.</li>
            <li style={{ marginBottom: 10 }}><strong>Grid Synchronization & System Commissioning</strong> — Our technicians carefully synchronize the solar power plant with your existing electrical infrastructure and the local utility grid, monitoring initial energy generation in real-time.</li>
            <li style={{ marginBottom: 10 }}><strong>Client Handover & Technical Training</strong> — Upon successful commissioning, we conduct a formal handover and provide comprehensive, hands-on training covering system operation, safety protocols, and basic troubleshooting.</li>
            <li style={{ marginBottom: 10 }}><strong>Complete Documentation & Ongoing Support</strong> — At handover, you receive all engineering drawings, warranties, regulatory approvals, and customized O&M manuals.</li>
          </ul>
          <div style={{ background: '#f9f9f9', border: '1px solid #ccc', borderRadius: 4, padding: '12px 16px', fontSize: 12 }}>
            <strong>Notes:</strong> The customer will designate a single point of contact person to oversee all tasks related to the installation and commissioning of the project. Ensuring accessibility to the roof is the customer's responsibility. Any additional civil work required beyond what is outlined in this proposal will be the customer's responsibility.
          </div>
        </div>
        <PdfFooter />
      </div>

      {/* Page 9: Payment Terms */}
      <div className="pdf-page">
        <PdfHeader />
        <div className="pdf-body" style={{ fontSize: 12.5 }}>
          <h2 style={{ fontSize: 17, fontWeight: 900, color: '#1B3A5C', marginBottom: 16 }}>Payment Terms :</h2>

          <div style={{ marginBottom: 16 }}>
            <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 6 }}>80% Project Initiation (Advance Payment):</div>
            <ul style={{ paddingLeft: 20, lineHeight: 1.9 }}>
              <li>Required upon contract signing and project confirmation. This facilitates the immediate commencement of the feasibility study, system engineering, and the procurement of major components.</li>
            </ul>
          </div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 6 }}>10% Material Dispatch:</div>
            <ul style={{ paddingLeft: 20, lineHeight: 1.9 }}>
              <li>Due upon the successful dispatch of all primary solar equipment (PV modules, inverters, and mounting structures) from our facilities to your project site.</li>
            </ul>
          </div>
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 6 }}>10% Installation & Commissioning (Final Balance):</div>
            <ul style={{ paddingLeft: 20, lineHeight: 1.9 }}>
              <li>Due upon the complete installation, successful grid synchronization, and the formal handover of the fully operational solar power plant to your team.</li>
            </ul>
          </div>

          <h3 style={{ fontWeight: 800, fontSize: 14, textDecoration: 'underline', marginBottom: 12 }}>Commercial Terms & Additional Information</h3>
          <ul style={{ paddingLeft: 20, lineHeight: 1.9 }}>
            <li style={{ marginBottom: 10 }}><strong>Tailored Agreements:</strong> We understand that every solar installation is unique. While our standard milestone schedule applies to most projects, these terms remain flexible and can be customized to align perfectly with your specific project scope and overall contract.</li>
            <li style={{ marginBottom: 10 }}><strong>Commitment to the Timeline:</strong> To guarantee the uninterrupted progression and on-time delivery of your solar power plant, we request that all milestone payments be fulfilled strictly according to the mutually agreed-upon schedule.</li>
            <li style={{ marginBottom: 10 }}><strong>Timely Execution:</strong> Please be advised that any deviations from the approved payment timeline may unfortunately lead to procurement delays, project extensions, or additional holding charges.</li>
          </ul>
        </div>
        <PdfFooter />
      </div>
    </>
  );
}
