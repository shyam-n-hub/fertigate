import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { MdMenu, MdLogout, MdDarkMode, MdLightMode } from 'react-icons/md';

export default function Navbar({ onToggleSidebar, darkMode, onToggleDark }) {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const getPageTitle = () => {
    const path = location.pathname.slice(1);
    if (!path) return 'Dashboard';
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  const handleLogout = async () => {
    try {
      await logout();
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

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <button className="hamburger-btn" onClick={onToggleSidebar}>
          <MdMenu />
        </button>
        <h2>{getPageTitle()}</h2>
      </div>
      <div className="navbar-right">
        <button className="dark-mode-toggle" onClick={onToggleDark}>
          {darkMode ? <MdLightMode /> : <MdDarkMode />}
          {darkMode ? 'Light' : 'Dark'}
        </button>
        <div className="navbar-user desktop-only">
          <div className="navbar-user-avatar">{getInitial()}</div>
          <span>{currentUser?.displayName || 'Farmer'}</span>
        </div>
        <button className="logout-btn desktop-only" onClick={handleLogout}>
          <MdLogout /> Logout
        </button>
      </div>
    </nav>
  );
}
