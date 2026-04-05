import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Mic2, BarChart3, FileSearch } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="glass-panel sidebar-container">
      <div className="logo-container">
        <h1 className="logo-text">NeuroHire<span className="text-gradient">.AI</span></h1>
      </div>
      
      <nav className="nav-links">
        <NavLink to="/dashboard" className={({ isActive }) => (isActive ? "nav-item active glass-pill" : "nav-item")}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        
        <NavLink to="/interview-setup" className={({ isActive }) => (isActive ? "nav-item active glass-pill" : "nav-item")}>
          <Mic2 size={20} />
          <span>Interview Simulator</span>
        </NavLink>

        <NavLink to="/performance" className={({ isActive }) => (isActive ? "nav-item active glass-pill" : "nav-item")}>
          <BarChart3 size={20} />
          <span>Performance Analytics</span>
        </NavLink>

        <NavLink to="/cv-analyzer" className={({ isActive }) => (isActive ? "nav-item active glass-pill" : "nav-item")}>
          <FileSearch size={20} />
          <span>CV Analyzer</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <div className="glass-pill status-pill">
          <div className="status-dot animate-pulse-glow"></div>
          AI System Online
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
