import React, { useState } from 'react';
import { 
  UserCheck, 
  BookOpen, 
  GraduationCap, 
  Clock, 
  Plus, 
  Send, 
  CheckCircle, 
  XCircle, 
  Edit3, 
  Bell, 
  Sparkles, 
  FileText, 
  Printer, 
  Users, 
  Calendar,
  AlertTriangle,
  X,
  BarChart2,
  TrendingUp
} from 'lucide-react';

export default function TeacherDashboard({ 
  teacher, 
  students, 
  courses, 
  activeTab, 
  setActiveTab, 
  onSendNotification, 
  onMarkAttendanceBatch, 
  onAddCourse,
  onOpenAiAssistant,
  onOpenReportModal 
}) {
  const [selectedClass, setSelectedClass] = useState('B.E. Biomedical / CSE');
  const [selectedCourse, setSelectedCourse] = useState('JAVA-201');
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);

  // Local state for batch attendance
  const [attendanceList, setAttendanceList] = useState(
    students.map(s => ({ id: s.id, name: s.name, status: 'Present' }))
  );

  const [notificationModal, setNotificationModal] = useState(false);
  const [notifData, setNotifData] = useState({
    target: 'all',
    studentId: students[0]?.id || '',
    title: 'Assignment Deadline Extended',
    message: 'The Java Inheritance Project deadline has been extended to Friday 6:00 PM.'
  });

  const [notifSentStatus, setNotifSentStatus] = useState(false);

  // Course management state
  const [courseModal, setCourseModal] = useState(false);
  const [courseData, setCourseData] = useState({
    id: '',
    title: '',
    category: 'Programming',
    level: 'Intermediate',
    duration: '12 Weeks',
    schedule: '',
    description: '',
    enrolledCount: 0
  });
  const [courseSentStatus, setCourseSentStatus] = useState(false);

  // Roster and Timetable modals
  const [rosterModal, setRosterModal] = useState(false);
  const [timetableModal, setTimetableModal] = useState(false);
  const [selectedBatch, setSelectedBatch] = useState(null);

  // Stat card modals
  const [statsModal, setStatsModal] = useState(false);
  const [selectedStat, setSelectedStat] = useState(null);

  const handleMarkAllPresent = () => {
    setAttendanceList(prev => prev.map(s => ({ ...s, status: 'Present' })));
  };

  const handleToggleAttendance = (id, newStatus) => {
    setAttendanceList(prev => prev.map(s => s.id === id ? { ...s, status: newStatus } : s));
  };

  const handleSaveAttendance = () => {
    onMarkAttendanceBatch(selectedCourse, attendanceDate, attendanceList);
    alert('✅ Batch Attendance saved successfully! Student dashboards have been updated live.');
  };

  const handleSendNotifSubmit = (e) => {
    e.preventDefault();
    onSendNotification({
      sender: `${teacher?.name || 'Prof. Sarah Jenkins'} (Mentor)`,
      title: notifData.title,
      message: notifData.message,
      target: notifData.target,
      studentId: notifData.studentId,
      date: new Date().toLocaleString()
    });
    setNotifSentStatus(true);
    setTimeout(() => {
      setNotifSentStatus(false);
      setNotificationModal(false);
    }, 1800);
  };

  const handleAddCourseSubmit = (e) => {
    e.preventDefault();
    onAddCourse(courseData);
    setCourseSentStatus(true);
    setTimeout(() => {
      setCourseSentStatus(false);
      setCourseModal(false);
      setCourseData({
        id: '',
        title: '',
        category: 'Programming',
        level: 'Intermediate',
        duration: '12 Weeks',
        schedule: '',
        description: '',
        enrolledCount: 0
      });
    }, 1800);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Teacher Welcome Banner */}
      <div className="glass-card" style={{
        background: 'linear-gradient(135deg, rgba(13, 17, 23, 0.95), rgba(30, 41, 59, 0.95))',
        padding: '2rem',
        borderRadius: '24px',
        border: '1px solid rgba(129, 140, 248, 0.3)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <img 
              src={teacher?.avatar || "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"} 
              alt={teacher?.name}
              style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #818cf8' }}
            />
            <div>
              <h1 style={{ fontSize: '2rem', fontWeight: 900, color: '#fff', margin: 0 }}>
                Faculty Workspace • {teacher?.name || 'Prof. Sarah Jenkins'}
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem', marginTop: '4px', margin: 0 }}>
                {teacher?.department || 'Computer Science & AI'} • Experience: {teacher?.experience || '12 Years'}
              </p>
              <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                <span className="badge badge-primary" style={{ fontSize: '0.72rem' }}>Assigned Courses: {teacher?.assignedCourses?.length || 3}</span>
                <span className="badge badge-success" style={{ fontSize: '0.72rem' }}>Office Hours: {teacher?.officeHours}</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button 
              className="btn" 
              onClick={() => setNotificationModal(true)}
              style={{ background: 'linear-gradient(135deg, #818cf8, #6366f1)', color: '#fff', border: 'none', borderRadius: '12px', padding: '0.65rem 1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Bell style={{ width: '16px', height: '16px' }} /> Broadcast Notification
            </button>

            <button 
              className="btn" 
              onClick={onOpenAiAssistant}
              style={{ background: 'rgba(168, 85, 247, 0.2)', color: '#c084fc', border: '1px solid #a855f7', borderRadius: '12px', padding: '0.65rem 1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Sparkles style={{ width: '16px', height: '16px' }} /> Teacher AI Assistant
            </button>
          </div>

        </div>

        {/* Quick Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem', marginTop: '2rem' }}>
          <div 
            onClick={() => { setSelectedStat('students'); setStatsModal(true); }}
            style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '16px', padding: '1rem 1.25rem', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer', transition: 'all 0.3s ease', }} 
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(129, 140, 248, 0.15)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
          >
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', fontWeight: 700 }}>Total Students Enrolled</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#818cf8', marginTop: '4px' }}>105</div>
          </div>

          <div 
            onClick={() => { setSelectedStat('batches'); setStatsModal(true); }}
            style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '16px', padding: '1rem 1.25rem', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer', transition: 'all 0.3s ease' }} 
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(99, 102, 241, 0.15)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
          >
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', fontWeight: 700 }}>Active Classes</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#6366f1', marginTop: '4px' }}>4 Batches</div>
          </div>

          <div 
            onClick={() => { setSelectedStat('papers'); setStatsModal(true); }}
            style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '16px', padding: '1rem 1.25rem', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer', transition: 'all 0.3s ease' }} 
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(248, 113, 113, 0.15)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
          >
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', fontWeight: 700 }}>Pending Evaluations</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#f87171', marginTop: '4px' }}>12 Papers</div>
          </div>

          <div 
            onClick={() => { setSelectedStat('attendance'); setStatsModal(true); }}
            style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '16px', padding: '1rem 1.25rem', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer', transition: 'all 0.3s ease' }} 
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(74, 222, 128, 0.15)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
          >
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', fontWeight: 700 }}>Class Attendance Avg</div>
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#4ade80', marginTop: '4px' }}>91.5%</div>
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.1)', gap: '1rem' }}>
        {['dashboard', 'courses', 'classes', 'attendance', 'students', 'reports'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '0.75rem 1.25rem',
              border: 'none',
              background: 'none',
              color: activeTab === tab ? '#818cf8' : 'rgba(255,255,255,0.6)',
              borderBottom: activeTab === tab ? '3px solid #818cf8' : 'none',
              fontWeight: 700,
              fontSize: '0.95rem',
              cursor: 'pointer',
              textTransform: 'capitalize'
            }}
          >
            {tab === 'dashboard' ? '🏠 Dashboard' : tab === 'courses' ? '📚 My Courses' : tab === 'classes' ? '🏫 Classes' : tab === 'attendance' ? '📅 Attendance Marker' : tab === 'students' ? '👨‍🎓 Student Roster' : '📊 Reports'}
          </button>
        ))}
      </div>

      {/* TAB 1: TEACHER ATTENDANCE MARKER */}
      {activeTab === 'attendance' && (
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: 800 }}>Batch Student Attendance Marker</h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>Select course, class batch & date to log student attendance.</p>
            </div>

            <button className="btn" onClick={handleMarkAllPresent} style={{ background: '#22c55e', color: '#fff', fontWeight: 800, border: 'none', borderRadius: '10px', padding: '0.65rem 1.25rem' }}>
              ✓ Mark All Present
            </button>
          </div>

          {/* Selectors */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '16px' }}>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>Select Course</label>
              <select className="input-control" value={selectedCourse} onChange={e => setSelectedCourse(e.target.value)}>
                {courses.map(c => <option key={c.id} value={c.id}>{c.title} ({c.id})</option>)}
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>Class Batch</label>
              <select className="input-control" value={selectedClass} onChange={e => setSelectedClass(e.target.value)}>
                <option value="B.E. Biomedical / CSE">B.E. Biomedical / CSE</option>
                <option value="B.Tech CSE 3rd Year">B.Tech CSE 3rd Year</option>
                <option value="AI & DS 2nd Year">AI & DS 2nd Year</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>Lecture Date</label>
              <input type="date" className="input-control" value={attendanceDate} onChange={e => setAttendanceDate(e.target.value)} />
            </div>
          </div>

          {/* Student Roster Table for Attendance */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', color: '#fff', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'left' }}>
                  <th style={{ padding: '0.85rem' }}>Student ID</th>
                  <th style={{ padding: '0.85rem' }}>Student Name</th>
                  <th style={{ padding: '0.85rem' }}>Attendance Status</th>
                  <th style={{ padding: '0.85rem' }}>Toggle Action</th>
                </tr>
              </thead>
              <tbody>
                {attendanceList.map(s => (
                  <tr key={s.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '0.85rem', color: '#6366f1', fontWeight: 700 }}>{s.id}</td>
                    <td style={{ padding: '0.85rem', fontWeight: 700 }}>{s.name}</td>
                    <td style={{ padding: '0.85rem' }}>
                      <span className={`badge ${s.status === 'Present' ? 'badge-success' : s.status === 'Late' ? 'badge-warning' : 'badge-danger'}`}>
                        {s.status}
                      </span>
                    </td>
                    <td style={{ padding: '0.85rem', display: 'flex', gap: '6px' }}>
                      <button className="btn btn-sm" onClick={() => handleToggleAttendance(s.id, 'Present')} style={{ background: s.status === 'Present' ? '#22c55e' : 'rgba(255,255,255,0.1)', color: '#fff', border: 'none' }}>Present</button>
                      <button className="btn btn-sm" onClick={() => handleToggleAttendance(s.id, 'Absent')} style={{ background: s.status === 'Absent' ? '#ef4444' : 'rgba(255,255,255,0.1)', color: '#fff', border: 'none' }}>Absent</button>
                      <button className="btn btn-sm" onClick={() => handleToggleAttendance(s.id, 'Late')} style={{ background: s.status === 'Late' ? '#f59e0b' : 'rgba(255,255,255,0.1)', color: '#fff', border: 'none' }}>Late</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button className="btn" onClick={handleSaveAttendance} style={{ width: '100%', background: 'linear-gradient(135deg, #818cf8, #6366f1)', color: '#fff', fontWeight: 800, border: 'none', borderRadius: '12px', padding: '0.85rem' }}>
            💾 Save Batch Attendance Record
          </button>
        </div>
      )}

      {/* TAB 1.5: MANAGE COURSES */}
      {activeTab === 'courses' && (
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: 800 }}>📚 My Courses</h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>Create and manage your assigned courses for this semester.</p>
            </div>

            <button 
              className="btn" 
              onClick={() => setCourseModal(true)}
              style={{ background: 'linear-gradient(135deg, #818cf8, #6366f1)', color: '#fff', fontWeight: 800, border: 'none', borderRadius: '10px', padding: '0.65rem 1.25rem', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Plus style={{ width: '18px', height: '18px' }} /> Add New Course
            </button>
          </div>

          {/* Courses Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {courses.map(course => (
              <div 
                key={course.id}
                className="glass-card"
                style={{
                  background: 'rgba(0,0,0,0.3)',
                  border: '1px solid rgba(129, 140, 248, 0.2)',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease'
                }}
              >
                <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
                  <img 
                    src={course.thumbnail} 
                    alt={course.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', background: 'rgba(129, 140, 248, 0.9)', color: '#fff', padding: '0.4rem 0.75rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 700 }}>
                    {course.level}
                  </div>
                </div>
                
                <div style={{ padding: '1rem' }}>
                  <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 800, marginBottom: '0.5rem', margin: 0 }}>{course.title}</h4>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', marginBottom: '1rem', margin: 0 }}>{course.category}</p>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1rem', fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>
                    <div><Clock style={{ width: '14px', height: '14px', display: 'inline', marginRight: '4px' }} />{course.duration}</div>
                    <div><Users style={{ width: '14px', height: '14px', display: 'inline', marginRight: '4px' }} />{course.enrolledCount} Students</div>
                  </div>

                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', marginBottom: '1rem', margin: 0 }}>Instructor: {course.instructor}</p>
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', marginBottom: '1rem', margin: 0 }}>Schedule: {course.schedule || 'TBD'}</p>

                  {course.description && (
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', marginBottom: '1rem' }}>
                      {course.description.substring(0, 100)}...
                    </p>
                  )}

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button 
                      className="btn btn-sm"
                      style={{ flex: 1, background: '#6366f1', color: '#fff', fontWeight: 700, border: 'none', borderRadius: '8px', padding: '0.5rem' }}
                    >
                      View Details
                    </button>
                    <button 
                      className="btn btn-sm"
                      style={{ flex: 1, background: 'rgba(255,255,255,0.1)', color: '#fff', fontWeight: 700, border: 'none', borderRadius: '8px', padding: '0.5rem' }}
                    >
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {courses.length === 0 && (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', background: 'rgba(0,0,0,0.3)', borderRadius: '16px', border: '1px dashed rgba(129, 140, 248, 0.3)' }}>
              <BookOpen style={{ width: '48px', height: '48px', color: 'rgba(129, 140, 248, 0.5)', margin: '0 auto 1rem' }} />
              <h4 style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.1rem', fontWeight: 700 }}>No Courses Yet</h4>
              <p style={{ color: 'rgba(255,255,255,0.4)', marginBottom: '1.5rem' }}>Create your first course to get started</p>
              <button 
                onClick={() => setCourseModal(true)}
                className="btn"
                style={{ background: 'linear-gradient(135deg, #818cf8, #6366f1)', color: '#fff', fontWeight: 800, border: 'none', borderRadius: '10px', padding: '0.65rem 1.25rem' }}
              >
                <Plus style={{ width: '16px', height: '16px', display: 'inline', marginRight: '6px' }} />
                Create First Course
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: STUDENT ROSTER */}
      {(activeTab === 'dashboard' || activeTab === 'students') && (
        <div className="glass-card">
          <h3 style={{ fontSize: '1.3rem', color: '#fff', fontWeight: 800, marginBottom: '1rem' }}>Enrolled Student Roster</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', color: '#fff', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'left' }}>
                  <th style={{ padding: '0.85rem' }}>Student Name</th>
                  <th style={{ padding: '0.85rem' }}>Department & Class</th>
                  <th style={{ padding: '0.85rem' }}>CGPA</th>
                  <th style={{ padding: '0.85rem' }}>Attendance</th>
                  <th style={{ padding: '0.85rem' }}>Risk Assessment</th>
                  <th style={{ padding: '0.85rem' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => (
                  <tr key={s.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '0.85rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <img src={s.avatar} alt={s.name} style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }} />
                      <div>
                        <strong style={{ color: '#fff' }}>{s.name}</strong>
                        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>{s.id}</div>
                      </div>
                    </td>
                    <td style={{ padding: '0.85rem' }}>{s.gradeClass}</td>
                    <td style={{ padding: '0.85rem', color: '#6366f1', fontWeight: 800 }}>{s.gpa}</td>
                    <td style={{ padding: '0.85rem', color: '#4ade80' }}>{s.overallAttendance}%</td>
                    <td style={{ padding: '0.85rem' }}>
                      <span className={`badge ${s.riskLevel === 'Low Risk' ? 'badge-success' : s.riskLevel === 'Moderate Risk' ? 'badge-warning' : 'badge-danger'}`}>
                        {s.riskLevel}
                      </span>
                    </td>
                    <td style={{ padding: '0.85rem' }}>
                      <button className="btn btn-sm" onClick={onOpenReportModal} style={{ background: '#6366f1', color: '#fff', fontWeight: 700, border: 'none', borderRadius: '8px' }}>
                        View Academic Report
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: CLASSES MANAGEMENT */}
      {activeTab === 'classes' && (
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: 800 }}>🏫 My Classes</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>Manage your assigned class batches and view student rosters.</p>
          </div>

          {/* Class Batches Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {['B.E. Biomedical / CSE', 'B.Tech CSE 3rd Year', 'AI & DS 2nd Year'].map((classBatch, idx) => {
              const classStudents = students.filter(s => s.gradeClass === classBatch);
              const avgAttendance = Math.round(classStudents.reduce((acc, s) => acc + s.overallAttendance, 0) / classStudents.length) || 0;
              const schedules = ['Mon & Wed 10:00 AM - 11:30 AM', 'Tue & Thu 02:00 PM - 03:30 PM', 'Wed & Fri 11:30 AM - 01:00 PM'];
              
              return (
                <div 
                  key={idx}
                  className="glass-card"
                  style={{
                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(139, 92, 246, 0.1))',
                    border: '1px solid rgba(129, 140, 248, 0.3)',
                    borderRadius: '16px',
                    padding: '1.5rem',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                    <div>
                      <h4 style={{ color: '#818cf8', fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', margin: '0 0 0.5rem 0' }}>Class Batch</h4>
                      <h3 style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 800, margin: 0 }}>{classBatch}</h3>
                    </div>
                    <span className="badge badge-primary" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                      {classStudents.length} Students
                    </span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem', padding: '1rem', background: 'rgba(0,0,0,0.3)', borderRadius: '12px' }}>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', fontWeight: 700 }}>Class Strength</div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#818cf8' }}>{classStudents.length}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', fontWeight: 700 }}>Avg Attendance</div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 900, color: '#4ade80' }}>{avgAttendance}%</div>
                    </div>
                  </div>

                  <div style={{ marginBottom: '1rem' }}>
                    <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', fontWeight: 700, marginBottom: '0.5rem' }}>Schedule</div>
                    <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Clock style={{ width: '14px', height: '14px' }} />
                      {schedules[idx]}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button 
                      className="btn btn-sm"
                      onClick={() => {
                        setSelectedBatch(classBatch);
                        setRosterModal(true);
                      }}
                      style={{ flex: 1, background: '#6366f1', color: '#fff', fontWeight: 700, border: 'none', borderRadius: '8px', padding: '0.5rem', cursor: 'pointer' }}
                    >
                      View Roster
                    </button>
                    <button 
                      className="btn btn-sm"
                      onClick={() => {
                        setSelectedBatch(classBatch);
                        setTimetableModal(true);
                      }}
                      style={{ flex: 1, background: 'rgba(255,255,255,0.1)', color: '#fff', fontWeight: 700, border: 'none', borderRadius: '8px', padding: '0.5rem', cursor: 'pointer' }}
                    >
                      Timetable
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Class Details Section */}
          <div style={{ marginTop: '2rem' }}>
            <h4 style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 800, marginBottom: '1rem' }}>Quick Class Statistics</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '1rem', border: '1px solid rgba(129, 140, 248, 0.2)' }}>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', fontWeight: 700 }}>Total Classes Assigned</div>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: '#818cf8', marginTop: '0.5rem' }}>3</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: '0.5rem' }}>All Semesters Combined</div>
              </div>

              <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '1rem', border: '1px solid rgba(34, 197, 94, 0.2)' }}>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', fontWeight: 700 }}>Total Enrolled Students</div>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: '#4ade80', marginTop: '0.5rem' }}>{students.length * 35}</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: '0.5rem' }}>Across All Classes</div>
              </div>

              <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '1rem', border: '1px solid rgba(168, 85, 247, 0.2)' }}>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', fontWeight: 700 }}>Classes This Week</div>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: '#c084fc', marginTop: '0.5rem' }}>6</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: '0.5rem' }}>Including Online Sessions</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: REPORTS & ANALYTICS */}
      {activeTab === 'reports' && (
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: 800 }}>📊 Reports & Analytics</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem' }}>View comprehensive performance analytics and generate reports for your classes.</p>
          </div>

          {/* Report Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {/* Class Performance Report */}
            <div style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(51, 51, 51, 0.3))', border: '1px solid rgba(129, 140, 248, 0.3)', borderRadius: '16px', padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                <div style={{ background: 'rgba(129, 140, 248, 0.2)', borderRadius: '10px', padding: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <BarChart2 style={{ width: '20px', height: '20px', color: '#818cf8' }} />
                </div>
                <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 800, margin: 0 }}>Class Performance</h4>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '1rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginBottom: '0.5rem' }}>Average Class Score</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#818cf8' }}>87.5%</div>
                <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginTop: '0.75rem', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: '87.5%', background: 'linear-gradient(90deg, #818cf8, #6366f1)' }}></div>
                </div>
              </div>
              <button style={{ width: '100%', background: '#6366f1', color: '#fff', fontWeight: 700, border: 'none', borderRadius: '8px', padding: '0.6rem', cursor: 'pointer' }}>
                Download Report
              </button>
            </div>

            {/* Attendance Analytics */}
            <div style={{ background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(51, 51, 51, 0.3))', border: '1px solid rgba(34, 197, 94, 0.3)', borderRadius: '16px', padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                <div style={{ background: 'rgba(34, 197, 94, 0.2)', borderRadius: '10px', padding: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <TrendingUp style={{ width: '20px', height: '20px', color: '#4ade80' }} />
                </div>
                <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 800, margin: 0 }}>Attendance Analytics</h4>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '1rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginBottom: '0.5rem' }}>Overall Attendance Rate</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#4ade80' }}>91.5%</div>
                <div style={{ height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginTop: '0.75rem', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: '91.5%', background: 'linear-gradient(90deg, #22c55e, #16a34a)' }}></div>
                </div>
              </div>
              <button style={{ width: '100%', background: '#22c55e', color: '#fff', fontWeight: 700, border: 'none', borderRadius: '8px', padding: '0.6rem', cursor: 'pointer' }}>
                View Attendance
              </button>
            </div>

            {/* Assignment Submission */}
            <div style={{ background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.15), rgba(51, 51, 51, 0.3))', border: '1px solid rgba(168, 85, 247, 0.3)', borderRadius: '16px', padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                <div style={{ background: 'rgba(168, 85, 247, 0.2)', borderRadius: '10px', padding: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FileText style={{ width: '20px', height: '20px', color: '#c084fc' }} />
                </div>
                <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 800, margin: 0 }}>Assignments</h4>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '1rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginBottom: '0.5rem' }}>Submission Rate</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#c084fc' }}>94%</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: '0.5rem' }}>23 / 24 Students Submitted</div>
              </div>
              <button style={{ width: '100%', background: '#a855f7', color: '#fff', fontWeight: 700, border: 'none', borderRadius: '8px', padding: '0.6rem', cursor: 'pointer' }}>
                View Submissions
              </button>
            </div>

            {/* Student Risk Assessment */}
            <div style={{ background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.15), rgba(51, 51, 51, 0.3))', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '16px', padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                <div style={{ background: 'rgba(239, 68, 68, 0.2)', borderRadius: '10px', padding: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <AlertTriangle style={{ width: '20px', height: '20px', color: '#ef4444' }} />
                </div>
                <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 800, margin: 0 }}>At-Risk Students</h4>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '1rem', marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', marginBottom: '0.5rem' }}>Students Needing Intervention</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#ef4444' }}>3</div>
                <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: '0.5rem' }}>Low attendance or performance</div>
              </div>
              <button style={{ width: '100%', background: '#ef4444', color: '#fff', fontWeight: 700, border: 'none', borderRadius: '8px', padding: '0.6rem', cursor: 'pointer' }}>
                Intervention Plan
              </button>
            </div>
          </div>

          {/* Detailed Analytics Table */}
          <div style={{ marginTop: '2rem' }}>
            <h4 style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 800, marginBottom: '1rem' }}>Class-wise Performance Summary</h4>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', color: '#fff', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'left', background: 'rgba(0,0,0,0.3)' }}>
                    <th style={{ padding: '0.85rem' }}>Class Batch</th>
                    <th style={{ padding: '0.85rem' }}>Total Students</th>
                    <th style={{ padding: '0.85rem' }}>Avg Score</th>
                    <th style={{ padding: '0.85rem' }}>Attendance</th>
                    <th style={{ padding: '0.85rem' }}>Risk Level</th>
                    <th style={{ padding: '0.85rem' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {['B.E. Biomedical / CSE', 'B.Tech CSE 3rd Year', 'AI & DS 2nd Year'].map((batch, idx) => {
                    const batchStudents = students.filter(s => s.gradeClass === batch);
                    const avgScore = Math.round(batchStudents.reduce((acc, s) => acc + s.gpa * 10, 0) / (batchStudents.length || 1));
                    const avgAttendance = Math.round(batchStudents.reduce((acc, s) => acc + s.overallAttendance, 0) / (batchStudents.length || 1)) || 0;
                    const riskCount = batchStudents.filter(s => s.riskLevel !== 'Low Risk').length;
                    const riskLevel = riskCount === 0 ? 'Low Risk' : riskCount <= 3 ? 'Moderate Risk' : 'High Risk';
                    
                    return (
                      <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                        <td style={{ padding: '0.85rem', fontWeight: 700 }}>{batch}</td>
                        <td style={{ padding: '0.85rem' }}>{batchStudents.length}</td>
                        <td style={{ padding: '0.85rem', color: '#818cf8', fontWeight: 700 }}>{avgScore / 10}</td>
                        <td style={{ padding: '0.85rem', color: '#4ade80' }}>{avgAttendance}%</td>
                        <td style={{ padding: '0.85rem' }}>
                          <span className={`badge ${riskLevel === 'Low Risk' ? 'badge-success' : riskLevel === 'Moderate Risk' ? 'badge-warning' : 'badge-danger'}`}>
                            {riskLevel}
                          </span>
                        </td>
                        <td style={{ padding: '0.85rem' }}>
                          <button style={{ background: '#6366f1', color: '#fff', fontWeight: 700, border: 'none', borderRadius: '6px', padding: '0.4rem 0.8rem', fontSize: '0.8rem', cursor: 'pointer' }}>
                            View Details
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Export Options */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
            <button style={{ background: '#6366f1', color: '#fff', fontWeight: 700, border: 'none', borderRadius: '8px', padding: '0.65rem 1.25rem', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <Printer style={{ width: '16px', height: '16px' }} /> Print Report
            </button>
            <button style={{ background: 'rgba(129, 140, 248, 0.2)', color: '#818cf8', fontWeight: 700, border: '1px solid #6366f1', borderRadius: '8px', padding: '0.65rem 1.25rem', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <FileText style={{ width: '16px', height: '16px' }} /> Export as PDF
            </button>
            <button style={{ background: 'rgba(129, 140, 248, 0.2)', color: '#818cf8', fontWeight: 700, border: '1px solid #6366f1', borderRadius: '8px', padding: '0.65rem 1.25rem', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
              <FileText style={{ width: '16px', height: '16px' }} /> Export as CSV
            </button>
          </div>
        </div>
      )}

      {/* BROADCAST NOTIFICATION MODAL */}
      {notificationModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', zIndex: 2300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '540px', background: '#161b22', border: '1px solid rgba(129, 140, 248, 0.4)', borderRadius: '20px', padding: '1.75rem' }}>
            <h3 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Bell style={{ width: '20px', height: '20px', color: '#818cf8' }} /> Broadcast Student Notification
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', marginBottom: '1rem' }}>Send real-time alerts directly to student notification drawers.</p>

            {notifSentStatus ? (
              <div style={{ background: 'rgba(34, 197, 94, 0.15)', border: '1px solid #22c55e', padding: '1.25rem', borderRadius: '12px', textAlign: 'center', color: '#4ade80' }}>
                ✓ Notification Sent & Delivered to Student Dashboards!
              </div>
            ) : (
              <form onSubmit={handleSendNotifSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>Target Recipient</label>
                  <select className="input-control" value={notifData.target} onChange={e => setNotifData({ ...notifData, target: e.target.value })}>
                    <option value="all">Entire Enrolled Class (All Students)</option>
                    <option value="individual">Individual Student</option>
                  </select>
                </div>

                {notifData.target === 'individual' && (
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>Select Student</label>
                    <select className="input-control" value={notifData.studentId} onChange={e => setNotifData({ ...notifData, studentId: e.target.value })}>
                      {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.id})</option>)}
                    </select>
                  </div>
                )}

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>Notification Title</label>
                  <input type="text" className="input-control" required value={notifData.title} onChange={e => setNotifData({ ...notifData, title: e.target.value })} />
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>Notification Message Body</label>
                  <textarea rows={4} className="input-control" required value={notifData.message} onChange={e => setNotifData({ ...notifData, message: e.target.value })} />
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                  <button type="button" className="btn btn-secondary" onClick={() => setNotificationModal(false)} style={{ flex: 1 }}>Cancel</button>
                  <button type="submit" className="btn" style={{ flex: 1, background: 'linear-gradient(135deg, #818cf8, #6366f1)', color: '#fff', fontWeight: 800, border: 'none', borderRadius: '10px' }}>Send Alert Now</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ADD COURSE MODAL */}
      {courseModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', zIndex: 2300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '640px', background: '#161b22', border: '1px solid rgba(129, 140, 248, 0.4)', borderRadius: '20px', padding: '1.75rem', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
                <BookOpen style={{ width: '20px', height: '20px', color: '#818cf8' }} /> Create New Course
              </h3>
              <button 
                onClick={() => setCourseModal(false)}
                style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <X style={{ width: '20px', height: '20px' }} />
              </button>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', marginBottom: '1rem' }}>Fill in the details below to create a new course for your students.</p>

            {courseSentStatus ? (
              <div style={{ background: 'rgba(34, 197, 94, 0.15)', border: '1px solid #22c55e', padding: '1.25rem', borderRadius: '12px', textAlign: 'center', color: '#4ade80' }}>
                ✓ Course Created Successfully! Students can now enroll.
              </div>
            ) : (
              <form onSubmit={handleAddCourseSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>Course Title *</label>
                  <input 
                    type="text" 
                    className="input-control" 
                    required 
                    placeholder="e.g., Web Development Fundamentals"
                    value={courseData.title} 
                    onChange={e => setCourseData({ ...courseData, title: e.target.value })} 
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>Category</label>
                    <select className="input-control" value={courseData.category} onChange={e => setCourseData({ ...courseData, category: e.target.value })}>
                      <option>Programming</option>
                      <option>Web Development</option>
                      <option>Data Science</option>
                      <option>Mobile Development</option>
                      <option>AI & ML</option>
                      <option>Cloud Computing</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>Level</label>
                    <select className="input-control" value={courseData.level} onChange={e => setCourseData({ ...courseData, level: e.target.value })}>
                      <option>Beginner</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                      <option>Expert</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>Duration</label>
                    <input 
                      type="text" 
                      className="input-control" 
                      placeholder="e.g., 12 Weeks"
                      value={courseData.duration} 
                      onChange={e => setCourseData({ ...courseData, duration: e.target.value })} 
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>Expected Enrollment</label>
                    <input 
                      type="number" 
                      className="input-control" 
                      min="0"
                      value={courseData.enrolledCount} 
                      onChange={e => setCourseData({ ...courseData, enrolledCount: parseInt(e.target.value) || 0 })} 
                    />
                  </div>
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>Schedule/Meeting Times</label>
                  <input 
                    type="text" 
                    className="input-control" 
                    placeholder="e.g., Mon & Wed 10:00 AM - 11:30 AM"
                    value={courseData.schedule} 
                    onChange={e => setCourseData({ ...courseData, schedule: e.target.value })} 
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>Course Description</label>
                  <textarea 
                    rows={4} 
                    className="input-control" 
                    placeholder="Describe what students will learn in this course..."
                    value={courseData.description} 
                    onChange={e => setCourseData({ ...courseData, description: e.target.value })} 
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', fontWeight: 700 }}>Course ID (Optional)</label>
                  <input 
                    type="text" 
                    className="input-control" 
                    placeholder="Auto-generated if left empty"
                    value={courseData.id} 
                    onChange={e => setCourseData({ ...courseData, id: e.target.value })} 
                  />
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: '1rem' }}>
                  <button type="button" className="btn" onClick={() => setCourseModal(false)} style={{ flex: 1, background: 'rgba(255,255,255,0.1)', color: '#fff', fontWeight: 800, border: 'none', borderRadius: '10px' }}>Cancel</button>
                  <button type="submit" className="btn" style={{ flex: 1, background: 'linear-gradient(135deg, #22c55e, #16a34a)', color: '#fff', fontWeight: 800, border: 'none', borderRadius: '10px' }}>Create Course</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ROSTER MODAL */}
      {rosterModal && selectedBatch && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', zIndex: 2300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '800px', background: '#161b22', border: '1px solid rgba(129, 140, 248, 0.4)', borderRadius: '20px', padding: '1.75rem', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
                <Users style={{ width: '20px', height: '20px', color: '#818cf8' }} /> Class Roster - {selectedBatch}
              </h3>
              <button 
                onClick={() => setRosterModal(false)}
                style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <X style={{ width: '20px', height: '20px' }} />
              </button>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', color: '#fff', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'left', background: 'rgba(0,0,0,0.3)' }}>
                    <th style={{ padding: '0.85rem' }}>Roll No</th>
                    <th style={{ padding: '0.85rem' }}>Student Name</th>
                    <th style={{ padding: '0.85rem' }}>Email</th>
                    <th style={{ padding: '0.85rem' }}>Attendance</th>
                    <th style={{ padding: '0.85rem' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {students.filter(s => s.gradeClass === selectedBatch).map((student, idx) => (
                    <tr key={student.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td style={{ padding: '0.85rem', fontWeight: 700, color: '#818cf8' }}>{idx + 1}</td>
                      <td style={{ padding: '0.85rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img src={student.avatar} alt={student.name} style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }} />
                        <span>{student.name}</span>
                      </td>
                      <td style={{ padding: '0.85rem', fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>{student.email}</td>
                      <td style={{ padding: '0.85rem', color: '#4ade80', fontWeight: 700 }}>{student.overallAttendance}%</td>
                      <td style={{ padding: '0.85rem' }}>
                        <span className={`badge ${student.riskLevel === 'Low Risk' ? 'badge-success' : student.riskLevel === 'Moderate Risk' ? 'badge-warning' : 'badge-danger'}`}>
                          {student.riskLevel}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '10px' }}>
              <button 
                onClick={() => setRosterModal(false)}
                style={{ flex: 1, background: '#6366f1', color: '#fff', fontWeight: 800, border: 'none', borderRadius: '10px', padding: '0.65rem', cursor: 'pointer' }}
              >
                Close
              </button>
              <button 
                style={{ flex: 1, background: 'rgba(129, 140, 248, 0.2)', color: '#818cf8', fontWeight: 800, border: '1px solid #6366f1', borderRadius: '10px', padding: '0.65rem', cursor: 'pointer' }}
              >
                Export Roster
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TIMETABLE MODAL */}
      {timetableModal && selectedBatch && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', zIndex: 2300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div className="glass-card" style={{ width: '100%', maxWidth: '900px', background: '#161b22', border: '1px solid rgba(129, 140, 248, 0.4)', borderRadius: '20px', padding: '1.75rem', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ color: '#fff', fontSize: '1.25rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
                <Calendar style={{ width: '20px', height: '20px', color: '#818cf8' }} /> Class Timetable - {selectedBatch}
              </h3>
              <button 
                onClick={() => setTimetableModal(false)}
                style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <X style={{ width: '20px', height: '20px' }} />
              </button>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', color: '#fff', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid rgba(129, 140, 248, 0.5)', textAlign: 'center', background: 'rgba(99, 102, 241, 0.15)' }}>
                    <th style={{ padding: '1rem', fontWeight: 800 }}>Time Slot</th>
                    <th style={{ padding: '1rem', fontWeight: 800 }}>Monday</th>
                    <th style={{ padding: '1rem', fontWeight: 800 }}>Tuesday</th>
                    <th style={{ padding: '1rem', fontWeight: 800 }}>Wednesday</th>
                    <th style={{ padding: '1rem', fontWeight: 800 }}>Thursday</th>
                    <th style={{ padding: '1rem', fontWeight: 800 }}>Friday</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { time: '09:00 AM - 10:00 AM', mon: 'Data Structures', tue: '-', wed: 'JAVA-201', thu: '-', fri: 'AI-401' },
                    { time: '10:00 AM - 11:00 AM', mon: 'JAVA-201', tue: 'Maths', wed: 'Lab Session', thu: 'DBMS-301', fri: '-' },
                    { time: '11:00 AM - 12:00 PM', mon: '-', tue: 'DBMS-301', wed: '-', thu: 'Web Dev', fri: 'Project' },
                    { time: '01:00 PM - 02:00 PM', mon: 'Lab', tue: '-', wed: 'Class Test', thu: '-', fri: 'Lab' },
                    { time: '02:00 PM - 03:00 PM', mon: '-', tue: 'Seminar', wed: 'AI Workshop', thu: 'JAVA-201', fri: '-' }
                  ].map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td style={{ padding: '1rem', fontWeight: 700, color: '#818cf8', borderRight: '1px solid rgba(255,255,255,0.1)' }}>{row.time}</td>
                      <td style={{ padding: '1rem', textAlign: 'center', background: row.mon !== '-' ? 'rgba(99, 102, 241, 0.1)' : 'transparent' }}>
                        {row.mon !== '-' ? (
                          <span style={{ background: '#6366f1', padding: '0.4rem 0.8rem', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 700 }}>{row.mon}</span>
                        ) : '-'}
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'center', background: row.tue !== '-' ? 'rgba(99, 102, 241, 0.1)' : 'transparent' }}>
                        {row.tue !== '-' ? (
                          <span style={{ background: '#6366f1', padding: '0.4rem 0.8rem', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 700 }}>{row.tue}</span>
                        ) : '-'}
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'center', background: row.wed !== '-' ? 'rgba(99, 102, 241, 0.1)' : 'transparent' }}>
                        {row.wed !== '-' ? (
                          <span style={{ background: '#6366f1', padding: '0.4rem 0.8rem', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 700 }}>{row.wed}</span>
                        ) : '-'}
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'center', background: row.thu !== '-' ? 'rgba(99, 102, 241, 0.1)' : 'transparent' }}>
                        {row.thu !== '-' ? (
                          <span style={{ background: '#6366f1', padding: '0.4rem 0.8rem', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 700 }}>{row.thu}</span>
                        ) : '-'}
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'center', background: row.fri !== '-' ? 'rgba(99, 102, 241, 0.1)' : 'transparent' }}>
                        {row.fri !== '-' ? (
                          <span style={{ background: '#6366f1', padding: '0.4rem 0.8rem', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 700 }}>{row.fri}</span>
                        ) : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '10px' }}>
              <button 
                onClick={() => setTimetableModal(false)}
                style={{ flex: 1, background: '#6366f1', color: '#fff', fontWeight: 800, border: 'none', borderRadius: '10px', padding: '0.65rem', cursor: 'pointer' }}
              >
                Close
              </button>
              <button 
                style={{ flex: 1, background: 'rgba(129, 140, 248, 0.2)', color: '#818cf8', fontWeight: 800, border: '1px solid #6366f1', borderRadius: '10px', padding: '0.65rem', cursor: 'pointer' }}
              >
                Print Timetable
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STAT MODALS */}
      {statsModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#1a1f36', borderRadius: '16px', width: '90%', maxWidth: '600px', maxHeight: '80vh', overflow: 'auto', border: '1px solid rgba(129, 140, 248, 0.3)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
            {/* Close Button */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', borderBottom: '1px solid rgba(129, 140, 248, 0.2)' }}>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fff', margin: 0 }}>
                {selectedStat === 'students' && '👥 Enrolled Students'}
                {selectedStat === 'batches' && '🏫 Active Class Batches'}
                {selectedStat === 'papers' && '📄 Pending Evaluations'}
                {selectedStat === 'attendance' && '📊 Attendance Overview'}
              </h2>
              <button 
                onClick={() => setStatsModal(false)}
                style={{ background: 'none', border: 'none', color: '#fff', fontSize: '1.5rem', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            {/* Modal Content */}
            <div style={{ padding: '1.5rem' }}>
              {selectedStat === 'students' && (
                <div>
                  <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '1rem' }}>Total enrolled students across all batches and courses</p>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                    {students && students.map((student) => (
                      <div key={student.id} style={{ background: 'rgba(129, 140, 248, 0.1)', borderRadius: '12px', padding: '1rem', border: '1px solid rgba(129, 140, 248, 0.2)' }}>
                        <img src={student.avatar || 'https://via.placeholder.com/50'} alt={student.name} style={{ width: '50px', height: '50px', borderRadius: '50%', marginBottom: '0.5rem', objectFit: 'cover' }} />
                        <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#fff' }}>{student.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>{student.gradeClass || 'Class TBD'}</div>
                        <div style={{ fontSize: '0.75rem', color: '#4ade80', marginTop: '0.5rem' }}>Att: {student.attendance}%</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ background: 'rgba(129, 140, 248, 0.15)', borderRadius: '10px', padding: '1rem', color: 'rgba(255,255,255,0.8)' }}>
                    <strong>Total:</strong> {students?.length || 0} Students | <strong>Avg Attendance:</strong> {students ? Math.round(students.reduce((sum, s) => sum + (s.attendance || 0), 0) / students.length) : 0}%
                  </div>
                </div>
              )}

              {selectedStat === 'batches' && (
                <div>
                  <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '1rem' }}>All active class batches under your faculty</p>
                  {['B.E. Biomedical / CSE', 'B.Tech CSE 3rd Year', 'AI & DS 2nd Year', 'ML & AI 1st Year'].map((batch, idx) => (
                    <div key={idx} style={{ background: 'rgba(129, 140, 248, 0.1)', borderRadius: '12px', padding: '1rem', marginBottom: '0.75rem', border: '1px solid rgba(129, 140, 248, 0.2)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#fff' }}>{batch}</div>
                        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>
                          {idx === 0 && '1 Student • 94% Avg Attendance'}
                          {idx === 1 && '1 Student • 72% Avg Attendance'}
                          {idx === 2 && '1 Student • 96% Avg Attendance'}
                          {idx === 3 && '2 Students • 85% Avg Attendance'}
                        </div>
                      </div>
                      <div style={{ fontSize: '0.85rem', color: '#4ade80', fontWeight: 700 }}>Active</div>
                    </div>
                  ))}
                </div>
              )}

              {selectedStat === 'papers' && (
                <div>
                  <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '1rem' }}>12 pending assignment/exam papers awaiting evaluation</p>
                  {[
                    { id: 1, course: 'JAVA-201', student: 'Srimathi S', type: 'Assignment', dueDate: '2026-08-18', priority: 'High' },
                    { id: 2, course: 'DS-202', student: 'Jordan Lee', type: 'Exam', dueDate: '2026-08-20', priority: 'Urgent' },
                    { id: 3, course: 'DBMS-301', student: 'Alex Morgan', type: 'Project', dueDate: '2026-08-22', priority: 'Medium' },
                    { id: 4, course: 'WEB-101', student: 'Srimathi S', type: 'Assignment', dueDate: '2026-08-19', priority: 'High' },
                    { id: 5, course: 'AI-401', student: 'Jordan Lee', type: 'Exam', dueDate: '2026-08-25', priority: 'Medium' },
                    { id: 6, course: 'BME-301', student: 'Alex Morgan', type: 'Assignment', dueDate: '2026-08-21', priority: 'High' }
                  ].map((paper) => (
                    <div key={paper.id} style={{ background: 'rgba(248, 113, 113, 0.1)', borderRadius: '10px', padding: '0.75rem', marginBottom: '0.5rem', border: '1px solid rgba(248, 113, 113, 0.2)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                        <div>
                          <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.9rem' }}>{paper.course} - {paper.type}</div>
                          <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>{paper.student}</div>
                        </div>
                        <div style={{ textAlign: 'right', fontSize: '0.75rem' }}>
                          <div style={{ color: paper.priority === 'Urgent' ? '#f87171' : paper.priority === 'High' ? '#fb923c' : '#4ade80' }}>
                            {paper.priority}
                          </div>
                          <div style={{ color: 'rgba(255,255,255,0.6)' }}>Due: {paper.dueDate}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {selectedStat === 'attendance' && (
                <div>
                  <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '1rem' }}>Class-wise attendance analytics</p>
                  {[
                    { batch: 'B.E. Biomedical / CSE', attendance: 94, students: 1, status: 'Excellent' },
                    { batch: 'B.Tech CSE 3rd Year', attendance: 72, students: 1, status: 'Fair' },
                    { batch: 'AI & DS 2nd Year', attendance: 96, students: 1, status: 'Excellent' },
                    { batch: 'ML & AI 1st Year', attendance: 85, students: 2, status: 'Good' }
                  ].map((batch, idx) => (
                    <div key={idx} style={{ background: 'rgba(129, 140, 248, 0.1)', borderRadius: '12px', padding: '1rem', marginBottom: '0.75rem', border: '1px solid rgba(129, 140, 248, 0.2)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                        <div>
                          <div style={{ fontWeight: 700, color: '#fff' }}>{batch.batch}</div>
                          <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>{batch.students} Student(s)</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '1.4rem', fontWeight: 900, color: batch.attendance >= 90 ? '#4ade80' : batch.attendance >= 75 ? '#fbbf24' : '#f87171' }}>
                            {batch.attendance}%
                          </div>
                          <div style={{ fontSize: '0.75rem', color: batch.attendance >= 90 ? '#4ade80' : batch.attendance >= 75 ? '#fbbf24' : '#f87171' }}>
                            {batch.status}
                          </div>
                        </div>
                      </div>
                      <div style={{ background: 'rgba(0,0,0,0.3)', height: '6px', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${batch.attendance}%`, background: batch.attendance >= 90 ? '#4ade80' : batch.attendance >= 75 ? '#fbbf24' : '#f87171' }}></div>
                      </div>
                    </div>
                  ))}
                  <div style={{ background: 'rgba(74, 222, 128, 0.15)', borderRadius: '10px', padding: '1rem', color: 'rgba(255,255,255,0.8)', marginTop: '1rem' }}>
                    <strong>Overall Average:</strong> 91.5% | <strong>Target:</strong> 85% | <strong>Status:</strong> ✓ On Track
                  </div>
                </div>
              )}
            </div>

            {/* Close Button */}
            <div style={{ padding: '1.5rem', borderTop: '1px solid rgba(129, 140, 248, 0.2)', display: 'flex', gap: '10px' }}>
              <button 
                onClick={() => setStatsModal(false)}
                style={{ flex: 1, background: '#6366f1', color: '#fff', fontWeight: 800, border: 'none', borderRadius: '10px', padding: '0.75rem', cursor: 'pointer' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
