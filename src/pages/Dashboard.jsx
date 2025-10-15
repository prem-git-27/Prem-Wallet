import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from '../hooks/useNavigate';
import { TrendingUp, TrendingDown, Wallet, Plus } from 'lucide-react';

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    balance: 0,
    income: 0,
    expenses: 0
  });
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      fetchTransactions();
    }
  }, [user]);

  const fetchTransactions = async () => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .order('date', { ascending: false })
        .limit(5);

      if (error) throw error;

      setTransactions(data || []);
      calculateStats(data || []);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = async (recentTransactions) => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('amount, type');

      if (error) throw error;

      const income = data
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);

      const expenses = data
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);

      setStats({
        balance: income - expenses,
        income,
        expenses
      });
    } catch (error) {
      console.error('Error calculating stats:', error);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <div className="header-actions">
          <button
            className="btn btn-primary"
            onClick={() => navigate('/add-transaction')}
          >
            <Plus size={20} />
            Add Transaction
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card balance">
          <div className="stat-icon">
            <Wallet size={24} />
          </div>
          <div className="stat-info">
            <p className="stat-label">Total Balance</p>
            <p className="stat-value">{formatCurrency(stats.balance)}</p>
          </div>
        </div>

        <div className="stat-card income">
          <div className="stat-icon">
            <TrendingUp size={24} />
          </div>
          <div className="stat-info">
            <p className="stat-label">Total Income</p>
            <p className="stat-value">{formatCurrency(stats.income)}</p>
          </div>
        </div>

        <div className="stat-card expense">
          <div className="stat-icon">
            <TrendingDown size={24} />
          </div>
          <div className="stat-info">
            <p className="stat-label">Total Expenses</p>
            <p className="stat-value">{formatCurrency(stats.expenses)}</p>
          </div>
        </div>
      </div>

      <div className="recent-transactions">
        <div className="section-header">
          <h2>Recent Transactions</h2>
          <button
            className="btn btn-secondary"
            onClick={() => navigate('/transactions')}
          >
            View All
          </button>
        </div>

        {transactions.length === 0 ? (
          <div className="empty-state">
            <p>No transactions yet. Start by adding your first transaction!</p>
          </div>
        ) : (
          <div className="transactions-table">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Date</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr key={transaction.id}>
                    <td>{transaction.title}</td>
                    <td>
                      <span className="category-badge">{transaction.category}</span>
                    </td>
                    <td>{formatDate(transaction.date)}</td>
                    <td>
                      <span className={`amount ${transaction.type}`}>
                        {transaction.type === 'income' ? '+' : '-'}
                        {formatCurrency(transaction.amount)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
