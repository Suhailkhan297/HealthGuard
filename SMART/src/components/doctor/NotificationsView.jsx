import React, { useState, useEffect } from 'react'

export default function NotificationsView({ doctor }) {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem('shs_notifications') || '[]');
    const filtered = all.filter(n => n.to === doctor.email).reverse();
    setNotifications(filtered);
  }, [doctor]);

  return (
    <div className="fade-up">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
        <span style={{ fontSize: 24 }}>🔔</span>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: '#0f172a', fontFamily: "'Bricolage Grotesque', sans-serif" }}>Notification Center</h2>
      </div>

      <div className="card" style={{ padding: '24px 32px', background: 'white', borderRadius: 24 }}>
        {notifications.length === 0 ? (
          <div style={{ padding: '40px 20px', textAlign: 'center', color: '#64748b' }}>
            <div style={{ fontSize: 44, marginBottom: 16 }}>📭</div>
            <h3 style={{ margin: '0 0 6px', color: '#0f172a' }}>Inbox is Empty</h3>
            <p style={{ margin: 0, fontSize: 13.5 }}>We'll notify you here when patient actions or messages occur.</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {notifications.map(n => {
              const isAppt = n.type === 'appointment';
              return (
                <div key={n.id} style={{ 
                  padding: '16px 20px', 
                  borderRadius: 16, 
                  background: isAppt ? '#f0f9ff' : '#f0fdf4',
                  borderLeft: `5px solid ${isAppt ? '#0ea5e9' : '#10b981'}`,
                  display: 'flex', 
                  gap: 16,
                  alignItems: 'center',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.02)'
                }}
                className="notification-item"
                >
                  <div style={{ 
                    width: 40, 
                    height: 40, 
                    borderRadius: 12,
                    background: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 20,
                    boxShadow: '0 4px 8px rgba(0,0,0,0.04)'
                  }}>
                    {isAppt ? '📅' : '💬'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14.5, color: '#1e293b', fontWeight: 600 }}>{n.msg}</div>
                    <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                      <span>🕒</span> {new Date(n.time).toLocaleString()}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
