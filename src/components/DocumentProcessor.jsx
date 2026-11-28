import React, { useState } from 'react';

export default function DocumentProcessor() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/documents/process', {
        method: 'POST',
        headers: {
          'X-Client-ID': 'jll'
        },
        body: formData
      });

      if (!res.ok) throw new Error('Document processing failed');

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-4">
      <h5 className="mb-3">AI Document Processing</h5>
      <p className="text-muted small mb-3">
        Upload an inspection or compliance document. AI extracts fields using Azure OpenAI (RAG-style extraction).
      </p>

      <form onSubmit={handleUpload}>
        <div className="mb-3">
          <label className="form-label">Select document</label>
          <input
            type="file"
            className="form-control"
            accept=".pdf,.png,.jpg,.jpeg,.txt"
            onChange={e => setFile(e.target.files?.[0])}
            required
          />
        </div>
        <button className="btn btn-primary" type="submit" disabled={loading || !file}>
          {loading ? 'Processing with AI...' : 'Process Document'}
        </button>
      </form>

      {error && <div className="alert alert-danger mt-3">{error}</div>}

      {result && (
        <div className="mt-4">
          <h6>Extraction Result</h6>
          <div className="row">
            <div className="col-md-4">
              <strong>File:</strong> {result.fileName}<br />
              <strong>Tenant:</strong> {result.tenantId}<br />
              <strong>Processed:</strong> {new Date(result.processedAt).toLocaleString()}
            </div>
            <div className="col-md-8">
              <table className="table table-sm table-bordered">
                <tbody>
                  <tr><td><strong>Document Type</strong></td><td>{result.extracted?.DocumentType ?? '—'}</td></tr>
                  <tr><td><strong>Inspection Date</strong></td><td>{result.extracted?.InspectionDate ?? '—'}</td></tr>
                  <tr><td><strong>Inspector</strong></td><td>{result.extracted?.InspectorName ?? '—'}</td></tr>
                  <tr><td><strong>Pass / Fail</strong></td><td>{result.extracted?.PassFail ?? '—'}</td></tr>
                  <tr>
                    <td><strong>Deficiencies</strong></td>
                    <td>
                      {Array.isArray(result.extracted?.Deficiencies) && result.extracted.Deficiencies.length > 0
                        ? result.extracted.Deficiencies.join(', ')
                        : '—'}
                    </td>
                  </tr>
                  <tr><td><strong>Summary</strong></td><td>{result.extracted?.Summary ?? '—'}</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
