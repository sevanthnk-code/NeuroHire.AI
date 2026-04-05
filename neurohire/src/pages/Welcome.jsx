import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, FileText, MessageSquare, ClipboardList, Users, Bot } from 'lucide-react';
import './Welcome.css';
import aiLogo from '../assets/ai_logo.png';

const FeatureChip = ({ label }) => (
  <span className="wlc-chip">{label}</span>
);

const Welcome = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');

  useEffect(() => {
    try {
      const stored = localStorage.getItem('userProfile');
      if (stored) {
        const profile = JSON.parse(stored);
        setUserName(profile.name || '');
      }
    } catch {
      // silently ignore
    }
  }, []);

  const handleStart = () => {
    navigate('/interview-setup');
  };

  const features = [
    { label: 'Interview Practice', icon: <Users size={13} /> },
    { label: 'AI Resumes', icon: <FileText size={13} /> },
    { label: 'Cover Letters', icon: <ClipboardList size={13} /> },
    { label: 'Thank You Notes', icon: <MessageSquare size={13} /> },
    { label: 'Interview Copilot', icon: <Bot size={13} /> },
    { label: 'AI Pre-Screens', icon: <Zap size={13} /> },
  ];

  return (
    <div className="wlc-container">
      {/* Ambient background glows */}
      <div className="wlc-glow wlc-glow-1" />
      <div className="wlc-glow wlc-glow-2" />
      <div className="wlc-glow wlc-glow-3" />

      {/* Navbar */}
      <nav className="wlc-nav">
        <div className="wlc-logo">
          <img src={aiLogo} alt="NeuroHire AI" className="wlc-logo-img" />
          <span>NeuroHire.<span className="wlc-logo-accent">AI</span></span>
        </div>
        <div className="wlc-nav-right">
          <span className="wlc-greeting">
            {userName ? `Welcome back, ${userName}!` : 'Welcome back!'}
          </span>
        </div>
      </nav>

      {/* Hero */}
      <main className="wlc-hero">
        <div className="wlc-hero-content">
          <div className="wlc-eyebrow">
            <Zap size={14} className="wlc-eyebrow-icon" />
            AI-Powered Interview Platform
          </div>

          <h1 className="wlc-title">
            Supercharge<br />
            Your Interviews<br />
            <span className="wlc-title-accent">With AI</span>
          </h1>

          <p className="wlc-subtitle">
            The complete AI toolkit for <strong>job seekers</strong> to ace interviews and land roles.
            Also trusted by <strong>companies</strong> hiring top talent and{' '}
            <strong>institutions</strong> preparing students for career success.
          </p>

          {/* Feature chips */}
          <div className="wlc-chips">
            {features.map((f) => (
              <FeatureChip key={f.label} label={f.label} />
            ))}
          </div>

          {/* CTA */}
          <button className="wlc-start-btn" onClick={handleStart}>
            <Zap size={18} fill="currentColor" />
            Start Interviewing
          </button>
        </div>

        {/* Decorative right panel */}
        <div className="wlc-visual">
          <div className="wlc-card wlc-card-main">
            <div className="wlc-card-header">
              <div className="wlc-mac-dots">
                <span /><span /><span />
              </div>
              <span className="wlc-card-title">Live Mock Interview</span>
            </div>
            <div className="wlc-card-body">
              <div className="wlc-chat">
                <div className="wlc-msg wlc-msg-ai">
                  Hello! Ready for your engineering interview at Google?
                </div>
                <div className="wlc-msg wlc-msg-user">
                  Yes, let's do it!
                </div>
                <div className="wlc-msg wlc-msg-ai">
                  Great. Explain the time complexity of QuickSort, differentiating between best and worst cases.
                </div>
                <div className="wlc-typing">
                  <span /><span /><span />
                </div>
              </div>
            </div>
          </div>

          {/* Float cards */}
          <div className="wlc-float-card wlc-float-score">
            <span className="wlc-float-label">AI Score</span>
            <span className="wlc-float-value">92%</span>
          </div>
          <div className="wlc-float-card wlc-float-tip">
            <Zap size={12} />
            <span>Tip: Use STAR method for behavioral answers</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Welcome;
