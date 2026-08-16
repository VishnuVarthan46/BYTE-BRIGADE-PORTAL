import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  GraduationCap, 
  UserCheck, 
  Search, 
  Bell, 
  Sparkles, 
  Settings, 
  LogOut, 
  User, 
  Edit3, 
  BookOpen, 
  FileText, 
  Briefcase,
  ShieldAlert,
  ChevronRight
} from 'lucide-react';

export default function UnstopSidebar({ 
  activeTab, 
  setActiveTab, 
  currentRole, 
  setCurrentRole, 
  currentUser, 
  unreadNotificationCount, 
  onOpenAiAssistant,
  onOpenProfileModal,
  onLogout
}) {
  const [showAvatarMenu, setShowAvatarMenu] = useState(false);

  // Role-specific navigation items matching prompt requirement
  const getNavItems = () => {
    if (currentRole === 'student') {
      return [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'profile', label: 'My Profile', icon: User },
        { id: 'courses', label: 'My Courses', icon: BookOpen },
        { id: 'assignments', label: 'Assignments', icon: FileText },
        { id: 'attendance', label: 'Attendance', icon: UserCheck },
        { id: 'reports', label: 'Reports', icon: GraduationCap },
        { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotificationCount }
      ];
    } else if (currentRole === 'teacher') {
      return [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'profile', label: 'My Profile', icon: User },
        { id: 'courses', label: 'My Courses', icon: BookOpen },
        { id: 'classes', label: 'Classes', icon: UserCheck },
        { id: 'students', label: 'Students', icon: GraduationCap },
        { id: 'assignments', label: 'Assignments', icon: FileText },
        { id: 'reports', label: 'Reports', icon: GraduationCap },
        { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotificationCount }
      ];
    } else {
      // Admin Role
      return [
        { id: 'dashboard', label: 'Master Dashboard', icon: LayoutDashboard },
        { id: 'students', label: 'Manage Students', icon: GraduationCap },
        { id: 'teachers', label: 'Manage Teachers', icon: UserCheck },
        { id: 'courses', label: 'Manage Courses', icon: BookOpen },
        { id: 'reports', label: 'System Reports', icon: FileText },
        { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadNotificationCount }
      ];
    }
  };

  const navItems = getNavItems();

  return (
    <aside style={{
      position: 'fixed',
      left: 0,
      top: 0,
      bottom: 0,
      width: '76px',
      background: '#0d1117',
      borderRight: '1px solid rgba(255, 255, 255, 0.08)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '1.25rem 0',
      zIndex: 1100,
      boxShadow: '4px 0 25px rgba(0,0,0,0.5)',
      userSelect: 'none'
    }}>
      
      {/* Brand Emblem / Logo */}
      <div 
        onClick={() => setActiveTab('dashboard')}
        style={{
          width: '46px',
          height: '46px',
          borderRadius: '14px',
          background: 'linear-gradient(135deg, #3b82f6, #6366f1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontWeight: 900,
          fontSize: '1.2rem',
          cursor: 'pointer',
          boxShadow: '0 0 20px rgba(59,130,246,0.3)',
          marginBottom: '1.75rem',
          transition: 'transform 0.2s ease'
        }}
        title="Byte Brigade Education Portal"
      >
        bb
      </div>

      {/* Main Navigation Stack */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.65rem',
        width: '100%',
        padding: '0 0.6rem',
        flex: 1
      }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              title={item.label}
              style={{
                position: 'relative',
                width: '100%',
                height: '50px',
                borderRadius: '14px',
                border: 'none',
                background: isActive ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                color: isActive ? '#6366f1' : 'rgba(255, 255, 255, 0.6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                outline: 'none'
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.background = 'transparent';
              }}
            >
              <Icon style={{ width: '22px', height: '22px' }} />

              {/* Active Indicator Bar */}
              {isActive && (
                <div style={{
                  position: 'absolute',
                  left: '-6px',
                  top: '12px',
                  bottom: '12px',
                  width: '4px',
                  borderRadius: '0 4px 4px 0',
                  background: '#6366f1',
                  boxShadow: '0 0 10px #6366f1'
                }} />
              )}

              {/* Badge Counter */}
              {item.badge > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '6px',
                  right: '6px',
                  background: '#ef4444',
                  color: '#fff',
                  fontSize: '0.65rem',
                  fontWeight: 'bold',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 8px rgba(239,68,68,0.6)'
                }}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {/* Floating AI Assistant Icon */}
        <button
          onClick={onOpenAiAssistant}
          title="Launch AI Academic Assistant"
          style={{
            position: 'relative',
            width: '100%',
            height: '50px',
            borderRadius: '14px',
            border: '1px solid rgba(168, 85, 247, 0.4)',
            background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.25), rgba(99, 102, 241, 0.25))',
            color: '#c084fc',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            marginTop: '0.5rem',
            transition: 'all 0.2s ease'
          }}
        >
          <Sparkles style={{ width: '22px', height: '22px' }} />
        </button>
      </div>

      {/* Bottom Controls: Settings & Profile Avatar */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.75rem',
        width: '100%',
        position: 'relative'
      }}>
        
        {/* Settings Icon */}
        <button
          onClick={() => setActiveTab('settings')}
          title="Settings"
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            border: 'none',
            background: 'transparent',
            color: 'rgba(255, 255, 255, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <Settings style={{ width: '20px', height: '20px' }} />
        </button>

        {/* User Avatar Circle */}
        <div style={{ position: 'relative' }}>
          <div
            onClick={() => setShowAvatarMenu(!showAvatarMenu)}
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              border: '2px solid #6366f1',
              padding: '2px',
              cursor: 'pointer',
              boxShadow: '0 0 15px rgba(99,102,241,0.2)',
              position: 'relative'
            }}
            title={`${currentUser?.name || 'User Profile'} (${currentRole.toUpperCase()})`}
          >
            <img 
              src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"} 
              alt="Avatar"
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                objectFit: 'cover'
              }} 
            />
            {/* Status Dot */}
            <div style={{
              position: 'absolute',
              bottom: '1px',
              right: '1px',
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: '#22c55e',
              border: '2px solid #0d1117'
            }} />
          </div>

          {/* Quick Profile Popover Menu */}
          {showAvatarMenu && (
            <div className="glass-card animate-fade-in" style={{
              position: 'absolute',
              bottom: '10px',
              left: '60px',
              width: '230px',
              background: '#161b22',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '16px',
              padding: '0.85rem',
              boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
              zIndex: 1200
            }}>
              <div style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.65rem', marginBottom: '0.65rem' }}>
                <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.92rem' }}>{currentUser?.name || 'User Name'}</div>
                <div style={{ fontSize: '0.75rem', color: '#6366f1', textTransform: 'uppercase', fontWeight: 600 }}>
                  Role: {currentRole}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.85rem' }}>
                <button 
                  className="dropdown-item" 
                  onClick={() => { onOpenProfileModal(); setShowAvatarMenu(false); }}
                  style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '0.5rem', borderRadius: '8px', background: 'none', color: '#fff', textAlign: 'left' }}
                >
                  <User style={{ width: '16px', height: '16px', color: '#818cf8' }} /> View Profile
                </button>

                <button 
                  className="dropdown-item" 
                  onClick={() => { onOpenProfileModal(); setShowAvatarMenu(false); }}
                  style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '0.5rem', borderRadius: '8px', background: 'none', color: '#fff', textAlign: 'left' }}
                >
                  <Edit3 style={{ width: '16px', height: '16px', color: '#34d399' }} /> Edit Profile
                </button>

                {currentUser?.role === 'admin' && (
                  <>
                    <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', margin: '4px 0' }} />
                    <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', padding: '0.2rem 0.5rem' }}>Switch Portal Role</div>
                    <button 
                      onClick={() => { setCurrentRole('student'); setActiveTab('dashboard'); setShowAvatarMenu(false); }}
                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: '0.4rem 0.5rem', borderRadius: '6px', background: currentRole === 'student' ? 'rgba(99,102,241,0.15)' : 'none', color: currentRole === 'student' ? '#6366f1' : '#ccc', fontSize: '0.8rem' }}
                    >
                      <span>Student Portal</span>
                      {currentRole === 'student' && <ChevronRight style={{ width: '14px', height: '14px' }} />}
                    </button>

                    <button 
                      onClick={() => { setCurrentRole('teacher'); setActiveTab('dashboard'); setShowAvatarMenu(false); }}
                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: '0.4rem 0.5rem', borderRadius: '6px', background: currentRole === 'teacher' ? 'rgba(99,102,241,0.15)' : 'none', color: currentRole === 'teacher' ? '#6366f1' : '#ccc', fontSize: '0.8rem' }}
                    >
                      <span>Teacher Portal</span>
                      {currentRole === 'teacher' && <ChevronRight style={{ width: '14px', height: '14px' }} />}
                    </button>

                    <button 
                      onClick={() => { setCurrentRole('admin'); setActiveTab('dashboard'); setShowAvatarMenu(false); }}
                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', padding: '0.4rem 0.5rem', borderRadius: '6px', background: currentRole === 'admin' ? 'rgba(99,102,241,0.15)' : 'none', color: currentRole === 'admin' ? '#6366f1' : '#ccc', fontSize: '0.8rem' }}
                    >
                      <span>Admin Master</span>
                      {currentRole === 'admin' && <ChevronRight style={{ width: '14px', height: '14px' }} />}
                    </button>
                  </>
                )}

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', margin: '4px 0' }} />

                <button 
                  onClick={() => { onLogout(); setShowAvatarMenu(false); }}
                  style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '0.5rem', borderRadius: '8px', background: 'rgba(239,68,68,0.15)', color: '#f87171', textAlign: 'left', fontWeight: 600 }}
                >
                  <LogOut style={{ width: '16px', height: '16px' }} /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>

      </div>

    </aside>
  );
}
