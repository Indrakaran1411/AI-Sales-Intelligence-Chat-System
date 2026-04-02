import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, BarChart3 } from 'lucide-react';

function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hello! I'm your Sales Intelligence Assistant. Ask me about top agents, revenue trends, or high-value orders." }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      // Connects to your Express backend on the new port 5001
      const response = await fetch('http://localhost:5001/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: input }),
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'bot', text: data.answer }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: "⚠️ Error: Backend is not responding. Ensure server.js is running on port 5001." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <BarChart3 size={24} />
        <h1 style={{ marginLeft: '10px', fontSize: '20px' }}>Sales Insights AI</h1>
      </header>

      <div style={styles.chatBox}>
        {messages.map((msg, i) => (
          <div key={i} style={msg.role === 'user' ? styles.userRow : styles.botRow}>
            <div style={msg.role === 'user' ? styles.userBubble : styles.botBubble}>
              <span style={styles.icon}>{msg.role === 'user' ? <User size={16}/> : <Bot size={16}/>}</span>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && <div style={styles.botRow}><div style={styles.botBubble}>Analyzing sales data...</div></div>}
        <div ref={scrollRef} />
      </div>

      <form onSubmit={handleSend} style={styles.inputArea}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about 'top agent' or 'revenue summary'..."
          style={styles.input}
        />
        <button type="submit" style={styles.button} disabled={loading}>
          <Send size={20} />
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: { display: 'flex', flexDirection: 'column', height: '100vh', backgroundColor: '#f4f7f6', fontFamily: 'sans-serif' },
  header: { display: 'flex', alignItems: 'center', padding: '15px 20px', backgroundColor: '#2c3e50', color: 'white' },
  chatBox: { flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' },
  userRow: { display: 'flex', justifyContent: 'flex-end' },
  botRow: { display: 'flex', justifyContent: 'flex-start' },
  userBubble: { backgroundColor: '#3498db', color: 'white', padding: '10px 15px', borderRadius: '15px 15px 0 15px', maxWidth: '80%', display: 'flex', alignItems: 'center', gap: '8px' },
  botBubble: { backgroundColor: 'white', color: '#333', padding: '10px 15px', borderRadius: '15px 15px 15px 0', maxWidth: '80%', boxShadow: '0 1px 2px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', gap: '8px' },
  inputArea: { display: 'flex', padding: '15px', backgroundColor: 'white', borderTop: '1px solid #ddd' },
  input: { flex: 1, padding: '12px', borderRadius: '20px', border: '1px solid #ccc', outline: 'none' },
  button: { marginLeft: '10px', backgroundColor: '#27ae60', color: 'white', border: 'none', borderRadius: '50%', width: '40px', height: '40px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  icon: { opacity: 0.6 }
};

export default App;