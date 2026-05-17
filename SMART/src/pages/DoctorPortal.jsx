import React, { useState, useEffect } from 'react'
import { useAuth } from '../AuthContext'
import { useNavigate } from 'react-router-dom'
import { Avatar } from '../components/doctor/Shared'
import DashboardView from '../components/doctor/DashboardView'
import AppointmentsView from '../components/doctor/AppointmentsView'
import RecommendationsView from '../components/doctor/RecommendationsView'
import MessagesView from '../components/doctor/MessagesView'
import NotificationsView from '../components/doctor/NotificationsView'
import ProfileView from '../components/doctor/ProfileView'

export default function DoctorPortal() {
  const { doctor, logout, addToast, updateDoctor, saveRecommendation } = useAuth()
  const navigate = useNavigate()
  const [view, setView] = useState("dashboard")
  const [appointments, setAppointments] = useState([])

  useEffect(() => {
    if (!doctor) {
      navigate('/doctor-login')
      return
    }
    const saved = JSON.parse(localStorage.getItem('appointments') || '[]')
    const docAppts = saved.filter(a => a.doctor.name === doctor.name)
    setAppointments(docAppts)
  }, [doctor, navigate])

  const handleStatus = (id, status) => {
    const allAppts = JSON.parse(localStorage.getItem('appointments') || '[]')
    const updated = allAppts.map(a => a.id === id ? { ...a, status } : a)
    localStorage.setItem('appointments', JSON.stringify(updated))
    const currentApt = updated.find(a => a.id === id)
    setAppointments(updated.filter(a => a.doctor.name === doctor.name))
    addToast(`Appointment ${status} successfully!`, 'ok')

    const notifs = JSON.parse(localStorage.getItem('shs_notifications') || '[]');
    notifs.push({
      id: Date.now(),
      to: currentApt.email,
      msg: `Your appointment with Dr. ${doctor.name} has been ${status}.`,
      time: new Date().toISOString(),
      type: 'appointment'
    });
    localStorage.setItem('shs_notifications', JSON.stringify(notifs));
  }

  if (!doctor) return null

  const renderContent = () => {
    switch(view) {
      case "dashboard":       return <DashboardView doctor={doctor} appointments={appointments} handleStatus={handleStatus} />;
      case "appointments":    return <AppointmentsView appointments={appointments} />;
      case "recommendations": return <RecommendationsView doctor={doctor} addToast={addToast} saveRecommendation={saveRecommendation} />;
      case "messages":        return <MessagesView doctor={doctor} addToast={addToast} />;
      case "notifications":   return <NotificationsView doctor={doctor} />;
      case "profile":         return <ProfileView doctor={doctor} updateDoctor={updateDoctor} addToast={addToast} />;
      default:                return <div>Coming Soon</div>
    }
  }

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)' }}>
      {/* Sidebar */}
      <aside style={{ 
        width: 280, 
        height: '100vh',
        background: 'linear-gradient(180deg, #0c1f4a 0%, #133169 100%)', 
        padding: '30px 24px', 
        display: 'flex', 
        flexDirection: 'column',
        boxShadow: '4px 0 24px rgba(12, 31, 74, 0.15)',
        flexShrink: 0
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 40 }}>
          <div style={{ 
            width: 38, 
            height: 38, 
            background: 'linear-gradient(135deg, #0ea5e9, #10b981)', 
            borderRadius: 12, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            color: 'white', 
            fontWeight: 'bold',
            fontSize: 20,
            boxShadow: '0 4px 12px rgba(14, 165, 233, 0.3)',
            animation: 'pulseGlow 2s infinite ease-in-out'
          }}>+</div>
          <span style={{ fontWeight: 800, fontSize: 16, color: '#bae6fd', fontFamily: "'Bricolage Grotesque', sans-serif", letterSpacing: '0.02em' }}>Doctor Portal</span>
        </div>

        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { id: 'dashboard', label: '📊 Dashboard' },
            { id: 'appointments', label: '📅 Appointments' },
            { id: 'recommendations', label: '💡 Smart Recommendations' },
            { id: 'messages', label: '💬 Messages' },
            { id: 'notifications', label: '🔔 Notifications' },
            { id: 'profile', label: '⚙️ Profile Settings' },
          ].map(item => (
            <button 
              key={item.id} 
              onClick={() => setView(item.id)} 
              className={`nav-btn ${view === item.id ? 'active' : ''}`}
              style={{ 
                padding: '14px 18px', 
                border: 'none', 
                background: view === item.id ? 'linear-gradient(135deg, #0ea5e9 0%, #0d9488 100%)' : 'transparent', 
                color: view === item.id ? '#ffffff' : '#93c5fd', 
                borderRadius: 14, 
                textAlign: 'left', 
                cursor: 'pointer', 
                fontWeight: 700,
                fontSize: '13.5px',
                transition: 'all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
                boxShadow: view === item.id ? '0 6px 18px rgba(14, 165, 233, 0.35)' : 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: 24, borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
           <div style={{ marginBottom: 18, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ position: 'relative' }}>
                <Avatar initials={doctor.name?.charAt(0)} color="#38bdf8" size={40} />
                <div style={{ position: 'absolute', bottom: -2, right: -2, width: 12, height: 12, background: '#10b981', borderRadius: '50%', border: '2px solid #0c1f4a' }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: '#ffffff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{doctor.name}</div>
                <div style={{ fontSize: 11, color: '#93c5fd', fontWeight: 600 }}>{doctor.spec}</div>
              </div>
           </div>
           <button 
             onClick={() => { logout(); navigate('/'); }} 
             className="logout-btn"
             style={{ 
               width: '100%', 
               padding: '12px', 
               background: '#fee2e2', 
               color: '#ef4444', 
               border: 'none', 
               borderRadius: 12, 
               cursor: 'pointer', 
               fontWeight: 700, 
               fontSize: '13px',
               transition: 'all 0.2s ease',
               boxShadow: '0 4px 12px rgba(239, 68, 68, 0.08)'
             }}
           >
             🚪 Logout
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, height: '100vh', padding: '40px 48px', overflowY: 'auto' }}>
        {renderContent()}
      </main>

      <style>{`
        .fade-up { 
          animation: fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; 
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseGlow {
          0%, 100% { transform: scale(1); box-shadow: 0 4px 12px rgba(14, 165, 233, 0.3); }
          50% { transform: scale(1.05); box-shadow: 0 4px 20px rgba(20, 184, 166, 0.5); }
        }
        .nav-btn {
          transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .nav-btn:hover:not(.active) {
          background: rgba(255, 255, 255, 0.08) !important;
          color: #bae6fd !important;
          transform: translateX(6px);
        }
        .nav-btn:active {
          transform: scale(0.97);
        }
        .logout-btn:hover {
          background: #ef4444 !important;
          color: white !important;
          box-shadow: 0 6px 16px rgba(239, 68, 68, 0.25) !important;
          transform: translateY(-2px);
        }
        .logout-btn:active {
          transform: translateY(0) scale(0.98);
        }
        
        /* Premium Card styling across all doctor portal pages */
        .card { 
          background: white; 
          border-radius: 24px !important; 
          box-shadow: 0 10px 25px rgba(14, 165, 233, 0.03), 0 2px 8px rgba(0, 0, 0, 0.02) !important; 
          border: 1px solid rgba(14, 165, 233, 0.05) !important;
          transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1) !important;
          overflow: hidden;
        }
        .card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(14, 165, 233, 0.08), 0 4px 12px rgba(14, 165, 233, 0.03) !important;
          border-color: rgba(14, 165, 233, 0.15) !important;
        }
      `}</style>
    </div>
  )
}
