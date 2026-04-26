import { useState, useEffect } from 'react';

const Events = () => {
  const [events, setEvents] = useState([
    { event_id: 1, source: 'Firewall', type: 'Port Scan', severity: 'Medium', timestamp: '2023-10-27T10:05:00Z', description: 'Multiple connection attempts on port 22' },
    { event_id: 2, source: 'Auth Server', type: 'Failed Login', severity: 'High', timestamp: '2023-10-27T10:10:00Z', description: '15 failed login attempts for admin user' }
  ]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await fetch((import.meta.env.VITE_API_URL || 'http://localhost:5000/api') + '/events', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          if(data.length > 0) setEvents(data);
        }
      } catch (e) {
        console.log('Using mock events data');
      }
    };
    fetchEvents();
  }, []);

  return (
    <div className="events-page">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
        <h1>Security Events</h1>
        <button className="btn">Export Logs</button>
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Source</th>
              <th>Type</th>
              <th>Severity</th>
              <th>Description</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {events.map((evt) => (
              <tr key={evt.event_id}>
                <td>{evt.event_id}</td>
                <td>{evt.source}</td>
                <td>{evt.type}</td>
                <td>
                  <span className={`badge ${evt.severity.toLowerCase()}`}>
                    {evt.severity}
                  </span>
                </td>
                <td>{evt.description}</td>
                <td>{new Date(evt.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Events;
