import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';
import aiLogo from '../assets/ai_logo.png';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayText, setDisplayText] = useState('');
  
  const fullText = "Welcome to NeuroHire.AI";

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        setDisplayText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 80);
    return () => clearInterval(typingInterval);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    // In production, this stores to Firebase
    console.log('Credentials linked to Firebase for:', email);
    localStorage.setItem('isAuthenticated', 'true');
    
    // Create a rich mock profile payload based on entered credentials
    const derivedName = email.split('@')[0] || 'User';
    localStorage.setItem('userProfile', JSON.stringify({
      name: derivedName.charAt(0).toUpperCase() + derivedName.slice(1),
      email: email,
      gender: 'Male',
      dob: '2001-05-14',
      country: 'USA',
      state: 'California'
    }));
    
    navigate('/welcome');
  };

  return (
    <div className="login-container">
      <div className="login-glass-panel">
        <div className="login-header">
          <img src={aiLogo} alt="NeuroHire Theme Logo" className="animate-pulse-glow" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover' }} />
          <h1 className="typing-text text-gradient">{displayText}<span className="cursor">|</span></h1>
          <p>Sign in with your Gmail to access your intelligent career coach.</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="input-group">
            <Mail size={20} className="input-icon" />
            <input 
              type="email" 
              placeholder="Email Addy (Gmail)" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          <div className="input-group">
            <Lock size={20} className="input-icon" />
            <input 
              type="password" 
              placeholder="Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
              minLength="6"
            />
          </div>
          
          <button type="submit" className="btn-primary login-btn highlight-glow">
            <LogIn size={20} />
            Initialize Dashboard
          </button>
        </form>

        <div className="login-footer">
          <p>Don't have an account? <span className="text-gradient link">Sign up here</span></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
