import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import { authService } from './services/api';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  if (loading) {
    return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}><div className="loader" style={{ width: '4rem', height: '4rem', borderColor: 'rgba(255,255,255,0.1)', borderLeftColor: 'var(--accent-primary)' }} /></div>;
  }

  return (
    <Router>
      <div className="app">
        <div className="container" style={{ paddingTop: 0 }}>
          <Navbar user={user} setUser={setUser} />
          <Routes>
            <Route 
              path="/" 
              element={user ? <Dashboard user={user} /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/login" 
              element={<Login user={user} setUser={setUser} />} 
            />
            <Route 
              path="/register" 
              element={<Register user={user} setUser={setUser} />} 
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
