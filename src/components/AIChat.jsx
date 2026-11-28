import React, { useState } from 'react';

export default function AIChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [tenantId, setTenantId] = useState('demo-tenant');

  const sendMessage = async (event) => {
    event.preventDefault();
    const message = input.trim();
    if (!message || loading) return;

    setMessages(current => [...current, { text: message, sender: 'user' }]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Client-ID': tenantId
        },
        body: JSON.stringify({ message, tenantId })
      });

      if (!response.ok) {
        throw new Error(`Chat request failed (${response.status})`);
      }

      const data = await response.json();
      setMessages(current => [
        ...current,
        { text: data.reply ?? 'The assistant returned an empty response.', sender: 'ai' }
      ]);
    } catch (error) {
      setMessages(current => [
        ...current,
        {
          text: 'I could not reach the AI service. Check that the API is running, the user is authenticated, and Azure OpenAI is configured.',
          sender: 'ai',
          error: true
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card p-4" aria-label="AI assistant">
      <div className="d-flex justify-content-between align-items-start mb-3">
        <div>
          <h5 className="mb-1">Ask Gautam AI</h5>
          <p className="text-muted small mb-0">
            A demo assistant for SaaS architecture, .NET, Azure and AI engineering.
          </p>
        </div>
        <span className="badge bg-dark">AI Assistant</span>
      </div>

      <div className="mb-3">
        <label className="form-label" htmlFor="chat-tenant">Demo tenant</label>
        <input
          id="chat-tenant"
          className="form-control"
          value={tenantId}
          onChange={event => setTenantId(event.target.value)}
          maxLength={64}
          autoComplete="off"
        />
        <div className="form-text">
          Demonstration header only. The API must independently authorize tenant access.
        </div>
      </div>

      <div
        className="border rounded p-3 mb-3"
        style={{ minHeight: '240px', maxHeight: '420px', overflowY: 'auto', background: '#f8f9fa' }}
        aria-live="polite"
        aria-relevant="additions"
      >
        {messages.length === 0 && (
          <p className="text-muted small mb-0">
            Try asking about multi-tenant SaaS design, ASP.NET Core, Azure architecture or PDF generation.
          </p>
        )}

        {messages.map((message, index) => (
          <div key={`${message.sender}-${index}`} className={`mb-3 ${message.sender === 'user' ? 'text-end' : ''}`}>
            <span className={`badge ${message.sender === 'user' ? 'bg-primary' : 'bg-secondary'}`}>
              {message.sender === 'user' ? 'You' : 'Assistant'}
            </span>
            <div className={`mt-1 p-2 rounded ${message.sender === 'user' ? 'bg-primary text-white' : 'bg-white border'}`}>
              <span className={message.error ? 'text-danger' : ''}>{message.text}</span>
            </div>
          </div>
        ))}

        {loading && <p className="text-muted small mb-0">Assistant is thinking…</p>}
      </div>

      <form onSubmit={sendMessage} className="input-group">
        <input
          type="text"
          className="form-control"
          placeholder="Ask a technical question…"
          value={input}
          onChange={event => setInput(event.target.value)}
          disabled={loading}
          maxLength={2000}
          aria-label="Your message"
        />
        <button className="btn btn-primary" type="submit" disabled={loading || !input.trim()}>
          {loading ? 'Sending…' : 'Send'}
        </button>
      </form>

      <p className="mt-2 text-muted small mb-0">
        Backend: ASP.NET Core API · Model provider: Azure OpenAI · Never expose API keys in the browser.
      </p>
    </section>
  );
}
