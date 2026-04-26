import { Link, useLocation } from 'react-router-dom';
import { Shield, Activity, AlertTriangle, Crosshair, List, Settings } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();
  const navItems = [
    { name: 'Dashboard', path: '/', icon: <Activity size={20} /> },
    { name: 'Events', path: '/events', icon: <List size={20} /> },
    { name: 'Alerts', path: '/alerts', icon: <AlertTriangle size={20} /> },
    { name: 'Threat Intel', path: '/threats', icon: <Crosshair size={20} /> },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <Shield className="logo-icon" size={28} />
        <h2>CyberRes</h2>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <Link 
            key={item.path} 
            to={item.path} 
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            {item.icon}
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
