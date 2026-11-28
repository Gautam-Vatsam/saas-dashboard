import React, { useState } from 'react';

export default function AITicketSuggestion() {
  const [description, setDescription] = useState('');
  const [suggestion, setSuggestion] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const suggest = async (e) => {
    e.preventDefault();
    if (!description.trim()) return;

    setLoading(true);
    setError(null);
    setSuggestion(null);

    try {
      const res = await fetch('/api/ai/suggest-ticket', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Client-ID': 'jll'
        },
        body: JSON.stringify(description)
      });

      if (!res.ok) throw new Error('AI suggestion failed');

      const data = await res.json();
      setSuggestion(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-4">
      <h5 className="mb-3">AI Ticket Triage</h5>
      <p className="text-muted small mb-3">
        Enter a free-text issue description. AI suggests category, priority, and troubleshooting steps via Azure OpenAI.
      </p>

      <form onSubmit={suggest}>
        <div className="mb-3">
          <label className="form-label">Issue description</label>
          <textarea
            className="form-control"
            rows={4}
            placeholder="e.g. Fire door on 3rd floor won't close, smoke seal damaged"
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </div>
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? 'Analyzing...' : 'Get AI Suggestion'}
        </button>
      </form>

      {error && <div className="alert alert-danger mt-3">{error}</div>}

      {suggestion && (
        <div className="mt-4">
          <div className="row">
            <div className="col-md-4">
              <span className={`badge ${suggestion.Priority === 'Urgent' || suggestion.Priority === 'High' ? 'bg-danger' : suggestion.Priority === 'Medium' ? 'bg-warning' : 'bg-success'}`}>
                {suggestion.Priority}
              </span>
            </div>
            <div className="col-md-4">
              <strong>Category:</strong> {suggestion.Category}
            </div>
          </div>
          <div className="mt-2">
            <strong>Reasoning:</strong> {suggestion.Reasoning}
          </div>
          <div className="mt-3">
            <strong>Troubleshooting Steps:</strong>
            <ol className="mt-2">
              {(suggestion.TroubleshootingSteps ?? []).map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
