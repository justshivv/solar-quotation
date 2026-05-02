import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';
import PdfDocument from '../components/pdf/PdfDocument';
import { exportToPdf } from '../utils/exportPdf';

export default function QuotationView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [q, setQ] = useState(null);
  const [exporting, setExporting] = useState(false);
  const [showPdf, setShowPdf] = useState(false);

  useEffect(() => {
    api.getQuotation(id).then(setQ).catch(() => navigate('/quotations'));
  }, [id]);

  async function handleExport() {
    setShowPdf(true);
    setExporting(true);
    // Allow React to render the hidden PDF document
    await new Promise(r => setTimeout(r, 400));
    try {
      const customerName = (q.customer_name || 'Customer').replace(/\s+/g, '_');
      await exportToPdf('pdf-document', `${q.quotation_no}_${customerName}.pdf`);
    } finally {
      setExporting(false);
      setShowPdf(false);
    }
  }

  if (!q) return (
    <div className="flex items-center justify-center h-full">
      <div className="text-gray-400 text-lg">Loading quotation…</div>
    </div>
  );

  const systemTotal = parseFloat(q.system_size_kw || 0) * parseFloat(q.rate_per_kw || 0);
  const cleaningCost = q.include_cleaning_kit ? 35000 : 0;
  const grandTotal = systemTotal + cleaningCost;
  const subsidyTotal = parseFloat(q.govt_subsidy || 0) + parseFloat(q.net_meter_cost || 0) + parseFloat(q.subsidy_app_charges || 0);
  const netPayable = grandTotal - subsidyTotal;
  const fmt = (n) => `₹${Number(n || 0).toLocaleString('en-IN')}`;
  const fmtDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }) : '—';

  return (
    <div className="p-8">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/quotations')} className="text-gray-400 hover:text-navy text-xl">←</button>
          <div>
            <div className="flex items-center gap-3">
              <span className="bg-navy text-white text-sm font-bold px-3 py-1 rounded">{q.quotation_no}</span>
              <h1 className="text-2xl font-bold text-navy">{q.customer_name}</h1>
            </div>
            <p className="text-gray-500 text-sm mt-0.5">Created on {fmtDate(q.date)}</p>
          </div>
        </div>
        <div className="flex gap-3">
          <button onClick={() => navigate(`/quotations/${id}/edit`)} className="btn-secondary">Edit</button>
          <button onClick={handleExport} disabled={exporting} className="btn-primary flex items-center gap-2 px-6">
            {exporting ? (
              <><span className="animate-spin">⟳</span> Generating PDF…</>
            ) : (
              <><span>⬇</span> Export PDF</>
            )}
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="card py-4">
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">System Size</p>
          <p className="text-xl font-bold text-navy">{q.system_size_kw ? `${q.system_size_kw} kW` : '—'}</p>
        </div>
        <div className="card py-4">
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Rate / kW</p>
          <p className="text-xl font-bold text-navy">{fmt(q.rate_per_kw)}</p>
        </div>
        <div className="card py-4">
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">System Total</p>
          <p className="text-xl font-bold text-navy">{fmt(grandTotal)}</p>
        </div>
        <div className="card py-4 bg-navy">
          <p className="text-xs text-blue-200 uppercase tracking-wide mb-1">Net Payable</p>
          <p className="text-xl font-bold text-white">{fmt(netPayable)}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Customer Details */}
        <div className="card">
          <h2 className="font-semibold text-navy mb-3 text-sm uppercase tracking-wide">Customer Details</h2>
          <div className="space-y-2 text-sm">
            <InfoRow label="Name" value={q.customer_name} />
            <InfoRow label="Mobile" value={q.mobile} />
            <InfoRow label="Email" value={q.email} />
            <InfoRow label="Address" value={q.address} />
            <InfoRow label="District" value={q.district} />
            <InfoRow label="State" value={q.state} />
            <InfoRow label="PIN" value={q.pin_code} />
            <InfoRow label="Connection No." value={q.electricity_connection_no} />
            <InfoRow label="Sanctioned Load" value={q.sanctioned_load ? `${q.sanctioned_load} kW` : ''} />
            <InfoRow label="Proposed Capacity" value={q.proposed_capacity ? `${q.proposed_capacity} kWp` : ''} />
          </div>
        </div>

        {/* Items */}
        <div className="card col-span-2">
          <h2 className="font-semibold text-navy mb-3 text-sm uppercase tracking-wide">Bill of Material ({(q.items || []).length} items)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-navy">
                  <th className="table-th">#</th>
                  <th className="table-th">Item</th>
                  <th className="table-th">Maker</th>
                  <th className="table-th">Specs</th>
                  <th className="table-th">Qty</th>
                  <th className="table-th">UOM</th>
                  <th className="table-th">Rate</th>
                  <th className="table-th">Amount</th>
                </tr>
              </thead>
              <tbody>
                {(q.items || []).map((item, idx) => (
                  <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="table-td text-gray-400 text-xs">{idx + 1}</td>
                    <td className="table-td font-medium text-navy">{item.name}</td>
                    <td className="table-td text-gray-500">{item.maker_company}</td>
                    <td className="table-td text-gray-500 text-xs">{item.specs}</td>
                    <td className="table-td text-center">{item.qty}</td>
                    <td className="table-td"><span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded text-xs">{item.uom}</span></td>
                    <td className="table-td font-mono text-xs">{fmt(item.rate)}</td>
                    <td className="table-td font-mono font-medium">{fmt(item.rate * item.qty)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Fee Summary */}
      <div className="card mt-6 bg-solar-lightblue">
        <h2 className="font-semibold text-navy mb-4 text-sm uppercase tracking-wide">Fee Summary</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div><span className="text-gray-500">System Cost:</span> <span className="font-semibold">{fmt(systemTotal)}</span></div>
          {q.include_cleaning_kit && <div><span className="text-gray-500">Cleaning Kit:</span> <span className="font-semibold">₹35,000</span></div>}
          <div><span className="text-gray-500">Govt. Subsidy:</span> <span className="font-semibold text-green-600">−{fmt(q.govt_subsidy)}</span></div>
          <div><span className="text-gray-500">Net Meter:</span> <span className="font-semibold text-green-600">−{fmt(q.net_meter_cost)}</span></div>
          <div><span className="text-gray-500">Subsidy Charges:</span> <span className="font-semibold text-green-600">−{fmt(q.subsidy_app_charges)}</span></div>
          <div className="md:col-start-4 text-right">
            <span className="text-navy font-bold text-base">Net Payable: {fmt(netPayable)}</span>
          </div>
        </div>
        {q.notes && <p className="mt-4 text-gray-600 text-sm border-t border-navy/10 pt-3"><strong>Notes:</strong> {q.notes}</p>}
      </div>

      {/* Hidden PDF Document for export */}
      {showPdf && (
        <div style={{ position: 'fixed', top: '-9999px', left: '-9999px', width: 794, zIndex: -1 }}>
          <PdfDocument q={q} />
        </div>
      )}
    </div>
  );
}

function InfoRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="flex gap-2">
      <span className="text-gray-400 w-28 shrink-0">{label}:</span>
      <span className="font-medium text-gray-800">{value}</span>
    </div>
  );
}
