import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Search, Briefcase, User, Hash, ChevronRight, Sparkles } from 'lucide-react';
import './InterviewSetup.css';
import aiLogo from '../assets/ai_logo.png';

const ROLES = [
  'Software Engineer',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Scientist',
  'Machine Learning Engineer',
  'DevOps Engineer',
  'Cloud Architect',
  'Product Manager',
  'UI/UX Designer',
  'Mobile App Developer',
  'Cybersecurity Analyst',
  'AI Research Scientist',
  'QA / Test Engineer',
  'Systems Engineer',
  'Database Administrator',
  'Blockchain Developer',
  'Business Analyst',
  'Technical Program Manager',
  'Site Reliability Engineer',
];

const InterviewSetup = () => {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [jobId, setJobId] = useState('');
  const [roleSearch, setRoleSearch] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const filteredRoles = ROLES.filter((r) =>
    r.toLowerCase().includes(roleSearch.toLowerCase())
  );

  const handleSelectRole = (role) => {
    setSelectedRole(role);
    setRoleSearch(role);
    setIsDropdownOpen(false);
  };

  const handleStart = (e) => {
    e.preventDefault();
    
    const candidateFirstName = firstName.trim();
    const candidateLastName = lastName.trim();
    
    // Save candidate info to localStorage so the interview session can use it
    const candidateInfo = {
      firstName: candidateFirstName,
      lastName: candidateLastName,
      jobId: jobId.trim(),
      role: selectedRole || roleSearch.trim(),
    };
    localStorage.setItem('candidateInfo', JSON.stringify(candidateInfo));
    
    // Sync the entered name into the global user profile
    const existingProfile = JSON.parse(localStorage.getItem('userProfile') || '{}');
    const updatedProfile = {
      ...existingProfile,
      name: `${candidateFirstName} ${candidateLastName}`.trim() || existingProfile.name
    };
    localStorage.setItem('userProfile', JSON.stringify(updatedProfile));

    navigate('/interview');
  };

  return (
    <div className="isetup-container">
      {/* Animated teal glow beams */}
      <div className="isetup-glow isetup-glow-1" />
      <div className="isetup-glow isetup-glow-2" />
      <div className="isetup-glow isetup-glow-3" />

      {/* Grid overlay */}
      <div className="isetup-grid-overlay" />

      {/* Navbar */}
      <nav className="isetup-nav">
        <div className="isetup-logo">
          <img src={aiLogo} alt="NeuroHire AI" className="isetup-logo-img" />
          <span>NeuroHire.<span className="isetup-accent">AI</span></span>
        </div>
        <div className="isetup-nav-badge">
          <Sparkles size={14} />
          <span>Interview Setup</span>
        </div>
      </nav>

      {/* Main form area */}
      <main className="isetup-main">
        <div className="isetup-card">
          {/* Inner glow line */}
          <div className="isetup-card-glow" />

          <div className="isetup-card-header">
            <div className="isetup-icon-badge">
              <Briefcase size={22} />
            </div>
            <h1 className="isetup-title">
              Enter your candidate and interview information
            </h1>
            <p className="isetup-subtitle">
              Provide your details for a personalized AI mock interview experience tailored to your target role.
            </p>
          </div>

          <form className="isetup-form" onSubmit={handleStart}>
            {/* Name fields row */}
            <div className="isetup-row">
              <div className="isetup-field">
                <div className="isetup-input-wrapper">
                  <User size={18} className="isetup-field-icon" />
                  <input
                    type="text"
                    placeholder="First Name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    autoComplete="given-name"
                    required
                  />
                </div>
              </div>
              <div className="isetup-field">
                <div className="isetup-input-wrapper">
                  <User size={18} className="isetup-field-icon" />
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    autoComplete="family-name"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Job ID */}
            <div className="isetup-field">
              <div className="isetup-input-wrapper">
                <Hash size={18} className="isetup-field-icon" />
                <input
                  type="text"
                  placeholder="Job / Requisition ID"
                  value={jobId}
                  onChange={(e) => setJobId(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Divider */}
            <div className="isetup-divider">
              <span className="isetup-divider-line" />
              <span className="isetup-divider-text">Choose the role you're interviewing for</span>
              <span className="isetup-divider-line" />
            </div>

            {/* Role search with dropdown */}
            <div className="isetup-field isetup-role-field">
              <div className="isetup-input-wrapper">
                <Search size={18} className="isetup-field-icon" />
                <input
                  type="text"
                  placeholder="Search role (e.g. Software Engineer)"
                  value={roleSearch}
                  onChange={(e) => {
                    setRoleSearch(e.target.value);
                    setSelectedRole('');
                    setIsDropdownOpen(true);
                  }}
                  onFocus={() => setIsDropdownOpen(true)}
                  required
                />
              </div>

              {isDropdownOpen && filteredRoles.length > 0 && (
                <div className="isetup-dropdown">
                  {filteredRoles.map((role) => (
                    <button
                      type="button"
                      key={role}
                      className={`isetup-dropdown-item ${selectedRole === role ? 'selected' : ''}`}
                      onClick={() => handleSelectRole(role)}
                    >
                      <Briefcase size={14} />
                      {role}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Selected role badge */}
            {selectedRole && (
              <div className="isetup-selected-badge">
                <Zap size={14} />
                <span>Selected: <strong>{selectedRole}</strong></span>
              </div>
            )}

            {/* Submit */}
            <button type="submit" className="isetup-submit-btn">
              <span>Start Your Interview</span>
              <ChevronRight size={20} />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default InterviewSetup;
