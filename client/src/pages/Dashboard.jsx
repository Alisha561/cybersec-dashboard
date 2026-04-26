import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [stats, setStats] = useState({
    kpis: { totalEvents: 12500, activeAlerts: 43, highRiskAlerts: 12 },
    riskDistribution: [
      { name: 'Critical', value: 5 },
      { name: 'High', value: 7 },
      { name: 'Medium', value: 15 },
      { name: 'Low', value: 16 }
    ],
    recentAlerts: [
      { alert_id: 1, alert_type: 'Multiple Failed Logins', risk_level: 'High', timestamp: '2023-10-27T10:00:00Z' }
    ]
  });
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Attempt to fetch from real API
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch((import.meta.env.VITE_API_URL || 'http://localhost:5000') + '/dashboard/stats', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (e) {
        console.log('Using mock data for dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div className="dashboard">
      <h1 style={{marginBottom: '2rem'}}>System Overview</h1>
      
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem'}}>
        <div className="card">
          <h3 style={{color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem'}}>Total Events</h3>
          <div style={{fontSize: '2rem', fontWeight: '700'}}>{stats.kpis.totalEvents}</div>
        </div>
        <div className="card">
          <h3 style={{color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem'}}>Active Alerts</h3>
          <div style={{fontSize: '2rem', fontWeight: '700', color: 'var(--warning)'}}>{stats.kpis.activeAlerts}</div>
        </div>
        <div className="card">
          <h3 style={{color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem'}}>High Risk Alerts</h3>
          <div style={{fontSize: '2rem', fontWeight: '700', color: 'var(--danger)'}}>{stats.kpis.highRiskAlerts}</div>
        </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem'}}>
        <div className="card">
          <h3 style={{marginBottom: '1rem'}}>Risk Distribution</h3>
          <div style={{height: '300px'}}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.riskDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="name" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip 
                  contentStyle={{backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)'}} 
                />
                <Bar dataKey="value" fill="var(--accent-primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="card">
          <h3 style={{marginBottom: '1rem'}}>Recent Alerts</h3>
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Risk</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentAlerts.map((alert, i) => (
                <tr key={i}>
                  <td>{alert.alert_type}</td>
                  <td>
                    <span className={`badge ${alert.risk_level.toLowerCase()}`}>
                      {alert.risk_level}
                    </span>
                  </td>
                  <td>{new Date(alert.timestamp).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
