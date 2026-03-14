import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  MdDashboard,
  MdMonitorHeart,
  MdDevices,
  MdEvent,
  MdAnalytics,
  MdCloud,
  MdPerson,
  MdClose,
  MdLogout
} from 'react-icons/md';
import { GiPlantSeed } from 'react-icons/gi';

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      onClose();
      navigate('/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const getInitial = () => {
    if (currentUser?.displayName) return currentUser.displayName.charAt(0).toUpperCase();
    if (currentUser?.email) return currentUser.email.charAt(0).toUpperCase();
    return 'U';
  };

  const mainLinks = [
    { to: '/dashboard', icon: <MdDashboard />, label: 'Dashboard' },
    { to: '/monitor', icon: <MdMonitorHeart />, label: 'Monitor' },
    { to: '/devices', icon: <MdDevices />, label: 'Devices' },
    { to: '/events', icon: <MdEvent />, label: 'Events' },
    { to: '/analytics', icon: <MdAnalytics />, label: 'Analytics' },
    { to: '/weather', icon: <MdCloud />, label: 'Weather' },
  ];

  const otherLinks = [
    { to: '/profile', icon: <MdPerson />, label: 'Profile' },
  ];

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <button className="sidebar-close-btn" onClick={onClose}>
          <MdClose />
        </button>
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">
            <GiPlantSeed />
          </div>
          <div>
            <h1>FertiGate</h1>
            <p>Smart Farming</p>
          </div>
        </div>
        <nav className="sidebar-nav">
          <div className="sidebar-section-title">Main Menu</div>
          {mainLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onClose}
            >
              {link.icon}
              <span>{link.label}</span>
            </NavLink>
          ))}
          <div className="sidebar-section-title">Account</div>
          {otherLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onClose}
            >
              {link.icon}
              <span>{link.label}</span>
            </NavLink>
          ))}
          
          {/* Mobile only user profile and logout */}
          <div className="mobile-only-sidebar-user">
            <div className="sidebar-user-info">
              <div className="sidebar-user-avatar">{getInitial()}</div>
              <div>
                <p className="sidebar-user-name">{currentUser?.displayName || 'Farmer'}</p>
                <p className="sidebar-user-email">{currentUser?.email}</p>
              </div>
            </div>
            <button className="sidebar-logout-btn" onClick={handleLogout}>
              <MdLogout /> Logout
            </button>
          </div>
        </nav>
      </aside>
    </>
  );
}
