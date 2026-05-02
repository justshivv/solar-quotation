import React, { useState, useEffect, useRef } from 'react';

export default function SearchSelect({ customers, value, onChange }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const ref = useRef();

  const selected = customers.find(c => c.id === value);
  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(query.toLowerCase()) ||
    (c.mobile || '').includes(query)
  );

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  function select(c) {
    onChange(c.id);
    setQuery('');
    setOpen(false);
  }

  return (
    <div className="relative" ref={ref}>
      <div
        className="input cursor-pointer flex items-center justify-between"
        onClick={() => setOpen(o => !o)}
      >
        {selected ? (
          <span className="font-medium text-navy">{selected.name} <span className="text-gray-400 font-normal">— {selected.mobile}</span></span>
        ) : (
          <span className="text-gray-400">Select a customer…</span>
        )}
        <span className="text-gray-400 ml-2">▾</span>
      </div>
      {open && (
        <div className="absolute z-30 mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-xl">
          <div className="p-2 border-b">
            <input
              autoFocus
              className="input text-sm"
              placeholder="Search by name or mobile..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              onClick={e => e.stopPropagation()}
            />
          </div>
          <ul className="max-h-56 overflow-y-auto py-1">
            {filtered.length === 0 ? (
              <li className="px-4 py-3 text-gray-400 text-sm text-center">No customers found</li>
            ) : filtered.map(c => (
              <li
                key={c.id}
                onClick={() => select(c)}
                className={`px-4 py-2.5 cursor-pointer hover:bg-solar-lightblue flex flex-col ${value === c.id ? 'bg-solar-lightblue' : ''}`}
              >
                <span className="font-medium text-navy text-sm">{c.name}</span>
                <span className="text-gray-400 text-xs">{c.mobile}{c.district ? ` · ${c.district}` : ''}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
