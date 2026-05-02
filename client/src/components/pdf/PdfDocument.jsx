import React from 'react';
import PageProjectDetails from './PageProjectDetails';
import PageBillOfMaterial from './PageBillOfMaterial';
import PageWarrantyFee from './PageWarrantyFee';

function StaticPage({ src }) {
  return (
    <div className="pdf-page" style={{ padding: 0, overflow: 'hidden' }}>
      <img
        src={src}
        alt=""
        style={{ width: 794, height: 1123, display: 'block', objectFit: 'fill' }}
      />
    </div>
  );
}

export default function PdfDocument({ q }) {
  const includeCleaning = Boolean(q.include_cleaning_kit);

  return (
    <div id="pdf-document" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
      {/* Page 1 — dynamic */}
      <PageProjectDetails q={q} />

      {/* Page 2 — static PNG */}
      <StaticPage src="/pages/2.png" />

      {/* Page 3 — dynamic */}
      <PageBillOfMaterial q={q} />

      {/* Page 4 — static PNG, only when cleaning kit selected */}
      {includeCleaning && <StaticPage src="/pages/4.png" />}

      {/* Page 5 — dynamic */}
      <PageWarrantyFee q={q} />

      {/* Pages 6-9 — static PNGs */}
      <StaticPage src="/pages/6.png" />
      <StaticPage src="/pages/7.png" />
      <StaticPage src="/pages/8.png" />
      <StaticPage src="/pages/9.png" />
    </div>
  );
}
