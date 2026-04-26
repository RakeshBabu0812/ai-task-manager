import { Link, useNavigate } from 'react-router-dom';
import { LogOut, ListTodo } from 'lucide-react';
import { authService } from '../services/api';

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    navigate('/login');
  };

  return (
    <nav className="navbar glass-panel">
      <Link to="/" className="brand" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'var(--text-primary)' }}>
        <ListTodo size={28} color="var(--accent-primary)" />
        <h2 style={{ margin: 0, fontSize: '1.5rem' }}>SmartTask</h2>
      </Link>
      
      <div className="nav-links">
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Welcome, {user.name}</span>
            <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>
              <LogOut size={18} />
              Logout
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/login" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', textDecoration: 'none' }}>Login</Link>
            <Link to="/register" className="btn" style={{ padding: '0.5rem 1rem', textDecoration: 'none' }}>Register</Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
