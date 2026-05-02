import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';
import SearchSelect from '../components/SearchSelect';

const today = () => new Date().toISOString().split('T')[0];

const DEFAULT_FORM = {
  customer_id: null,
  date: today(),
  proposed_capacity: '',
  existing_capacity: '0',
  system_size_kw: '',
  rate_per_kw: '',
  include_cleaning_kit: false,
  govt_subsidy: '78000',
  net_meter_cost: '3700',
  subsidy_app_charges: '1500',
  notes: '',
};

export default function NewQuotation() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [step, setStep] = useState(1);
  const [customers, setCustomers] = useState([]);
  const [allItems, setAllItems] = useState([]);
  const [form, setForm] = useState(DEFAULT_FORM);
  const [selectedItems, setSelectedItems] = useState([]); // [{item, qty, uom}]
  const [itemSearch, setItemSearch] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getCustomers().then(setCustomers);
    api.getItems().then(setAllItems);
    if (isEdit) {
      api.getQuotation(id).then(q => {
        setForm({
          customer_id: q.customer_id,
          date: q.date,
          proposed_capacity: q.proposed_capacity || '',
          existing_capacity: q.existing_capacity || '0',
          system_size_kw: q.system_size_kw || '',
          rate_per_kw: q.rate_per_kw || '',
          include_cleaning_kit: Boolean(q.include_cleaning_kit),
          govt_subsidy: q.govt_subsidy || '78000',
          net_meter_cost: q.net_meter_cost || '3700',
          subsidy_app_charges: q.subsidy_app_charges || '1500',
          notes: q.notes || '',
        });
        setSelectedItems((q.items || []).map(it => ({ item: it, qty: it.qty, uom: it.uom || it.item_uom || 'Nos' })));
      });
    }
  }, [id]);

  const setF = (k, v) => setForm(p => ({ ...p, [k]: v }));

  // Item selection
  const filteredItems = allItems.filter(i =>
    i.name.toLowerCase().includes(itemSearch.toLowerCase()) ||
    (i.maker_company || '').toLowerCase().includes(itemSearch.toLowerCase())
  );

  function addItem(item) {
    if (selectedItems.find(si => si.item.id === item.id)) return;
    setSelectedItems(p => [...p, { item, qty: 1, uom: item.uom || 'Nos' }]);
  }

  function removeItem(itemId) {
    setSelectedItems(p => p.filter(si => si.item.id !== itemId));
  }

  function updateQty(itemId, qty) {
    setSelectedItems(p => p.map(si => si.item.id === itemId ? { ...si, qty: Math.max(0.01, parseFloat(qty) || 1) } : si));
  }

  function updateUom(itemId, uom) {
    setSelectedItems(p => p.map(si => si.item.id === itemId ? { ...si, uom } : si));
  }

  // Totals
  const itemsTotal = selectedItems.reduce((sum, si) => sum + (si.item.rate * si.qty), 0);
  const systemTotal = parseFloat(form.system_size_kw || 0) * parseFloat(form.rate_per_kw || 0);
  const cleaningCost = form.include_cleaning_kit ? 35000 : 0;
  const grandTotal = systemTotal + cleaningCost;
  const subsidyTotal = parseFloat(form.govt_subsidy || 0) + parseFloat(form.net_meter_cost || 0) + parseFloat(form.subsidy_app_charges || 0);
  const netPayable = grandTotal - subsidyTotal;

  async function handleSubmit() {
    if (!form.customer_id) { setError('Please select a customer'); setStep(1); return; }
    if (selectedItems.length === 0) { setError('Please add at least one item'); setStep(2); return; }
    setSaving(true);
    setError('');
    try {
      const payload = {
        ...form,
        proposed_capacity: parseFloat(form.proposed_capacity) || null,
        existing_capacity: parseFloat(form.existing_capacity) || 0,
        system_size_kw: parseFloat(form.system_size_kw) || null,
        rate_per_kw: parseFloat(form.rate_per_kw) || null,
        govt_subsidy: parseFloat(form.govt_subsidy) || 78000,
        net_meter_cost: parseFloat(form.net_meter_cost) || 3700,
        subsidy_app_charges: parseFloat(form.subsidy_app_charges) || 1500,
        include_cleaning_kit: form.include_cleaning_kit ? 1 : 0,
        items: selectedItems.map(si => ({ item_id: si.item.id, qty: si.qty, uom: si.uom })),
      };
      let result;
      if (isEdit) result = await api.updateQuotation(id, payload);
      else result = await api.createQuotation(payload);
      navigate(`/quotations/${isEdit ? id : result.id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const selectedCustomer = customers.find(c => c.id === form.customer_id);

  return (
    <div className="p-8">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('/quotations')} className="text-gray-400 hover:text-navy text-xl">←</button>
        <div>
          <h1 className="text-2xl font-bold text-navy">{isEdit ? 'Edit Quotation' : 'New Quotation'}</h1>
          <p className="text-gray-500 text-sm">Fill in the details across 3 steps</p>
        </div>
      </div>

      {/* Step Tabs */}
      <div className="flex gap-2 mb-8">
        {[1, 2, 3].map(s => (
          <button
            key={s}
            onClick={() => setStep(s)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
              step === s ? 'bg-navy text-white' : step > s ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
            }`}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${step === s ? 'bg-white text-navy' : step > s ? 'bg-green-500 text-white' : 'bg-gray-300 text-gray-500'}`}>
              {step > s ? '✓' : s}
            </span>
            {s === 1 ? 'Customer' : s === 2 ? 'Items' : 'Pricing & Details'}
          </button>
        ))}
      </div>

      {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg mb-6">{error}</div>}

      {/* STEP 1: Customer */}
      {step === 1 && (
        <div className="max-w-2xl">
          <div className="card">
            <h2 className="text-lg font-semibold text-navy mb-4">Select Customer</h2>
            <div className="mb-4">
              <label className="label">Customer *</label>
              <SearchSelect customers={customers} value={form.customer_id} onChange={v => setF('customer_id', v)} />
            </div>
            <div className="mb-4">
              <label className="label">Quotation Date</label>
              <input className="input max-w-xs" type="date" value={form.date} onChange={e => setF('date', e.target.value)} />
            </div>

            {selectedCustomer && (
              <div className="mt-4 p-4 bg-solar-lightblue rounded-xl border border-navy/10">
                <p className="text-xs font-semibold text-navy mb-2 uppercase tracking-wide">Selected Customer Preview</p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
                  <div><span className="text-gray-500">Name:</span> <span className="font-medium">{selectedCustomer.name}</span></div>
                  <div><span className="text-gray-500">Mobile:</span> {selectedCustomer.mobile}</div>
                  <div><span className="text-gray-500">Email:</span> {selectedCustomer.email}</div>
                  <div><span className="text-gray-500">District:</span> {selectedCustomer.district}</div>
                  <div className="col-span-2"><span className="text-gray-500">Address:</span> {selectedCustomer.address}</div>
                </div>
              </div>
            )}

            {customers.length === 0 && (
              <div className="text-sm text-amber-600 bg-amber-50 px-3 py-2 rounded-lg mt-2">
                No customers found. <a href="/customers" className="underline font-medium">Add a customer first →</a>
              </div>
            )}
          </div>
          <div className="flex justify-end mt-6">
            <button onClick={() => { if (!form.customer_id) { setError('Please select a customer'); return; } setError(''); setStep(2); }} className="btn-primary px-8">Next: Add Items →</button>
          </div>
        </div>
      )}

      {/* STEP 2: Items */}
      {step === 2 && (
        <div>
          <div className="grid grid-cols-5 gap-6">
            {/* Item library */}
            <div className="col-span-2 card">
              <h2 className="text-base font-semibold text-navy mb-3">Items Library</h2>
              <input className="input text-sm mb-3" placeholder="Search items..." value={itemSearch} onChange={e => setItemSearch(e.target.value)} />
              <div className="space-y-2 max-h-[50vh] overflow-y-auto pr-1">
                {filteredItems.length === 0 ? (
                  <p className="text-gray-400 text-sm text-center py-4">No items found</p>
                ) : filteredItems.map(item => {
                  const added = selectedItems.find(si => si.item.id === item.id);
                  return (
                    <div key={item.id} className={`p-3 rounded-lg border cursor-pointer transition-colors ${added ? 'border-green-300 bg-green-50' : 'border-gray-200 hover:border-navy hover:bg-solar-lightblue'}`} onClick={() => !added && addItem(item)}>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-navy text-sm truncate">{item.name}</p>
                          <p className="text-gray-400 text-xs truncate">{item.maker_company}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-xs font-semibold text-navy">₹{Number(item.rate).toLocaleString('en-IN')}</p>
                          <p className="text-xs text-gray-400">{item.uom}</p>
                        </div>
                      </div>
                      {item.specs && <p className="text-xs text-gray-400 mt-1 truncate">{item.specs}</p>}
                      {added && <p className="text-xs text-green-600 font-medium mt-1">✓ Added</p>}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected items */}
            <div className="col-span-3 card">
              <h2 className="text-base font-semibold text-navy mb-3">
                Quotation Items <span className="text-gray-400 font-normal">({selectedItems.length})</span>
              </h2>
              {selectedItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                  <span className="text-4xl mb-3">📋</span>
                  <p className="text-sm">Click items from the library to add them</p>
                </div>
              ) : (
                <>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-navy">
                          <th className="table-th">#</th>
                          <th className="table-th">Item</th>
                          <th className="table-th">Specs</th>
                          <th className="table-th">Qty</th>
                          <th className="table-th">UOM</th>
                          <th className="table-th">Rate</th>
                          <th className="table-th">Amount</th>
                          <th className="table-th"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedItems.map((si, idx) => (
                          <tr key={si.item.id} className="border-b border-gray-100">
                            <td className="table-td text-gray-400 text-xs">{idx + 1}</td>
                            <td className="table-td font-medium text-navy max-w-[120px]">
                              <div className="truncate">{si.item.name}</div>
                              <div className="text-xs text-gray-400 truncate">{si.item.maker_company}</div>
                            </td>
                            <td className="table-td text-gray-500 text-xs max-w-[100px]"><div className="truncate">{si.item.specs}</div></td>
                            <td className="table-td">
                              <input
                                type="number"
                                min="0.01"
                                step="0.01"
                                className="w-16 border border-gray-300 rounded px-2 py-1 text-sm text-center focus:outline-none focus:ring-1 focus:ring-navy"
                                value={si.qty}
                                onChange={e => updateQty(si.item.id, e.target.value)}
                              />
                            </td>
                            <td className="table-td">
                              <input
                                className="w-16 border border-gray-300 rounded px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-navy"
                                value={si.uom}
                                onChange={e => updateUom(si.item.id, e.target.value)}
                              />
                            </td>
                            <td className="table-td font-mono text-xs">₹{Number(si.item.rate).toLocaleString('en-IN')}</td>
                            <td className="table-td font-mono font-medium text-xs">₹{(si.item.rate * si.qty).toLocaleString('en-IN')}</td>
                            <td className="table-td">
                              <button onClick={() => removeItem(si.item.id)} className="text-red-400 hover:text-red-600 text-lg leading-none">×</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr className="bg-gray-50">
                          <td colSpan={6} className="px-4 py-2 text-right text-sm font-semibold text-navy">Items Total:</td>
                          <td className="px-4 py-2 font-bold text-navy font-mono">₹{itemsTotal.toLocaleString('en-IN')}</td>
                          <td></td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="flex justify-between mt-6">
            <button onClick={() => setStep(1)} className="btn-secondary">← Back</button>
            <button onClick={() => { if (selectedItems.length === 0) { setError('Please add at least one item'); return; } setError(''); setStep(3); }} className="btn-primary px-8">Next: Pricing →</button>
          </div>
        </div>
      )}

      {/* STEP 3: Pricing */}
      {step === 3 && (
        <div className="max-w-2xl pb-16">
          <div className="card mb-4">
            <h2 className="text-base font-semibold text-navy mb-4">Project Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Proposed Capacity (kWp)</label>
                <input className="input" type="number" step="0.1" min="0" placeholder="3" value={form.proposed_capacity} onChange={e => setF('proposed_capacity', e.target.value)} />
              </div>
              <div>
                <label className="label">Existing Solar Capacity (kWp)</label>
                <input className="input" type="number" step="0.1" min="0" placeholder="0" value={form.existing_capacity} onChange={e => setF('existing_capacity', e.target.value)} />
              </div>
            </div>
          </div>

          <div className="card mb-4">
            <h2 className="text-base font-semibold text-navy mb-4">Fee Summary</h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="label">System Size (kW)</label>
                <input className="input" type="number" step="0.1" min="0" placeholder="3" value={form.system_size_kw} onChange={e => setF('system_size_kw', e.target.value)} />
              </div>
              <div>
                <label className="label">Rate per kW (₹)</label>
                <input className="input" type="number" step="100" min="0" placeholder="60000" value={form.rate_per_kw} onChange={e => setF('rate_per_kw', e.target.value)} />
              </div>
            </div>
            <div className="bg-solar-lightblue rounded-lg px-4 py-3 flex justify-between items-center">
              <span className="text-navy font-medium text-sm">System Cost ({form.system_size_kw || '?'} kW × ₹{Number(form.rate_per_kw || 0).toLocaleString('en-IN')})</span>
              <span className="font-bold text-navy text-lg">₹{systemTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="card mb-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-navy">Optional: Smart Cleaning Kit</h2>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" checked={form.include_cleaning_kit} onChange={e => setF('include_cleaning_kit', e.target.checked)} />
                <div className="w-11 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-navy rounded-full peer peer-checked:bg-navy after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
              </label>
            </div>
            {form.include_cleaning_kit && (
              <div className="bg-orange-50 border border-orange-200 rounded-lg px-4 py-3 flex justify-between items-center">
                <span className="text-orange-700 font-medium text-sm">Automatic Solar Panel Cleaning Kit</span>
                <span className="font-bold text-orange-700">₹35,000</span>
              </div>
            )}
          </div>

          <div className="card mb-4">
            <h2 className="text-base font-semibold text-navy mb-4">Customer Benefits (Subsidies)</h2>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="label">Govt. Subsidy (₹)</label>
                <input className="input" type="number" step="100" min="0" value={form.govt_subsidy} onChange={e => setF('govt_subsidy', e.target.value)} />
              </div>
              <div>
                <label className="label">Net Meter / DISCOM (₹)</label>
                <input className="input" type="number" step="100" min="0" value={form.net_meter_cost} onChange={e => setF('net_meter_cost', e.target.value)} />
              </div>
              <div>
                <label className="label">Subsidy App. Charges (₹)</label>
                <input className="input" type="number" step="100" min="0" value={form.subsidy_app_charges} onChange={e => setF('subsidy_app_charges', e.target.value)} />
              </div>
            </div>
          </div>

          <div className="card mb-4">
            <label className="label">Notes / Additional Info</label>
            <textarea className="input" rows={3} placeholder="Any additional details for this quotation..." value={form.notes} onChange={e => setF('notes', e.target.value)} />
          </div>

          {/* Summary */}
          <div className="card bg-navy text-white mb-6">
            <h2 className="font-semibold mb-3">Quotation Summary</h2>
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between"><span className="text-blue-200">System Cost</span><span>₹{systemTotal.toLocaleString('en-IN')}</span></div>
              {form.include_cleaning_kit && <div className="flex justify-between"><span className="text-blue-200">Smart Cleaning Kit</span><span>₹35,000</span></div>}
              <div className="flex justify-between border-t border-white/20 pt-1.5 font-semibold"><span>Total</span><span>₹{grandTotal.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between text-red-300"><span>− Total Subsidy Benefits</span><span>₹{subsidyTotal.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between border-t border-white/20 pt-1.5 text-lg font-bold"><span>Net Payable</span><span>₹{netPayable.toLocaleString('en-IN')}</span></div>
            </div>
          </div>

          <div className="flex justify-between">
            <button onClick={() => setStep(2)} className="btn-secondary">← Back</button>
            <button onClick={handleSubmit} disabled={saving} className="btn-primary px-10">
              {saving ? 'Saving…' : isEdit ? 'Update Quotation' : 'Create Quotation →'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
