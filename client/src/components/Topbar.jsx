import { Bell, User } from 'lucide-react';
import './Topbar.css';

const Topbar = ({ onLogout }) => {
  return (
    <div className="topbar">
      <div className="topbar-title">Incident Response System</div>
      <div className="topbar-actions">
        <button className="icon-btn">
          <Bell size={20} />
        </button>
        <div className="user-menu">
          <User size={20} />
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
