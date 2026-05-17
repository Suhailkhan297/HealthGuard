import React from 'react'
import { Avatar } from './Shared'

export default function AppointmentsView({ appointments }) {
  return (
    <div className="fade-up">
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
        <span style={{ fontSize: 24 }}>📅</span>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: '#0f172a', fontFamily: "'Bricolage Grotesque', sans-serif" }}>Appointment Registry</h2>
      </div>

      {appointments.length === 0 ? (
        <div className="card" style={{ padding: 48, textAlign: 'center', color: '#64748b' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🗓️</div>
          <h3 style={{ margin: '0 0 8px', color: '#0f172a' }}>No Appointments Found</h3>
          <p style={{ margin: 0, fontSize: 14 }}>All your scheduled patient slots will appear here.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
          {appointments.map(apt => (
            <div key={apt.id} className="card" style={{ 
              padding: 24, 
              background: 'white', 
              borderRadius: 24, 
              display: 'flex', 
              flexDirection: 'column', 
              justifyContent: 'space-between',
              gap: 16
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <Avatar initials={apt.patientName?.charAt(0)} color="#0ea5e9" size={42} />
                  <div>
                    <h4 style={{ margin: '0 0 4px', fontSize: 15, fontWeight: 700, color: '#0f172a' }}>{apt.patientName}</h4>
                    <span style={{ fontSize: 12, color: '#64748b', background: '#f1f5f9', padding: '3px 8px', borderRadius: 8, fontWeight: 600 }}>
                      {apt.age} yrs · {apt.gender}
                    </span>
                  </div>
                </div>
                <span style={{
                  padding: '5px 12px', 
                  borderRadius: '12px', 
                  fontSize: '11px', 
                  fontWeight: '700',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                  background: apt.status === 'confirmed' ? '#dcfce7' : apt.status === 'cancelled' ? '#fee2e2' : '#fef3c7',
                  color: apt.status === 'confirmed' ? '#166534' : apt.status === 'cancelled' ? '#991b1b' : '#92400e'
                }}>
                  {apt.status}
                </span>
              </div>

              <div style={{ borderTop: '1px dashed #e2e8f0', paddingTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#475569' }}>
                  <span>📞</span>
                  <span><strong>Contact:</strong> {apt.contact}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#475569' }}>
                  <span>⏰</span>
                  <span><strong>Schedule:</strong> {apt.day} at {apt.slot}</span>
                </div>
                {apt.problem && (
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: '#475569', marginTop: 4 }}>
                    <span>📝</span>
                    <div>
                      <strong>Reason:</strong> <span style={{ color: '#64748b' }}>{apt.problem}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
