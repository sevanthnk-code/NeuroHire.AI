import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, ShieldCheck, HeartPulse, Zap } from 'lucide-react';
import './Landing.css';
import aiLogo from '../assets/ai_logo.png';

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <div className="ambient-glow"></div>

      <nav className="landing-nav">
        <div className="landing-logo">
          <img src={aiLogo} alt="NeuroHire AI" className="nav-logo-img" />
          <span>NeuroHire.<span style={{color: '#0ECFB4'}}>AI</span></span>
        </div>
        <div className="nav-actions">
          <button className="nav-signin" onClick={() => navigate('/login')}>Sign In</button>
          <button className="nav-signup" onClick={() => navigate('/login')}>Sign Up</button>
        </div>
      </nav>

      <main className="hero-section">
        <h1 className="hero-title">
          Master Your Interviews.<br/>
          With Realistic AI.<br/>
          <span className="hero-highlight">Without the pressure.</span>
        </h1>

        <p className="hero-subtitle">
          NeuroHire lets any student practice, analyze, and ace technical interviews — using dynamic AI profiles.
          No generic questions. No rigid scripts. Just results.
        </p>

        <div className="hero-actions">
          <button className="btn-solid" onClick={() => navigate('/login')}>
            Launch App
          </button>
          <button className="btn-ghost" onClick={() => navigate('/login')}>
            See Why It Matters
          </button>
        </div>

        <div className="hero-badges">
          <div className="badge">
            <Bot size={16} color="var(--neon-blue)" /> AI Powered Assessment
          </div>
          <div className="badge">
            <ShieldCheck size={16} color="var(--neon-blue)" /> Industry Standard
          </div>
          <div className="badge">
            <HeartPulse size={16} color="var(--neon-blue)" /> Built for Students
          </div>
        </div>
      </main>

      <div className="hero-preview-card">
        <div className="card-header">
          <div className="mac-dots">
            <span></span><span></span><span></span>
          </div>
        </div>
        <div className="card-body">
          <div className="mock-chat">
            <div className="mock-ai">Hello! Ready for your engineering interview at Google?</div>
            <div className="mock-user">Yes, let's do it!</div>
            <div className="mock-ai">Great. Explain the time complexity of QuickSort, specifically differentiating between the best and worst case scenarios.</div>
          </div>
        </div>
      </div>

      {/* Floating metric cards */}
      <div className="float-metric float-metric-top">
        <span className="metric-label">AI Score</span>
        <span className="metric-value">92%</span>
      </div>
      <div className="float-metric float-metric-bottom">
        <Zap size={13} className="metric-tip-icon" />
        <span>Tip: Use STAR method for answers</span>
      </div>
    </div>
  );
};

export default Landing;
