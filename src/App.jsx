import { useEffect, useState } from 'react';
import './App.css';

export default function App() {
  const [text, setText] = useState('');
  const [vowelCount, setVowelCount] = useState(0);
  const [wordCount, setWordCount] = useState(0);

  useEffect(() => {
    // Count vowels
    const vowels = text.match(/[aeiouAEIOU]/g);
    setVowelCount(vowels ? vowels.length : 0);

    // Count words
    const words = text.trim().split(/\s+/).filter(word => word.length > 0);
    setWordCount(words.length);
  }, [text]);

  const handleClear = () => {
    setText('');
  };

  return (
    <div className="app-wrapper">
      <div className="header">
        <h1 className="main-title">Text Analyzer</h1>
        <p className="main-subtitle">Real-time vowel and word counter</p>
      </div>

      <div className="main-card">
        <div className="textarea-wrapper">
          <textarea
            className="text-area"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste your text here to analyze..."
            rows="10"
          />
        </div>

        <div className="actions">
          <button className="btn-clear" onClick={handleClear}>
            🗑️ Clear Text
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-box">
            <div className="stat-label">Total Vowels</div>
            <div className="stat-number">{vowelCount}</div>
          </div>

          <div className="stat-box word-stat">
            <div className="stat-label">Total Words</div>
            <div className="stat-number">{wordCount}</div>
          </div>
        </div>

        {text ? (
          <div className="extra-info">
            <div className="info-item">
              <span className="info-label">Characters</span>
              <span className="info-value">{text.length}</span>
            </div>
            <div className="info-item">
              <span className="info-label">No Spaces</span>
              <span className="info-value">{text.replace(/\s/g, '').length}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Sentences</span>
              <span className="info-value">
                {text.split(/[.!?]+/).filter(s => s.trim().length > 0).length}
              </span>
            </div>
          </div>
        ) : (
          <div className="empty-state">
            Start typing to see statistics...
          </div>
        )}
      </div>
    </div>
  );
}