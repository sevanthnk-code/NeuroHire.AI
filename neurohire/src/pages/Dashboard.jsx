import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, TrendingUp, Award, Clock, Trophy, Star, Zap, ExternalLink } from 'lucide-react';
import PerformanceGraphs from '../components/PerformanceGraphs';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({ name: 'User' });
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState({ overall: 84, count: 12, time: '4.5 hrs' });

  useEffect(() => {
    const storedProfile = JSON.parse(localStorage.getItem('userProfile'));
    if (storedProfile) setProfile(storedProfile);

    const storedHistory = JSON.parse(localStorage.getItem('interviewHistory') || '[]');
    if (storedHistory.length > 0) {
      setHistory(storedHistory);
      const avg = Math.round(storedHistory.reduce((acc, s) => acc + s.score, 0) / storedHistory.length);
      setStats({
        overall: avg,
        count: storedHistory.length,
        time: (storedHistory.length * 0.4).toFixed(1) + ' hrs'
      });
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
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1 className="text-gradient" style={{ fontSize: '32px' }}>Welcome back, {profile.name}!</h1>
          <p className="subtitle">Ready to crush your next interview?</p>
        </div>
        <button className="btn-primary highlight-glow" onClick={() => navigate('/interview-setup')}>
          <Play fill="white" size={18} />
          Start Mock Interview
        </button>
      </header>

      <div className="stats-grid">
        <div className="glass-panel stat-card">
          <div className="stat-icon neon-border"><TrendingUp size={24} color="#0ECFB4" /></div>
          <div>
            <h3>Overall Score</h3>
            <p className="stat-value text-gradient">{stats.overall}%</p>
          </div>
        </div>
        
        <div className="glass-panel stat-card">
          <div className="stat-icon neon-border" style={{ borderColor: '#0ECFB4' }}>
            <Award size={24} color="#0ECFB4" />
          </div>
          <div>
            <h3>Interviews Taken</h3>
            <p className="stat-value">{stats.count}</p>
          </div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-icon neon-border" style={{ borderColor: '#0ECFB4' }}>
            <Clock size={24} color="#0ECFB4" />
          </div>
          <div>
            <h3>Practice Time</h3>
            <p className="stat-value">{stats.time}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-main">
        <div className="glass-panel recent-activity">
          <h2>Recent Interviews</h2>
          <div className="activity-list">
            {history.slice(0, 3).map((s) => (
              <div key={s.id} className="activity-item glass-pill" style={{ cursor: 'pointer' }} onClick={() => navigate(`/certificate/${s.id}`)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                  <div className={`mini-badge ${s.badge?.toLowerCase()}`}>
                    {getBadgeIcon(s.badge)}
                  </div>
                  <div>
                    <h4>{s.role}</h4>
                    <p>{s.date} • Technical Round</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                   <div className="score-badge">Score: {Math.round(s.score)}%</div>
                   <ExternalLink size={14} color="var(--text-secondary)" />
                </div>
              </div>
            ))}
            {history.length === 0 && (
              <div className="activity-item glass-pill">
                <p style={{ color: 'var(--text-secondary)' }}>No interviews recorded yet. Get started!</p>
              </div>
            )}
          </div>
        </div>

        <div className="glass-panel recommended-action">
          <h2>Recommendations</h2>
          <div className="recommendation-content">
            <div style={{ color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: '1.6' }}>
              We noticed your <span className="text-gradient" style={{ fontWeight: 600 }}>System Design</span> responses were slightly below average in the last Google mock interview.
            </div>
            <button className="btn-secondary">Review Architecture Patterns</button>
          </div>
        </div>
      </div>

      <PerformanceGraphs />
    </div>
  );
};

export default Dashboard;
