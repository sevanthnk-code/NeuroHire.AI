import React, { useState } from 'react';
import { UploadCloud, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import './CVAnalyzer.css';

const CVAnalyzer = () => {
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === 'application/pdf') {
      setFile(droppedFile);
    }
  };

  const handleUpload = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile && uploadedFile.type === 'application/pdf') {
      setFile(uploadedFile);
    }
  };

  const startAnalysis = () => {
    if (!file) return;
    setAnalyzing(true);
    // Mock analysis delay
    setTimeout(() => {
      setAnalyzing(false);
      setResults({
        atsScore: 78,
        strengths: ['Clear education block', 'Good use of action verbs in recent roles', 'Formatting is ATS-friendly'],
        weaknesses: ['Missing key skills for target role (e.g., Docker, AWS)', 'Include more quantifiable metrics (numbers)'],
        keywords: ['JavaScript', 'React', 'Node.js']
      });
    }, 2500);
  };

  return (
    <div className="cv-container">
      <div className="glass-panel header-panel">
        <h2 className="text-gradient" style={{ fontSize: '32px', marginBottom: '8px', fontWeight: 800 }}>Resume Intelligence & ATS Scanner</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>Upload your resume (PDF) to get an ATS match score and AI-driven improvements tailored for top tech roles.</p>
      </div>

      <div className="cv-content">
        {/* Upload Section */}
        <div className="glass-panel upload-panel">
          {!results ? (
            <div 
              className={`dropzone ${file ? 'has-file' : ''} ${isDragging ? 'dragging' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
            >
              {!file ? (
                <>
                  <div className="upload-icon-wrapper animate-float">
                    <UploadCloud size={48} color="#0ECFB4" />
                  </div>
                  <h3>Drag & Drop your Resume</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>or</p>
                  <label className="btn-secondary upload-btn" style={{ width: 'auto', display: 'inline-flex' }}>
                    Browse Files
                    <input type="file" accept=".pdf" hidden onChange={handleUpload} />
                  </label>
                  <p className="formats-text">Supported formats: PDF (Max 5MB)</p>
                </>
              ) : (
                <div className="selected-file">
                  <FileText size={48} color="#0ECFB4" />
                  <h3>{file.name}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                  <button className="btn-primary highlight-glow mt-20" onClick={startAnalysis} disabled={analyzing}>
                    {analyzing ? 'Scanning Resume via AI...' : 'Scan Resume'}
                  </button>
                  {analyzing && <div className="scanning-bar"><div className="scan-line"></div></div>}
                </div>
              )}
            </div>
          ) : (
            <div className="results-panel">
              <div className="score-circle">
                <svg viewBox="0 0 36 36" className="circular-chart">
                  <defs>
                    <linearGradient id="tealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#02C5FF" />
                      <stop offset="100%" stopColor="#0ECFB4" />
                    </linearGradient>
                  </defs>
                  <path className="circle-bg"
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path className="circle"
                    strokeDasharray={`${results.atsScore}, 100`}
                    d="M18 2.0845
                      a 15.9155 15.9155 0 0 1 0 31.831
                      a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <text x="18" y="20.35" className="percentage">{results.atsScore}%</text>
                </svg>
                <h4 style={{ marginTop: '12px' }}>ATS Match Score</h4>
              </div>

              <div className="feedback-list">
                <div className="feedback-item success">
                  <h4><CheckCircle size={18} /> Strengths</h4>
                  <ul>
                    {results.strengths.map((str, i) => <li key={i}>{str}</li>)}
                  </ul>
                </div>
                <div className="feedback-item warning">
                  <h4><AlertCircle size={18} /> Areas to Improve</h4>
                  <ul>
                    {results.weaknesses.map((wk, i) => <li key={i}>{wk}</li>)}
                  </ul>
                </div>
              </div>

              <button className="btn-secondary" style={{ width: 'auto' }} onClick={() => {setFile(null); setResults(null);}}>
                Analyze Another Resume
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CVAnalyzer;
