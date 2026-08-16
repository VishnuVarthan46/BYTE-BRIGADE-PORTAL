import React from 'react';
import { Bell, X, Check, Trash2, Mail, MessageSquare, AlertCircle } from 'lucide-react';

export default function NotificationDrawer({ notifications, onClose, onMarkAsRead, onClearAll }) {
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.6)',
      backdropFilter: 'blur(4px)',
      zIndex: 2200,
      display: 'flex',
      justifyContent: 'flex-end'
    }}>
      
      <div className="animate-fade-in" style={{
        width: '100%',
        maxWidth: '420px',
        height: '100vh',
        background: '#161b22',
        borderLeft: '1px solid rgba(255, 255, 255, 0.1)',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '-10px 0 30px rgba(0,0,0,0.7)'
      }}>
        
        {/* Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ position: 'relative' }}>
              <Bell style={{ width: '22px', height: '22px', color: '#6366f1' }} />
              {unreadCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  background: '#ef4444',
                  color: '#fff',
                  fontSize: '0.65rem',
                  fontWeight: 'bold',
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {unreadCount}
                </span>
              )}
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 700, margin: 0 }}>Notification Center</h3>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>
                {unreadCount} unread alerts
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {notifications.length > 0 && (
              <button 
                onClick={onClearAll}
                title="Clear All Notifications"
                style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', padding: '4px' }}
              >
                <Trash2 style={{ width: '18px', height: '18px' }} />
              </button>
            )}
            <button 
              onClick={onClose}
              style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: '4px' }}
            >
              <X style={{ width: '22px', height: '22px' }} />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {notifications.length > 0 ? (
            notifications.map((n) => (
              <div 
                key={n.id}
                style={{
                  background: n.read ? 'rgba(255,255,255,0.03)' : 'rgba(99, 102, 241, 0.08)',
                  border: n.read ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(99, 102, 241, 0.3)',
                  borderRadius: '14px',
                  padding: '1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  position: 'relative'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span className="badge" style={{
                    fontSize: '0.68rem',
                    background: n.type?.includes('Teacher') ? 'rgba(129, 140, 248, 0.2)' : 'rgba(99, 102, 241, 0.2)',
                    color: n.type?.includes('Teacher') ? '#818cf8' : '#6366f1',
                    border: 'none'
                  }}>
                    {n.sender || n.type || 'System'}
                  </span>
                  <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)' }}>{n.date}</span>
                </div>

                <h4 style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>{n.title}</h4>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem', margin: 0, lineHeight: 1.4 }}>
                  {n.message}
                </p>

                {!n.read && (
                  <button
                    onClick={() => onMarkAsRead(n.id)}
                    style={{
                      alignSelf: 'flex-end',
                      background: 'none',
                      border: 'none',
                      color: '#6366f1',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      marginTop: '4px'
                    }}
                  >
                    <Check style={{ width: '14px', height: '14px' }} /> Mark as read
                  </button>
                )}
              </div>
            ))
          ) : (
            <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)', marginTop: '4rem' }}>
              <Bell style={{ width: '40px', height: '40px', margin: '0 auto 1rem', opacity: 0.3 }} />
              <p>No new notifications</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
