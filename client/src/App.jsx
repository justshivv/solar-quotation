import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './pages/Dashboard';
import Items from './pages/Items';
import Customers from './pages/Customers';
import Quotations from './pages/Quotations';
import NewQuotation from './pages/NewQuotation';
import QuotationView from './pages/QuotationView';

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', minHeight: '100vh', background: '#F4F6FB' }}>
        <div style={{ position: 'sticky', top: 0, height: '100vh', flexShrink: 0 }}>
          <Sidebar />
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <TopBar />
          <main style={{ flex: 1, background: '#F4F6FB' }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/items" element={<Items />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/quotations" element={<Quotations />} />
              <Route path="/quotations/new" element={<NewQuotation />} />
              <Route path="/quotations/:id/edit" element={<NewQuotation />} />
              <Route path="/quotations/:id" element={<QuotationView />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}
