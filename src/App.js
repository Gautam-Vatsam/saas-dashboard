import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import AIChat from './components/AIChat';
import DocumentProcessor from './components/DocumentProcessor';
import AITicketSuggestion from './components/AITicketSuggestion';

const tabs = [
  { key: 'properties', label: 'Properties' },
  { key: 'ai-chat', label: 'AI Assistant' },
  { key: 'documents', label: 'Document AI' },
  { key: 'tickets', label: 'AI Ticket Triage' }
];

function App() {
  const [activeTab, setActiveTab] = useState('properties');
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newName, setNewName] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const clientId = 'jll';

  useEffect(() => {
    loadProperties();
  }, []);

  const loadProperties = async () => {
    try {
      const res = await axios.get('/api/properties', {
        headers: { 'X-Client-ID': clientId }
      });
      setProperties(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createProperty = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/properties', { name: newName, address: newAddress }, {
        headers: { 'X-Client-ID': clientId }
      });
      setNewName('');
      setNewAddress('');
      await loadProperties();
    } catch (err) {
      setError(err.message);
    }
  };

  const renderTab = () => {
    switch (activeTab) {
      case 'ai-chat': return <AIChat />;
      case 'documents': return <DocumentProcessor />;
      case 'tickets': return <AITicketSuggestion />;
      default: return <PropertiesView />;
    }
  };

  function PropertiesView() {
    return (
      <>
        {loading && <div className="text-center py-5">Loading properties...</div>}
        {!loading && (
          <>
            {error && <div className="alert alert-danger">{error}</div>}
            <div className="card mb-4">
              <div className="card-body">
                <h5 className="card-title">Add Property</h5>
                <form onSubmit={createProperty} className="row g-3">
                  <div className="col-md-4">
                    <input
                      type="text" className="form-control" placeholder="Property name"
                      value={newName} onChange={e => setNewName(e.target.value)} required />
                  </div>
                  <div className="col-md-4">
                    <input
                      type="text" className="form-control" placeholder="Address"
                      value={newAddress} onChange={e => setNewAddress(e.target.value)} />
                  </div>
                  <div className="col-md-auto d-grid">
                    <button type="submit" className="btn btn-primary">Create</button>
                  </div>
                </form>
              </div>
            </div>

            <h5>Properties ({properties.length})</h5>
            <div className="table-responsive">
              <table className="table table-striped table-hover">
                <thead className="table-dark">
                  <tr>
                    <th>Name</th>
                    <th>Address</th>
                    <th>Tenant</th>
                  </tr>
                </thead>
                <tbody>
                  {properties.map(p => (
                    <tr key={p.id}>
                      <td>{p.name}</td>
                      <td>{p.address ?? '—'}</td>
                      <td><span className="badge bg-primary">{clientId}</span></td>
                    </tr>
                  ))}
                  {properties.length === 0 && (
                    <tr><td colSpan={3} className="text-center text-muted">No properties found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </>
    );
  }

  return (
    <div className="container py-4">
      <nav className="navbar navbar-dark bg-dark mb-4">
        <span className="navbar-brand">MultiTenantSaaS Dashboard</span>
        <span className="text-muted ms-auto">Tenant: {clientId}</span>
      </nav>

      <ul className="nav nav-tabs mb-4">
        {tabs.map(t => (
          <li key={t.key} className="nav-item" role="presentation">
            <button
              className={`nav-link ${activeTab === t.key ? 'active' : ''}`}
              onClick={() => setActiveTab(t.key)}
              type="button"
              role="tab"
              aria-selected={activeTab === t.key}
            >
              {t.label}
            </button>
          </li>
        ))}
      </ul>

      {renderTab()}

      <footer className="mt-5 text-muted text-center small">
        Built with React + ASP.NET Core 8 &bull; AI via Azure OpenAI &bull; Tenant-scoped via X-Client-ID
      </footer>
    </div>
  );
}

export default App;
