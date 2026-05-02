import React from 'react';
import PdfHeader from './PdfHeader';
import PdfFooter from './PdfFooter';

const fontBase = 'Arial, Helvetica, sans-serif';

function Row({ label, value }) {
  return (
    <tr>
      <td style={{ border: '1px solid #C5D8E8', padding: '10px 14px', fontWeight: 700, width: '45%', background: '#fff', fontSize: 13, fontFamily: fontBase }}>{label}</td>
      <td style={{ border: '1px solid #C5D8E8', padding: '10px 14px', background: '#fff', fontSize: 13, fontFamily: fontBase }}>{value || ''}</td>
    </tr>
  );
}

export default function PageProjectDetails({ q }) {
  const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }) : '';
  return (
    <div className="pdf-page">
      <PdfHeader />
      <div className="pdf-body">
        <h2 style={{ textAlign: 'center', fontSize: 20, fontWeight: 900, textDecoration: 'underline', marginBottom: 20 }}>
          PROJECT – ROOFTOP SOLAR SYSTEM
        </h2>

        {/* Project Details Table */}
        <div style={{ border: '1px solid #1B3A5C', borderRadius: 4, overflow: 'hidden', marginBottom: 24 }}>
          <div style={{ background: '#1B3A5C', color: 'white', textAlign: 'center', padding: '10px', fontSize: 15, fontWeight: 700, letterSpacing: 0.5, fontFamily: fontBase }}>
            PROJECT DETAILS
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tbody>
              <Row label="Application Reference Number" value={q.application_reference_no} />
              <Row label="Date of Submission" value={fmtDate(q.date)} />
              <Row label="Name of Applicant" value={q.customer_name} />
              <Row label="Mobile No." value={q.mobile} />
              <Row label="Email ID" value={q.email} />
              <Row label="Electricity Connection No." value={q.electricity_connection_no} />
              <Row label="Sanctioned Load (in kW)" value={q.sanctioned_load} />
              <Row label="Proposed Capacity (in kWp)" value={q.proposed_capacity} />
              <Row label="Existing Solar Capacity on site (in kWp)" value={q.existing_capacity || 0} />
            </tbody>
          </table>
        </div>

        {/* Address */}
        <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 8 }}>Address of Premises for Installation :</div>
        <div style={{ border: '1px solid #555', padding: '14px', borderRadius: 4, minHeight: 90, fontSize: 13 }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>Address :</div>
          <div style={{ marginBottom: 16, minHeight: 32 }}>{q.address || ''}</div>
          <div><span style={{ fontWeight: 700 }}>PIN Code : </span>{q.pin_code || ''}</div>
          <div><span style={{ fontWeight: 700 }}>District : </span>{q.district || ''}</div>
          <div><span style={{ fontWeight: 700 }}>State : </span>{q.state || ''}</div>
        </div>
      </div>
      <PdfFooter />
    </div>
  );
}
