import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from '../hooks/useNavigate';
import { ArrowLeft, Mail, Calendar, LogOut } from 'lucide-react';

export default function Profile() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const { error } = await signOut();
    if (!error) {
      navigate('/login');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <button className="btn-back" onClick={() => navigate('/dashboard')}>
          <ArrowLeft size={20} />
          Back
        </button>
        <h1>Profile</h1>
      </div>

      <div className="profile-container">
        <div className="profile-card">
          <div className="profile-avatar">
            {user?.email?.charAt(0).toUpperCase()}
          </div>

          <div className="profile-info">
            <div className="info-item">
              <Mail size={20} />
              <div>
                <p className="info-label">Email</p>
                <p className="info-value">{user?.email}</p>
              </div>
            </div>

            <div className="info-item">
              <Calendar size={20} />
              <div>
                <p className="info-label">Member Since</p>
                <p className="info-value">{formatDate(user?.created_at)}</p>
              </div>
            </div>
          </div>

          <button className="btn btn-danger btn-full" onClick={handleLogout}>
            <LogOut size={20} />
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
}
