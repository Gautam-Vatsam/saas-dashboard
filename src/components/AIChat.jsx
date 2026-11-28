import React, { useState } from 'react';

export default function AIChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [tenantId, setTenantId] = useState('jll');

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { text: input, sender: 'user' };
    setMessages([...messages, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Client-ID': tenantId
        },
        body: JSON.stringify({ message: input, tenantId })
      });

      if (!res.ok) throw new Error('AI chat failed');

      const data = await res.json();
      setMessages([...messages, userMessage, { text: data.reply, sender: 'ai' }]);
    } catch (err) {
      setMessages([...messages, userMessage, { text: 'AI service unavailable. Please check Azure OpenAI settings.', sender: 'ai', error: true }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-4">
      <h5 className="mb-3">AI Assistant</h5>
      <div className="mb-3">
        <label className="form-label">Tenant</label>
        <select
          className="form-select"
          value={tenantId}
          onChange={e => setTenantId(e.target.value)}
        >
          <option value="jll">jll</option>
          <option value="cohabit8">cohabit8</option>
          <option value="spaciya">spaciya</option>
        </select>
      </div>
      <div className="border rounded p-3 mb-3" style={{ minHeight: '200px', background: '#f8f9fa' }}>
        {messages.length === 0 && <p className="text-muted small">Ask me about properties, inspections, or compliance.</p>}
        {messages.map((m, i) => (
          <div key={i} className={`mb-2 ${m.sender === 'user' ? 'text-end' : ''}`}>
            <span className={`badge ${m.sender === 'user' ? 'bg-primary' : 'bg-secondary'}`}>
              {m.sender === 'user' ? 'You' : 'AI'}
            </span>
            <div className={`mt-1 p-2 rounded ${m.sender === 'user' ? 'bg-primary text-white' : 'bg-white border'}`}>
              {m.error ? <span className="text-danger">{m.text}</span> : m.text}
            </div>
          </div>
        ))}
        {loading && <div className="text-muted small">AI is typing...</div>}
      </div>
      <form onSubmit={sendMessage} className="input-group">
        <input
          type="text"
          className="form-control"
          placeholder="Ask about properties, inspections, compliance..."
          value={input}
          onChange={e => setInput(e.target.value)}
          disabled={loading}
        />
        <button className="btn btn-primary" type="submit" disabled={loading}>Send</button>
      </form>
      <p className="mt-2 text-muted small">
        Powered by Azure OpenAI (GPT-4o-mini) &bull; Tenant-scoped via X-Client-ID
      </p>
    </div>
  );
}
