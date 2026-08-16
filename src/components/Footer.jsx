import React from 'react';
import { GraduationCap, Sparkles, Heart, Shield, Mail, Phone, MapPin } from 'lucide-react';
import { institutionalInfo } from '../data/mockData';

export default function Footer({ setActiveTab, setCurrentRole }) {
  return (
    <footer style={{
      background: 'rgba(15, 23, 42, 0.95)',
      borderTop: '1px solid var(--border-color)',
      marginTop: '4rem',
      paddingTop: '3.5rem',
      paddingBottom: '2rem',
      color: 'var(--text-muted)'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '2.5rem',
          marginBottom: '3rem'
        }}>
          
          {/* Col 1: Platform Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
              <div style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #6366f1, #a855f7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff'
              }}>
                <GraduationCap style={{ width: '22px', height: '22px' }} />
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.25rem', color: 'var(--text-main)' }}>
                Byte Brigade Portal
              </span>
            </div>
            <p style={{ fontSize: '0.86rem', lineHeight: 1.6, marginBottom: '1rem' }}>
              Education Management Portal for {institutionalInfo.collegeName}. Integrating AI Academic Intelligence, Biomedical Engineering, and multi-departmental administration.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>
                ● System Operational • NAAC Accredited
              </span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 style={{ color: 'var(--text-main)', fontSize: '1rem', marginBottom: '1rem' }}>Public Navigation</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.88rem' }}>
              <li><button style={{ background: 'none', color: 'inherit' }} onClick={() => setActiveTab('home')}>Home & Campus Announcements</button></li>
              <li><button style={{ background: 'none', color: 'inherit' }} onClick={() => setActiveTab('courses')}>Biomedical & Engineering Catalog</button></li>
              <li><button style={{ background: 'none', color: 'inherit' }} onClick={() => setActiveTab('contact')}>Campus Contact & Support</button></li>
              <li><button style={{ background: 'none', color: 'inherit' }} onClick={() => setActiveTab('courses')}>Course Schedules & Syllabi</button></li>
            </ul>
          </div>

          {/* Col 3: Portal Dashboards */}
          <div>
            <h4 style={{ color: 'var(--text-main)', fontSize: '1rem', marginBottom: '1rem' }}>Role Workspaces</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.88rem' }}>
              <li>
                <button style={{ background: 'none', color: 'inherit' }} onClick={() => { setCurrentRole('student'); setActiveTab('student-dash'); }}>
                  Student Workspace & Progress
                </button>
              </li>
              <li>
                <button style={{ background: 'none', color: 'inherit' }} onClick={() => { setCurrentRole('teacher'); setActiveTab('teacher-dash'); }}>
                  Faculty Gradebook & Attendance
                </button>
              </li>
              <li>
                <button style={{ background: 'none', color: 'inherit' }} onClick={() => { setCurrentRole('admin'); setActiveTab('admin-dash'); }}>
                  Institutional Admin & Progress Reports
                </button>
              </li>
              <li>
                <button style={{ background: 'none', color: 'inherit' }} onClick={() => { setCurrentRole('student'); setActiveTab('student-dash'); }}>
                  AI Study Recommendations
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Campus */}
          <div>
            <h4 style={{ color: 'var(--text-main)', fontSize: '1rem', marginBottom: '1rem' }}>Campus Address</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.86rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin style={{ width: '18px', height: '18px', color: '#6366f1', marginTop: '2px' }} />
                <span>Kannampalayam(Post), Coimbatore - 641 402, Tamil Nadu, India.</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Phone style={{ width: '16px', height: '16px', color: '#6366f1' }} />
                <span>0422 236 7890 / +91 99655 90056</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Mail style={{ width: '16px', height: '16px', color: '#6366f1' }} />
                <span>kitcbe@gmail.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid var(--border-color)',
          paddingTop: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.82rem',
          gap: '1rem'
        }}>
          <div>
            © {new Date().getFullYear()} Byte Brigade Education Portal • {institutionalInfo.collegeName}. All rights reserved.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>Engineered with</span>
            <Sparkles style={{ width: '14px', height: '14px', color: '#a855f7' }} />
            <span>AI Academic Intelligence</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
