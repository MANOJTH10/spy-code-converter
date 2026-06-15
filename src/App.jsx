import { useState, useEffect } from 'react';

export default function App() {
  const [rawText, setRawText] = useState('');
  const [cipherType, setCipherType] = useState('ROT13');
  const [logs, setLogs] = useState(() => {
    const saved = localStorage.getItem('cipherx_logs');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cipherx_logs', JSON.stringify(logs));
  }, [logs]);

  // --- CRYPTOGRAPHY ALGO ENGINES ---

  // 1. ROT13 Caesar Shift
  const runRot13 = (str) => {
    return str.replace(/[a-zA-Z]/g, (c) => {
      return String.fromCharCode(
        c.charCodeAt(0) + (c.toLowerCase() < 'n' ? 13 : -13)
      );
    });
  };

  // 2. Base64 Standard Encoder
  const runBase64 = (str) => {
    try {
      return btoa(str);
    } catch {
      return "Error: Invalid binary sequence stream string configuration.";
    }
  };

  // 3. Morse Code Key-Value Lookup Map Dictionary
  const morseDictionary = {
    'A': '.-',    'B': '-...',  'C': '-.-.',  'D': '-..',   'E': '.', 
    'F': '..-.',  'G': '--.',   'H': '....',  'I': '..',    'J': '.---', 
    'K': '-.-',   'L': '.-..',  'M': '--',    'N': '-.',    'O': '---', 
    'P': '.--.',  'Q': '--.-',  'R': '.-.',   'S': '...',   'T': '-', 
    'U': '..-',   'V': '...-',  'W': '.--',   'X': '-..-',  'Y': '-.--', 
    'Z': '--..',  
    '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....', 
    '6': '-....', '7': '--...', '8': '---..', '9': '----.', '0': '-----',
    ' ': '/' // Slash handles space character gaps between words clearly
  };

  const runMorseCode = (str) => {
    return str
      .toUpperCase()
      .split('')
      .map(char => morseDictionary[char] || char) // fallback to literal if symbol not found
      .join(' ');
  };

  // Dynamic evaluation routing pipeline selector matching active matrix selections
  const computeCipher = () => {
    if (!rawText) return 'Awaiting intercept data signal input streams...';
    switch (cipherType) {
      case 'ROT13': return runRot13(rawText);
      case 'BASE64': return runBase64(rawText);
      case 'MORSE': return runMorseCode(rawText);
      case 'REVERSE': return rawText.split('').reverse().join('');
      default: return rawText;
    }
  };

  const outputCipher = computeCipher();

  const handleSaveLogPacket = () => {
    if (!rawText.trim()) return;
    const newLog = {
      id: `packet-${Date.now()}`,
      timestamp: new Date().toLocaleTimeString(),
      original: rawText,
      encrypted: outputCipher,
      algorithm: cipherType
    };
    setLogs([newLog, ...logs]);
    setRawText('');
  };

  const handleClearLogRecord = (id) => {
    setLogs(logs.filter(log => log.id !== id));
  };

  // --- REUSABLE INLINE TERMINAL STYLING OBJECTS ---
  const terminalBoxStyle = {
    display: 'flex', flexDirection: 'column', background: '#0d1527',
    border: '1px solid #1e293b', borderRadius: '8px', overflow: 'hidden'
  };

  const boxTopHeaderStyle = {
    background: '#0f172a', padding: '8px 16px', borderBottom: '1px solid #1e293b',
    fontSize: '0.75rem', fontFamily: 'monospace', color: '#64748b', fontWeight: 'bold'
  };

  return (
    <div style={{
      maxWidth: '1100px', margin: '0 auto', fontFamily: "'Inter', monospace, sans-serif",
      backgroundColor: '#030712', minHeight: '100vh', padding: '30px 20px', boxSizing: 'border-box'
    }}>
      
      {/* TERMINAL HEADER PANEL */}
      <header style={{
        background: '#0f172a', padding: '16px 24px', display: 'flex', alignItems: 'center',
        gap: '14px', borderRadius: '10px', border: '1px solid #1e293b', marginBottom: '25px'
      }}>
        <div style={{
          width: '12px', height: '12px', background: '#10b981', borderRadius: '50%',
          boxShadow: '0 0 10px #10b981', animation: 'pulse 2s infinite'
        }}></div>
        <h1 style={{ fontSize: '1rem', color: '#94a3b8', margin: 0, fontFamily: 'monospace', fontWeight: 'bold', letterSpacing: '0.5px' }}>
          CipherX // Intercept Encryption Console
        </h1>
      </header>

      {/* CORE INPUT/OUTPUT TERMINAL SPLIT SCREEN GRID */}
      <main style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '25px', marginBottom: '30px' }}>
        
        {/* RAW INTELLIGENCE DECK */}
        <section style={terminalBoxStyle}>
          <div style={boxTopHeaderStyle}><span>INPUT_RAW_INTELLIGENCE_STREAM</span></div>
          <textarea 
            placeholder="Type secret intel text here to begin algorithm serialization transformations..."
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            style={{
              background: 'transparent', border: 'none', padding: '20px', color: '#f8fafc',
              fontFamily: 'monospace', fontSize: '0.95rem', height: '240px', resize: 'none',
              outline: 'none', boxSizing: 'border-box', width: '100%'
            }}
          />
          <div style={{ padding: '14px 20px', background: '#0f172a', borderTop: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '15px' }}>
            <select 
              value={cipherType} 
              onChange={(e) => setCipherType(e.target.value)} 
              style={{ background: '#1e293b', color: '#cbd5e1', border: '1px solid #334155', padding: '8px 12px', fontSize: '0.85rem', fontFamily: 'monospace', borderRadius: '6px', outline: 'none', cursor: 'pointer' }}
            >
              <option value="ROT13">ROT13 Caesar Shift</option>
              <option value="BASE64">Base64 Standard Encode</option>
              <option value="MORSE">Morse Code Translator 📻</option>
              <option value="REVERSE">Reverse String Shift</option>
            </select>
            <button 
              onClick={handleSaveLogPacket} 
              disabled={!rawText.trim()} 
              style={{
                background: rawText.trim() ? '#3b82f6' : '#1e293b', color: rawText.trim() ? '#ffffff' : '#475569',
                padding: '8px 16px', border: 'none', fontSize: '0.85rem', fontFamily: 'monospace',
                borderRadius: '6px', cursor: rawText.trim() ? 'pointer' : 'not-allowed', fontWeight: 'bold'
              }}
            >
              Save Log Packet 💾
            </button>
          </div>
        </section>

        {/* SECURE ENCRYPTED OUTPUT VIEWPORT */}
        <section style={{ ...terminalBoxStyle, background: '#070c16', borderColor: '#1e293b' }}>
          <div style={boxTopHeaderStyle}><span>ENCRYPTED_OUTPUT_STREAM_BUFFER</span></div>
          <div style={{
            padding: '20px', color: '#10b981', fontFamily: 'monospace', fontSize: '1rem',
            height: '290px', overflowY: 'auto', whiteSpace: 'pre-wrap', wordBreak: 'break-all',
            boxSizing: 'border-box', lineHeight: '1.6', letterSpacing: cipherType === 'MORSE' ? '1.5px' : '0.5px'
          }}>
            <code>{outputCipher}</code>
          </div>
        </section>

      </main>

      {/* FOOTER ARCHIVE LOGGING PANELS DECK */}
      <footer style={{ background: '#0b1121', border: '1px solid #1e293b', borderRadius: '10px', padding: '25px' }}>
        <h3 style={{ margin: '0 0 15px 0', fontSize: '0.85rem', color: '#64748b', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Decryption Logs Ledger Archive ({logs.length} Packets Stored)
        </h3>
        
        <div style={{ maxHeight: '220px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {logs.length === 0 ? (
            <p style={{ fontFamily: 'monospace', fontSize: '0.85rem', color: '#475569', textAlign: 'center', padding: '20px 0', margin: 0 }}>
              No data payload logs cached to local storage ledger stacks yet.
            </p>
          ) : (
            logs.map(log => (
              <div key={log.id} style={{ display: 'flex', alignItems: 'center', gap: '15px', background: '#0e172c', padding: '12px 18px', border: '1px solid #1e293b', borderRadius: '6px', fontFamily: 'monospace', fontSize: '0.85rem', boxSizing: 'border-box' }}>
                <span style={{ color: '#475569' }}>[{log.timestamp}]</span>
                <span style={{ background: '#2563eb', color: '#ffffff', padding: '2px 8px', borderRadius: '4px', fontSize: '0.7rem', fontWeight: 'bold' }}>{log.algorithm}</span>
                <div style={{ flex: '1', minWidth: '0' }}>
                  <p style={{ margin: '0 0 4px 0', color: '#94a3b8', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}><strong>Raw Text:</strong> {log.original}</p>
                  <p style={{ margin: 0, color: '#10b981', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}><strong>Encrypted:</strong> {log.encrypted}</p>
                </div>
                <button 
                  onClick={() => handleClearLogRecord(log.id)} 
                  style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '0.85rem', padding: '4px', fontWeight: 'bold' }}
                >
                  Wipe 🗑️
                </button>
              </div>
            ))
          )}
        </div>
      </footer>

    </div>
  );
}