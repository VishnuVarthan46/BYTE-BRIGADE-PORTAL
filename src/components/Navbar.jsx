import React, { useState } from 'react';
import { 
  GraduationCap, 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  User, 
  Shield, 
  BookOpen, 
  Home, 
  Mail, 
  ChevronDown, 
  Sparkles,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  currentRole, 
  setCurrentRole,
  activeStudent,
  theme,
  setTheme,
  searchQuery,
  setSearchQuery
}) {
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, title: 'AI Recommendation Ready', desc: 'New study schedule generated for Alex Morgan', time: '10m ago', icon: Sparkles, color: '#818cf8' },
    { id: 2, title: 'Assignment Due Soon', desc: 'Matrix Determinants in 2 days', time: '1h ago', icon: AlertTriangle, color: '#fbbf24' },
    { id: 3, title: 'Attendance Recorded', desc: 'Marked Present for CS-101 today', time: '3h ago', icon: CheckCircle2, color: '#34d399' }
  ];

  return (
    <header className="glass-nav sticky top-0 z-50 transition-all duration-300">
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0.85rem 1.5rem' }} className="flex items-center justify-between gap-4">
        
        {/* Left: Brand Logo & Title */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)'
          }}>
            <GraduationCap style={{ width: '24px', height: '24px', color: '#ffffff' }} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em' }}>
                EduPortal
              </span>
              <span className="badge badge-primary" style={{ fontSize: '0.65rem', padding: '2px 6px' }}>
                <Sparkles style={{ width: '10px', height: '10px' }} /> AI Intelligence
              </span>
            </div>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', marginTop: '-2px' }}>
              Education Management System
            </span>
          </div>
        </div>

        {/* Center: Main Navigation Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button 
            className={`btn btn-sm ${activeTab === 'home' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('home')}
          >
            <Home style={{ width: '16px', height: '16px' }} /> Home
          </button>
          
          <button 
            className={`btn btn-sm ${activeTab === 'courses' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('courses')}
          >
            <BookOpen style={{ width: '16px', height: '16px' }} /> Courses
          </button>

          <button 
            className={`btn btn-sm ${activeTab === 'contact' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setActiveTab('contact')}
          >
            <Mail style={{ width: '16px', height: '16px' }} /> Contact
          </button>
          
          {/* Dashboard Direct Links */}
          <div style={{ width: '1px', height: '24px', background: 'var(--border-color)', margin: '0 4px' }}></div>

          <button 
            className={`btn btn-sm ${activeTab === 'student-dash' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => { setCurrentRole('student'); setActiveTab('student-dash'); }}
          >
            <User style={{ width: '16px', height: '16px' }} /> Student
          </button>

          <button 
            className={`btn btn-sm ${activeTab === 'teacher-dash' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => { setCurrentRole('teacher'); setActiveTab('teacher-dash'); }}
          >
            <BookOpen style={{ width: '16px', height: '16px' }} /> Teacher
          </button>

          <button 
            className={`btn btn-sm ${activeTab === 'admin-dash' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => { setCurrentRole('admin'); setActiveTab('admin-dash'); }}
          >
            <Shield style={{ width: '16px', height: '16px' }} /> Admin
          </button>
        </nav>

        {/* Right Actions: Search Bar, Theme Toggle, Notification & Role Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          
          {/* Quick Search */}
          <div style={{ position: 'relative' }}>
            <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              placeholder="Search courses..." 
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); if(activeTab !== 'courses') setActiveTab('courses'); }}
              style={{
                paddingLeft: '34px',
                paddingRight: '12px',
                paddingTop: '6px',
                paddingBottom: '6px',
                fontSize: '0.85rem',
                borderRadius: '20px',
                width: '170px',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-main)'
              }}
            />
          </div>

          {/* Theme Toggle */}
          <button 
            className="btn btn-secondary btn-sm"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            title="Toggle Light/Dark Theme"
            style={{ borderRadius: '50%', width: '36px', height: '36px', padding: 0 }}
          >
            {theme === 'dark' ? <Sun style={{ width: '18px', height: '18px', color: '#fbbf24' }} /> : <Moon style={{ width: '18px', height: '18px', color: '#6366f1' }} />}
          </button>

          {/* Notifications Dropdown */}
          <div style={{ position: 'relative' }}>
            <button 
              className="btn btn-secondary btn-sm"
              onClick={() => setShowNotifications(!showNotifications)}
              style={{ borderRadius: '50%', width: '36px', height: '36px', padding: 0, position: 'relative' }}
            >
              <Bell style={{ width: '18px', height: '18px' }} />
              <span style={{
                position: 'absolute',
                top: '-2px',
                right: '-2px',
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                background: '#ef4444',
                color: '#fff',
                fontSize: '0.65rem',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                3
              </span>
            </button>

            {showNotifications && (
              <div className="glass-card animate-fade-in" style={{
                position: 'absolute',
                right: 0,
                top: '46px',
                width: '320px',
                zIndex: 100,
                padding: '1rem',
                boxShadow: '0 15px 30px rgba(0,0,0,0.4)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'between', marginBottom: '0.75rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
                  <h4 style={{ fontSize: '0.95rem' }}>Notifications</h4>
                  <span className="badge badge-primary" style={{ fontSize: '0.65rem' }}>Live Feed</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {notifications.map(n => (
                    <div key={n.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', fontSize: '0.82rem' }}>
                      <div style={{ background: `${n.color}22`, padding: '6px', borderRadius: '8px', color: n.color }}>
                        <n.icon style={{ width: '16px', height: '16px' }} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{n.title}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{n.desc}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>{n.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Quick Role Switcher Dropdown */}
          <div style={{ position: 'relative' }}>
            <button 
              className="btn btn-secondary btn-sm"
              onClick={() => setShowRoleDropdown(!showRoleDropdown)}
              style={{ gap: '6px' }}
            >
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                background: currentRole === 'student' ? '#6366f1' : currentRole === 'teacher' ? '#10b981' : currentRole === 'admin' ? '#a855f7' : '#64748b',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.7rem',
                fontWeight: 'bold'
              }}>
                {currentRole[0].toUpperCase()}
              </div>
              <span style={{ textTransform: 'capitalize', fontSize: '0.85rem' }}>{currentRole}</span>
              <ChevronDown style={{ width: '14px', height: '14px' }} />
            </button>

            {showRoleDropdown && (
              <div className="glass-card animate-fade-in" style={{
                position: 'absolute',
                right: 0,
                top: '46px',
                width: '240px',
                zIndex: 100,
                padding: '0.5rem'
              }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', padding: '0.4rem 0.6rem', fontWeight: 600 }}>
                  SWITCH USER ROLE
                </div>

                <button 
                  style={{ width: '100%', textAlign: 'left', padding: '0.5rem 0.6rem', borderRadius: '8px', background: currentRole === 'student' ? 'rgba(99,102,241,0.15)' : 'transparent', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)', marginBottom: '2px' }}
                  onClick={() => { setCurrentRole('student'); setActiveTab('student-dash'); setShowRoleDropdown(false); }}
                >
                  <User style={{ width: '16px', height: '16px', color: '#6366f1' }} />
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Student Portal</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Alex Morgan (10-A)</div>
                  </div>
                </button>

                <button 
                  style={{ width: '100%', textAlign: 'left', padding: '0.5rem 0.6rem', borderRadius: '8px', background: currentRole === 'teacher' ? 'rgba(16,185,129,0.15)' : 'transparent', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)', marginBottom: '2px' }}
                  onClick={() => { setCurrentRole('teacher'); setActiveTab('teacher-dash'); setShowRoleDropdown(false); }}
                >
                  <BookOpen style={{ width: '16px', height: '16px', color: '#10b981' }} />
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Teacher Portal</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Prof. Sarah Jenkins</div>
                  </div>
                </button>

                <button 
                  style={{ width: '100%', textAlign: 'left', padding: '0.5rem 0.6rem', borderRadius: '8px', background: currentRole === 'admin' ? 'rgba(168,85,247,0.15)' : 'transparent', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)' }}
                  onClick={() => { setCurrentRole('admin'); setActiveTab('admin-dash'); setShowRoleDropdown(false); }}
                >
                  <Shield style={{ width: '16px', height: '16px', color: '#a855f7' }} />
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>Admin Portal</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Dr. Robert Vance</div>
                  </div>
                </button>

                <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '0.4rem', paddingTop: '0.4rem' }}>
                  <button 
                    style={{ width: '100%', textAlign: 'left', padding: '0.4rem 0.6rem', fontSize: '0.8rem', color: 'var(--text-muted)', background: 'transparent' }}
                    onClick={() => { setCurrentRole('guest'); setActiveTab('home'); setShowRoleDropdown(false); }}
                  >
                    View as Guest Visitor
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}
