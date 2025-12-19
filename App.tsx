import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import NewCase from './pages/NewCase';
import CaseDetail from './pages/CaseDetail';

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/new-case" element={<NewCase />} />
          <Route path="/case/:id" element={<CaseDetail />} />
          <Route path="/billing" element={<div className="text-center py-20 text-slate-500">Billing Settings Placeholder</div>} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
