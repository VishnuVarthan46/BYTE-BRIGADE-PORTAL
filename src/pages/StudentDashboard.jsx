import React, { useState } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Award, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  FileText, 
  Sparkles, 
  Upload, 
  Printer, 
  Edit3, 
  User, 
  Phone, 
  Mail, 
  Layers, 
  TrendingUp, 
  BarChart2, 
  CheckCircle2, 
  ArrowRight,
  Download
} from 'lucide-react';
import AcademicReportModal from '../components/AcademicReportModal';

export default function StudentDashboard({ 
  student, 
  courses, 
  activeTab, 
  setActiveTab, 
  onViewCourse, 
  onUpdateStudent, 
  onOpenAiAssistant,
  onOpenReportModal
}) {
  const [submissionModal, setSubmissionModal] = useState(null);
  const [submissionText, setSubmissionText] = useState('');
  const [submittedStatus, setSubmittedStatus] = useState(false);

  // Edit Profile Modal State
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [profileForm, setProfileForm] = useState({
    name: student?.name || 'Srimathi S',
    email: student?.email || 'srimathi@bytebrigade.edu',
    phone: student?.phone || '+91 99655 90056',
    avatar: student?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    department: student?.department || 'Biomedical Engineering & AI',
    skills: student?.skills ? student.skills.join(', ') : 'Java, Web Development, AI',
    bio: student?.bio || 'Passionate AI developer and engineer.'
  });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const updated = {
      ...student,
      name: profileForm.name,
      email: profileForm.email,
      phone: profileForm.phone,
      avatar: profileForm.avatar,
      department: profileForm.department,
      bio: profileForm.bio,
      skills: profileForm.skills.split(',').map(s => s.trim())
    };
    onUpdateStudent(updated);
    setShowEditProfile(false);
  };

  const handleAssignmentSubmit = (e) => {
    e.preventDefault();
    if (!submissionText.trim()) return;
    setSubmittedStatus(true);
    setTimeout(() => {
      setSubmittedStatus(false);
      setSubmissionModal(null);
      setSubmissionText('');
    }, 2000);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Student Welcome Banner styled with backdrop asset */}
      <div className="glass-card" style={{
        position: 'relative',
        background: 'linear-gradient(135deg, rgba(13, 17, 23, 0.92), rgba(22, 27, 34, 0.95)), url(https://cdn.pixabay.com/photo/2024/05/18/19/21/plant-8770937_1280.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        padding: '2.25rem',
        borderRadius: '24px',
        border: '1px solid rgba(99, 102, 241, 0.3)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
          
          {/* Avatar & Greeting */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <div style={{ position: 'relative' }}>
              <img 
                src={student?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"} 
                alt={student?.name}
                style={{ width: '84px', height: '84px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #6366f1', boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)' }}
              />
              <span className="badge badge-success" style={{ position: 'absolute', bottom: 0, right: 0, fontSize: '0.65rem' }}>ACTIVE</span>
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 900, color: '#fff', margin: 0 }}>
                  Welcome back, {student?.name || 'Srimathi'} 👋
                </h1>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.92rem', marginTop: '4px', margin: 0 }}>
                {student?.department} • {student?.year} ({student?.semester}) • ID: <strong>{student?.id}</strong>
              </p>
              <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                <span className="badge badge-warning" style={{ fontSize: '0.72rem' }}>🎓 {student?.college}</span>
                <span className="badge badge-primary" style={{ fontSize: '0.72rem' }}>⚡ CGPA: {student?.gpa}</span>
              </div>
            </div>
          </div>

          {/* Action Controls */}
          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              className="btn" 
              onClick={() => setShowEditProfile(true)}
              style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '12px', padding: '0.65rem 1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Edit3 style={{ width: '16px', height: '16px', color: '#6366f1' }} /> Edit Profile
            </button>

            <button 
              className="btn"
              onClick={onOpenReportModal}
              style={{ background: 'linear-gradient(135deg, #3b82f6, #6366f1)', color: '#fff', border: 'none', borderRadius: '12px', padding: '0.65rem 1.1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Printer style={{ width: '16px', height: '16px' }} /> Academic Report PDF
            </button>
          </div>

        </div>

        {/* Stats Row Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem', marginTop: '2rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '1rem 1.25rem' }}>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', fontWeight: 700 }}>Overall CGPA</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#6366f1', marginTop: '4px' }}>{student?.gpa || '3.92'} / 4.0</div>
            <div style={{ fontSize: '0.75rem', color: '#4ade80', marginTop: '2px' }}>↑ Top 5% Academic Honor</div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '1rem 1.25rem' }}>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', fontWeight: 700 }}>Attendance Record</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#4ade80', marginTop: '4px' }}>{student?.overallAttendance || '94'}%</div>
            <div style={{ fontSize: '0.75rem', color: '#4ade80', marginTop: '2px' }}>Low Risk • Excellent Attendance</div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '1rem 1.25rem' }}>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', fontWeight: 700 }}>Enrolled Courses</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#818cf8', marginTop: '4px' }}>{courses.length} Active</div>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginTop: '2px' }}>Java, DS, DBMS, AI & BME</div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '1rem 1.25rem' }}>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', fontWeight: 700 }}>Pending Assignments</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#c084fc', marginTop: '4px' }}>
              {student?.assignments?.filter(a => a.status !== 'Evaluated' && a.status !== 'Submitted').length || 1} Due
            </div>
            <div style={{ fontSize: '0.75rem', color: '#c084fc', marginTop: '2px' }}>Next: DBMS SQL Lab</div>
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.1)', gap: '1rem' }}>
        {['dashboard', 'profile', 'courses', 'assignments', 'attendance', 'reports'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '0.75rem 1.25rem',
              border: 'none',
              background: 'none',
              color: activeTab === tab ? '#6366f1' : 'rgba(255,255,255,0.6)',
              borderBottom: activeTab === tab ? '3px solid #6366f1' : 'none',
              fontWeight: 700,
              fontSize: '0.95rem',
              cursor: 'pointer',
              textTransform: 'capitalize'
            }}
          >
            {tab === 'dashboard' ? '🏠 Dashboard' : tab === 'profile' ? '👤 Profile' : tab === 'courses' ? '📚 Courses' : tab === 'assignments' ? '📝 Assignments' : tab === 'attendance' ? '📅 Attendance' : '📊 Reports'}
          </button>
        ))}
      </div>

      {/* TAB 1: DASHBOARD OVERVIEW */}
      {activeTab === 'dashboard' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
          
          {/* Active Enrolled Courses Quick Grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ fontSize: '1.2rem', color: '#fff', fontWeight: 800 }}>Enrolled Course Catalog</h3>
            {courses.slice(0, 4).map(c => (
              <div key={c.id} className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <img src={c.thumbnail} alt={c.title} style={{ width: '56px', height: '56px', borderRadius: '12px', objectFit: 'cover' }} />
                  <div>
                    <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 700, margin: 0 }}>{c.title}</h4>
                    <span style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)' }}>Instructor: {c.instructor}</span>
                  </div>
                </div>
                <button className="btn btn-sm" onClick={() => onViewCourse(c)} style={{ background: '#6366f1', color: '#fff', fontWeight: 700, border: 'none', borderRadius: '8px', padding: '0.5rem 0.85rem' }}>
                  View Course
                </button>
              </div>
            ))}
          </div>

          {/* AI Tutor Assistant & Diagnostic Recommendations Widget */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.15), rgba(99, 102, 241, 0.15))', border: '1px solid rgba(168, 85, 247, 0.4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.75rem' }}>
                <Sparkles style={{ width: '22px', height: '22px', color: '#c084fc' }} />
                <h3 style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 800, margin: 0 }}>EduBot AI Learning Insights</h3>
              </div>
              <p style={{ fontSize: '0.86rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.5 }}>
                Based on your midterm scores (96% Java, 88% DBMS), our AI engine recommends completing Module 3 in DBMS to maintain a top 5% CGPA ranking.
              </p>
              <button 
                className="btn" 
                onClick={onOpenAiAssistant}
                style={{ width: '100%', marginTop: '1rem', background: '#a855f7', color: '#fff', border: 'none', borderRadius: '10px', padding: '0.65rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
              >
                <Sparkles style={{ width: '16px', height: '16px' }} /> Launch AI Tutor Assistant
              </button>
            </div>

            {/* Quick Skills Tag List */}
            <div className="glass-card">
              <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem' }}>Verified Skills</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {(student?.skills || ["Java", "Data Structures", "DBMS", "Web Development", "AI", "Biomedical"]).map((skill, idx) => (
                  <span key={idx} className="badge badge-warning" style={{ fontSize: '0.75rem' }}>
                    ✓ {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: MY PROFILE */}
      {activeTab === 'profile' && (
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: 800 }}>Student Academic Profile</h3>
            <button className="btn" onClick={() => setShowEditProfile(true)} style={{ background: '#6366f1', color: '#fff', fontWeight: 700, border: 'none', borderRadius: '10px', padding: '0.5rem 1rem' }}>
              Edit Profile Info
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>Full Name</div>
              <strong style={{ color: '#fff', fontSize: '1.1rem' }}>{student?.name}</strong>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>Student ID</div>
              <strong style={{ color: '#6366f1', fontSize: '1.1rem' }}>{student?.id}</strong>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>Department</div>
              <strong style={{ color: '#fff', fontSize: '1.1rem' }}>{student?.department}</strong>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>College Institution</div>
              <strong style={{ color: '#fff', fontSize: '1.1rem' }}>{student?.college}</strong>
            </div>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>Achievements & Accolades</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {(student?.achievements || ["1st Place - Byte Brigade CodeSprint", "Published Paper in IEEE Conference"]).map((ach, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#4ade80', fontSize: '0.9rem' }}>
                  <Award style={{ width: '16px', height: '16px' }} /> {ach}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MY COURSES */}
      {activeTab === 'courses' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {courses.map(course => (
            <div key={course.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <img src={course.thumbnail} alt={course.title} style={{ width: '100%', height: '160px', borderRadius: '14px', objectFit: 'cover', marginBottom: '1rem' }} />
                <span className="badge badge-primary" style={{ fontSize: '0.7rem', marginBottom: '6px' }}>{course.category}</span>
                <h3 style={{ color: '#fff', fontSize: '1.15rem', fontWeight: 800, marginBottom: '6px' }}>{course.title}</h3>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', lineHeight: 1.4 }}>{course.description}</p>
              </div>

              <div style={{ marginTop: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', marginBottom: '4px' }}>
                  <span>Course Progress</span>
                  <strong style={{ color: '#6366f1' }}>{course.progress || 75}%</strong>
                </div>
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', marginBottom: '1rem' }}>
                  <div style={{ height: '100%', width: `${course.progress || 75}%`, background: '#6366f1', borderRadius: '3px' }} />
                </div>

                <button className="btn" onClick={() => onViewCourse(course)} style={{ width: '100%', background: 'linear-gradient(135deg, #3b82f6, #6366f1)', color: '#fff', fontWeight: 800, border: 'none', borderRadius: '10px', padding: '0.65rem' }}>
                  View Course Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: ASSIGNMENTS */}
      {activeTab === 'assignments' && (
        <div className="glass-card">
          <h3 style={{ fontSize: '1.3rem', color: '#fff', fontWeight: 800, marginBottom: '1.25rem' }}>Course Assignments & Submissions</h3>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', color: '#fff', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'left' }}>
                  <th style={{ padding: '0.85rem' }}>Assignment Title</th>
                  <th style={{ padding: '0.85rem' }}>Course Code</th>
                  <th style={{ padding: '0.85rem' }}>Due Date</th>
                  <th style={{ padding: '0.85rem' }}>Status</th>
                  <th style={{ padding: '0.85rem' }}>Marks / Feedback</th>
                  <th style={{ padding: '0.85rem' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {(student?.assignments || []).map(asn => (
                  <tr key={asn.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '0.85rem', fontWeight: 700 }}>{asn.title}</td>
                    <td style={{ padding: '0.85rem', color: 'rgba(255,255,255,0.6)' }}>{asn.subject}</td>
                    <td style={{ padding: '0.85rem' }}>{asn.dueDate}</td>
                    <td style={{ padding: '0.85rem' }}>
                      <span className={`badge ${asn.status === 'Evaluated' ? 'badge-success' : asn.status === 'Submitted' ? 'badge-primary' : 'badge-warning'}`}>
                        {asn.status}
                      </span>
                    </td>
                    <td style={{ padding: '0.85rem' }}>
                      {asn.score !== null ? `${asn.score}/${asn.total}` : 'Pending Evaluation'}
                    </td>
                    <td style={{ padding: '0.85rem' }}>
                      <button 
                        className="btn btn-sm"
                        onClick={() => setSubmissionModal(asn)}
                        style={{ background: 'rgba(99, 102, 241, 0.2)', color: '#6366f1', border: '1px solid #6366f1', borderRadius: '8px' }}
                      >
                        {asn.status === 'Evaluated' || asn.status === 'Submitted' ? 'View Submission' : 'Submit Work'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: ATTENDANCE */}
      {activeTab === 'attendance' && (
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h3 style={{ fontSize: '1.3rem', color: '#fff', fontWeight: 800 }}>Attendance Dashboard</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            <div style={{ background: 'rgba(34, 197, 94, 0.1)', border: '1px solid #22c55e', borderRadius: '16px', padding: '1.25rem' }}>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>Java Programming</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#4ade80', marginTop: '4px' }}>96% Present</div>
            </div>

            <div style={{ background: 'rgba(56, 189, 248, 0.1)', border: '1px solid #38bdf8', borderRadius: '16px', padding: '1.25rem' }}>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>Data Structures</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#38bdf8', marginTop: '4px' }}>92% Present</div>
            </div>

            <div style={{ background: 'rgba(99, 102, 241, 0.1)', border: '1px solid #6366f1', borderRadius: '16px', padding: '1.25rem' }}>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>DBMS</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#6366f1', marginTop: '4px' }}>88% Present</div>
            </div>

            <div style={{ background: 'rgba(168, 85, 247, 0.1)', border: '1px solid #a855f7', borderRadius: '16px', padding: '1.25rem' }}>
              <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>Biomedical Signals</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#c084fc', marginTop: '4px' }}>95% Present</div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: REPORTS */}
      {activeTab === 'reports' && (
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'center', padding: '3rem 2rem' }}>
          <Printer style={{ width: '48px', height: '48px', color: '#6366f1', margin: '0 auto' }} />
          <div>
            <h3 style={{ fontSize: '1.5rem', color: '#fff', fontWeight: 800 }}>Official Academic Progress Report</h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', maxWidth: '600px', margin: '0.5rem auto 1.5rem' }}>
              Download or print your official institutional performance report containing GPA breakdowns, attendance logs, risk ratings, and AI diagnostic advice.
            </p>
            <button className="btn" onClick={onOpenReportModal} style={{ background: 'linear-gradient(135deg, #3b82f6, #6366f1)', color: '#fff', fontWeight: 800, border: 'none', borderRadius: '12px', padding: '0.85rem 2rem', fontSize: '1rem', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <Download style={{ width: '18px', height: '18px' }} /> Download Academic Progress Report (PDF)
            </button>
          </div>
        </div>
      )}

      {/* EDIT PROFILE MODAL */}
      {showEditProfile && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', zIndex: 2300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '520px', background: '#161b22', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '20px', padding: '1.75rem' }}>
            <h3 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 800, marginBottom: '1rem' }}>Edit Student Profile</h3>
            <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>Full Name</label>
                <input type="text" className="input-control" value={profileForm.name} onChange={e => setProfileForm({ ...profileForm, name: e.target.value })} required />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>Avatar Photo URL</label>
                <input type="text" className="input-control" value={profileForm.avatar} onChange={e => setProfileForm({ ...profileForm, avatar: e.target.value })} required />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>Phone Number</label>
                <input type="text" className="input-control" value={profileForm.phone} onChange={e => setProfileForm({ ...profileForm, phone: e.target.value })} />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>Skills (Comma Separated)</label>
                <input type="text" className="input-control" value={profileForm.skills} onChange={e => setProfileForm({ ...profileForm, skills: e.target.value })} />
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '0.5rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowEditProfile(false)} style={{ flex: 1 }}>Cancel</button>
                <button type="submit" className="btn" style={{ flex: 1, background: '#6366f1', color: '#fff', fontWeight: 800, border: 'none', borderRadius: '10px' }}>Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ASSIGNMENT SUBMISSION MODAL */}
      {submissionModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', zIndex: 2300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '560px', background: '#161b22', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '20px', padding: '1.75rem' }}>
            <h3 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.5rem' }}>{submissionModal.title}</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', marginBottom: '1rem' }}>Course: {submissionModal.subject} • Due: {submissionModal.dueDate}</p>

            {submittedStatus ? (
              <div style={{ background: 'rgba(34, 197, 94, 0.15)', border: '1px solid #22c55e', padding: '1.25rem', borderRadius: '12px', textAlign: 'center', color: '#4ade80' }}>
                ✓ Assignment Submitted Successfully!
              </div>
            ) : (
              <form onSubmit={handleAssignmentSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>Your Solution Code / Answer Text</label>
                  <textarea rows={5} className="input-control" placeholder="Paste your Java code or solution text here..." value={submissionText} onChange={e => setSubmissionText(e.target.value)} required />
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button type="button" className="btn btn-secondary" onClick={() => setSubmissionModal(null)} style={{ flex: 1 }}>Cancel</button>
                  <button type="submit" className="btn" style={{ flex: 1, background: '#6366f1', color: '#fff', fontWeight: 800, border: 'none', borderRadius: '10px' }}>Upload & Submit</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
