
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import AIConsultant from './pages/AIConsultant';
import BrandSubscription from './pages/BrandSubscription';

// Placeholder pages
const Stylists = () => (
  <div className="max-w-7xl mx-auto px-4 py-20 text-center">
    <h1 className="text-4xl font-serif font-bold">The Luxe Team</h1>
    <p className="mt-4 text-slate-500">Master stylists and specialists available for booking across India.</p>
  </div>
);

const Bookings = () => (
  <div className="max-w-7xl mx-auto px-4 py-20">
    <h1 className="text-4xl font-serif font-bold mb-8">My Appointments</h1>
    <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center text-slate-400">
      <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
      <p>No upcoming appointments found.</p>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/stylists" element={<Stylists />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/consultant" element={<AIConsultant />} />
          <Route path="/brands" element={<BrandSubscription />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
