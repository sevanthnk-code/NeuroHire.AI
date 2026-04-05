import React, { useState, useRef, useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { User, Bell, LogOut, ChevronDown, Calendar, MapPin, Activity } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import InterviewSession from './pages/InterviewSession';
import Performance from './pages/Performance';
import CVAnalyzer from './pages/CVAnalyzer';
import InterviewSetup from './pages/InterviewSetup';
import Login from './pages/Login';
import Landing from './pages/Landing';
import Welcome from './pages/Welcome';
import Certificate from './pages/Certificate';
import './App.css';

function MainLayout({ children }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userProfile');
    window.location.href = '/';
  };

  const getProfile = () => {
    try {
      const stored = localStorage.getItem('userProfile');
      return stored ? JSON.parse(stored) : { name: 'User', email: 'user@example.com' };
    } catch {
      return { name: 'User', email: 'user@example.com' };
    }
  };
  const profile = getProfile();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="app-container">
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Top Navbar items - Profile & Accounts */}
        <header style={{ padding: '24px 32px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '20px', position: 'relative' }}>

          <div className="glass-pill" style={{ padding: '8px', cursor: 'pointer' }}>
            <Bell size={20} color="var(--text-secondary)" />
          </div>

          {/* Profile Dropdown Trigger */}
          <div ref={profileRef}>
            <div 
              className="glass-pill" 
              style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '6px 16px 6px 6px', cursor: 'pointer' }}
              onClick={() => setIsProfileOpen(!isProfileOpen)}
            >
              <div style={{ background: 'linear-gradient(135deg, #02C5FF, #0ECFB4)', padding: '6px', borderRadius: '50%' }}>
                <User size={18} color="white" />
              </div>
              <span style={{ fontWeight: 600, fontSize: '14px', color: 'white' }}>{profile.name}</span>
              <ChevronDown size={16} color="var(--text-secondary)" />
            </div>

            {/* Profile Dropdown Menu */}
            {isProfileOpen && (
              <div style={{
                position: 'absolute',
                top: '75px',
                right: '32px',
                background: 'rgba(4, 10, 14, 0.96)',
                backdropFilter: 'blur(24px)',
                border: '1px solid rgba(14, 207, 180, 0.18)',
                borderRadius: '16px',
                width: '300px',
                zIndex: 100,
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
                overflow: 'hidden',
                animation: 'fade-in 0.2s ease-out'
              }}>
                <div style={{ padding: '20px', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                  <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 600, color: 'white' }}>{profile.name}</h3>
                  <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--text-secondary)' }}>{profile.email}</p>
                </div>
                
                <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Activity size={16} color="#0ECFB4" />
                    <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Gender: <strong style={{color:'white'}}>{profile.gender}</strong></span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Calendar size={16} color="#0ECFB4" />
                    <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>DOB: <strong style={{color:'white'}}>{profile.dob}</strong></span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <MapPin size={16} color="#0ECFB4" />
                    <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Loc: <strong style={{color:'white'}}>{profile.state}, {profile.country}</strong></span>
                  </div>
                </div>

                <div 
                  style={{ 
                    padding: '16px 20px', 
                    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                    background: 'linear-gradient(90deg, rgba(255, 59, 48, 0.05), rgba(255, 59, 48, 0.1))',
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    gap: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onClick={handleLogout}
                  onMouseEnter={(e) => e.currentTarget.style.filter = 'brightness(1.5)'}
                  onMouseLeave={(e) => e.currentTarget.style.filter = 'brightness(1)'}
                >
                  <LogOut size={16} color="#ff3b30" />
                  <span style={{ color: '#ff3b30', fontWeight: 600, fontSize: '14px', letterSpacing: '1px' }}>LOG OUT</span>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* Main Content Area */}
        <main className="main-content" style={{ paddingTop: 0 }}>
          {children}
        </main>
      </div>
    </div>
  );
}

function App() {
  const location = useLocation();
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  
  const isPublicRoute = location.pathname === '/' || location.pathname === '/login';
  const isWelcome = location.pathname === '/welcome';
  const isInterviewSetup = location.pathname === '/interview-setup';
  const isInterviewSession = location.pathname === '/interview';

  // Redirect to login if not authenticated and trying to access a secure route
  if (!isAuthenticated && !isPublicRoute && !isWelcome && !isInterviewSetup && !isInterviewSession) {
    return <Navigate to="/login" replace />;
  }

  // Redirect unauthenticated users away from secure shell-less routes
  if (!isAuthenticated && (isWelcome || isInterviewSetup || isInterviewSession)) {
    return <Navigate to="/login" replace />;
  }

  // Redirect away from landing/login to welcome page if already authenticated
  if (isAuthenticated && isPublicRoute) {
    return <Navigate to="/welcome" replace />;
  }

  // Handle Public Shell Routes (No Sidebar)
  if (isPublicRoute) {
    return (
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to={isAuthenticated ? '/welcome' : '/'} />} />
      </Routes>
    );
  }

  // Shell-less routes (Full screen / No Sidebar)
  if (isWelcome || isInterviewSetup || isInterviewSession) {
    return (
      <Routes>
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/interview-setup" element={<InterviewSetup />} />
        <Route path="/interview" element={<InterviewSession />} />
      </Routes>
    );
  }

  // Handle Authenticated Shell Routes (With Sidebar)
  return (
    <MainLayout>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/performance" element={<Performance />} />
        <Route path="/cv-analyzer" element={<CVAnalyzer />} />
        <Route path="/certificate/:sessionId" element={<Certificate />} />
        <Route path="*" element={<Navigate to="/dashboard" />} />
      </Routes>
    </MainLayout>
  );
}

export default App;
