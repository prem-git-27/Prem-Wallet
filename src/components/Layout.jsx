import { useAuth } from '../contexts/AuthContext';
import { useNavigate, useLocation } from '../hooks/useNavigate';
import { Home, List, Plus, User } from 'lucide-react';

export default function Layout({ children }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  if (!user) {
    return <>{children}</>;
  }

  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Dashboard' },
    { path: '/transactions', icon: List, label: 'Transactions' },
    { path: '/add-transaction', icon: Plus, label: 'Add' },
    { path: '/profile', icon: User, label: 'Profile' }
  ];

  return (
    <div className="app-layout">
      <nav className="bottom-nav">
        {navItems.map(({ path, icon: Icon, label }) => (
          <button
            key={path}
            className={`nav-item ${pathname === path ? 'active' : ''}`}
            onClick={() => navigate(path)}
          >
            <Icon size={24} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}
