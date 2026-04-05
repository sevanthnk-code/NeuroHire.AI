import React from 'react';
import { Target, TrendingUp, AlertCircle, CheckCircle2, ChevronRight, BarChart, Trophy, Star, Zap } from 'lucide-react';
import PerformanceGraphs from '../components/PerformanceGraphs';
import './Performance.css';

const Performance = () => {
  const [history, setHistory] = React.useState([]);
  const [avgScore, setAvgScore] = React.useState(84);

  React.useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('interviewHistory') || '[]');
    if (stored.length > 0) {
      setHistory(stored);
      const avg = Math.round(stored.reduce((acc, s) => acc + s.score, 0) / stored.length);
      setAvgScore(avg);
    }
  }, []);

  const getBadgeIcon = (type) => {
    switch (type) {
      case 'GOLDEN': return <Trophy size={14} color="#FFD700" />;
      case 'SILVER': return <Star size={14} color="#E0E0E0" />;
      case 'ELITE': return <Zap size={14} color="#0ECFB4" />;
      default: return null;
    }
  };

  return (
    <div className="perf-container">
      <div className="perf-header glass-panel">
        <div>
          <h1 className="text-gradient">Performance Insights</h1>
          <p className="subtitle">Detailed breakdown of your interview metrics and skill progression.</p>
        </div>
        <div className="perf-summary-pill neon-border">
          <span className="label">Current Readiness</span>
          <span className="value text-gradient">{avgScore}%</span>
        </div>
      </div>

      <div className="perf-layout">
        {/* Left Column - Detailed Breakdown */}
        <div className="perf-details">
          <div className="glass-panel section-card">
            <h2 className="section-title"><Target size={20} color="var(--neon-blue)" /> Weakest Areas</h2>
            <div className="feedback-cards warning">
              <div className="feedback-card">
                <AlertCircle size={20} />
                <div>
                  <h4>System Architecture (Score: 60%)</h4>
                  <p>Consistently missing caching layers in design questions. Review Redis and basic distributed systems.</p>
                </div>
              </div>
              <div className="feedback-card">
                <AlertCircle size={20} />
                <div>
                  <h4>Filler Words (Count: 14)</h4>
                  <p>Voice analysis (simulated) detected frequent use of "um" and "like". Try taking a breath instead of filling silence.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel section-card mt-24">
            <h2 className="section-title"><CheckCircle2 size={20} color="#34d399" /> Strongest Areas</h2>
            <div className="feedback-cards success">
              <div className="feedback-card">
                <CheckCircle2 size={20} />
                <div>
                  <h4>Algorithmic Approach (Score: 92%)</h4>
                  <p>Excellent optimization of Big-O complexity during your latest Amazon mock interview simulation.</p>
                </div>
              </div>
              <div className="feedback-card">
                <CheckCircle2 size={20} />
                <div>
                  <h4>Confidence & Tone</h4>
                  <p>Your vocal projection and response timing emulate the top 5% of successful candidates.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Session History */}
        <div className="perf-history glass-panel">
          <h2 className="section-title"><BarChart size={20} color="var(--neon-purple)" /> Interview History</h2>
          
          <div className="history-timeline">
            {history.map((s, index) => (
              <div key={s.id} className="timeline-item">
                <div className={`timeline-dot ${index === 0 ? 'top' : ''}`}></div>
                <div className="history-content">
                  <div className="history-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div className={`mini-badge-v2 ${s.badge?.toLowerCase()}`}>
                        {getBadgeIcon(s.badge)}
                      </div>
                      <h4>{s.role}</h4>
                    </div>
                    <span className="history-score">{Math.round(s.score)}/100</span>
                  </div>
                  <p>Technical MCQ • {s.date}</p>
                  <div className="micro-stats">
                    <span>Logic: {s.stats.logic}/10</span>
                    <span>Comm: {s.stats.comm}/10</span>
                    <span>Design: {s.stats.design}/10</span>
                    <span style={{ color: 'var(--neon-teal)' }}>Beh (AI): {s.stats.behavioral}/10</span>
                  </div>
                </div>
              </div>
            ))}

            {history.length === 0 && (
              <p style={{ padding: '20px', color: 'var(--text-secondary)' }}>No interview history found. Your results will appear here after your first session.</p>
            )}

            <button className="btn-secondary full-width mt-16">
              View All Past Sessions <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="perf-charts mt-24">
        {/* Reuse the PerformanceGraphs component we already built */}
        <PerformanceGraphs />
      </div>

    </div>
  );
};

export default Performance;
