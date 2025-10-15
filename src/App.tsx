import { AuthProvider, useAuth } from './contexts/AuthContext';
import { useLocation } from './hooks/useNavigate';
import Layout from './components/Layout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import AddTransaction from './pages/AddTransaction';
import Transactions from './pages/Transactions';
import Profile from './pages/Profile';

function AppContent() {
  const { user, loading } = useAuth();
  const { pathname } = useLocation();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    if (pathname === '/signup') {
      return <Signup />;
    }
    return <Login />;
  }

  return (
    <Layout>
      {pathname === '/dashboard' && <Dashboard />}
      {pathname === '/add-transaction' && <AddTransaction />}
      {pathname === '/transactions' && <Transactions />}
      {pathname === '/profile' && <Profile />}
      {pathname === '/' && <Dashboard />}
    </Layout>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;