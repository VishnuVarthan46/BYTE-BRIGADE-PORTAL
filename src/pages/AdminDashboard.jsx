import React, { useState } from 'react';
import { 
  Shield, 
  Users, 
  BookOpen, 
  Award, 
  TrendingUp, 
  AlertTriangle, 
  Plus, 
  Trash2, 
  Edit3, 
  Printer, 
  BrainCircuit, 
  BarChart2, 
  FileText,
  CheckCircle,
  Search
} from 'lucide-react';
import { calculateStudentMetrics, calculateRiskLevel } from '../services/aiEngine';

export default function AdminDashboard({ 
  students, 
  teachers, 
  courses, 
  onUpdateStudents, 
  onUpdateTeachers, 
  onUpdateCourses, 
  onOpenReportModal,
  setCurrentRole,
  setActiveTab
}) {
  const [activeSubTab, setActiveSubTab] = useState('overview');
  
  // Search state for tables
  const [searchStudent, setSearchStudent] = useState('');
  
  // Modals for creation
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [newStudentData, setNewStudentData] = useState({ name: '', email: '', gradeClass: '10-A', gpa: 3.5 });

  const [showAddTeacher, setShowAddTeacher] = useState(false);
  const [newTeacherData, setNewTeacherData] = useState({ name: '', department: 'Computer Science', email: '', experience: '5 Years' });

  const [showAddCourse, setShowAddCourse] = useState(false);
  const [newCourseData, setNewCourseData] = useState({ id: 'CS-202', title: '', category: 'Computer Science', instructor: 'Prof. Sarah Jenkins', price: '$299' });

  // Add Student Handler
  const handleAddStudent = (e) => {
    e.preventDefault();
    if (!newStudentData.name || !newStudentData.email) return;

    const newStu = {
      id: `STU-${Math.floor(1000 + Math.random() * 9000)}`,
      name: newStudentData.name,
      email: newStudentData.email,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200",
      gradeClass: newStudentData.gradeClass,
      gpa: Number(newStudentData.gpa),
      overallAttendance: 90,
      riskLevel: "Low Risk",
      enrolledCourses: ["CS-101", "MATH-201"],
      subjectMarks: {
        "CS-101": { midterm: 80, assignmentAvg: 85, finalExam: 82, overall: 82 },
        "MATH-201": { midterm: 78, assignmentAvg: 80, finalExam: 76, overall: 78 }
      },
      attendanceLog: [],
      assignments: []
    };

    onUpdateStudents([...students, newStu]);
    setShowAddStudent(false);
    setNewStudentData({ name: '', email: '', gradeClass: '10-A', gpa: 3.5 });
  };

  // Add Teacher Handler
  const handleAddTeacher = (e) => {
    e.preventDefault();
    if (!newTeacherData.name || !newTeacherData.email) return;

    const newTeach = {
      id: `TCH-${Math.floor(200 + Math.random() * 800)}`,
      name: newTeacherData.name,
      department: newTeacherData.department,
      email: newTeacherData.email,
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
      assignedCourses: ["CS-101"],
      assignedClasses: ["10-A"],
      experience: newTeacherData.experience,
      officeHours: "Mon & Wed 3:00 PM"
    };

    onUpdateTeachers([...teachers, newTeach]);
    setShowAddTeacher(false);
    setNewTeacherData({ name: '', department: 'Computer Science', email: '', experience: '5 Years' });
  };

  // Add Course Handler
  const handleAddCourse = (e) => {
    e.preventDefault();
    if (!newCourseData.title) return;

    const newC = {
      id: newCourseData.id || `CRS-${Date.now().toString().slice(-3)}`,
      title: newCourseData.title,
      category: newCourseData.category,
      level: "Intermediate",
      rating: 4.8,
      reviewsCount: 12,
      enrolledCount: 15,
      instructor: newCourseData.instructor,
      duration: "10 Weeks",
      schedule: "Tue & Thu 02:00 PM",
      price: newCourseData.price,
      thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600",
      description: "Advanced curriculum created by institution faculty.",
      syllabus: ["Week 1: Core Principles", "Week 2: Applied Projects"]
    };

    onUpdateCourses([...courses, newC]);
    setShowAddCourse(false);
    setNewCourseData({ id: 'CS-202', title: '', category: 'Computer Science', instructor: 'Prof. Sarah Jenkins', price: '$299' });
  };

  // Remove Student
  const handleRemoveStudent = (id) => {
    if (confirm("Are you sure you want to remove this student record from the portal?")) {
      onUpdateStudents(students.filter(s => s.id !== id));
    }
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchStudent.toLowerCase()) ||
    s.id.toLowerCase().includes(searchStudent.toLowerCase()) ||
    s.gradeClass.toLowerCase().includes(searchStudent.toLowerCase())
  );

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Admin Profile Header */}
      <div className="glass-card" style={{
        background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.95))',
        border: '1px solid rgba(168, 85, 247, 0.3)',
        padding: '1.75rem',
        borderRadius: '20px'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <div style={{
              width: '74px',
              height: '74px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #a855f7, #6366f1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              boxShadow: '0 0 20px rgba(168,85,247,0.4)'
            }}>
              <Shield style={{ width: '36px', height: '36px' }} />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                <h2 style={{ fontSize: '1.8rem', color: 'var(--text-main)' }}>Institutional Administration</h2>
                <span className="badge badge-primary">Master Control</span>
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                System Director: <strong style={{ color: 'var(--text-main)' }}>Dr. Robert Vance</strong> • Campus Central Node
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn btn-primary" onClick={() => setShowAddStudent(true)}>
              <Plus style={{ width: '16px', height: '16px' }} /> Register Student
            </button>
            <button className="btn btn-secondary" onClick={() => setShowAddCourse(true)}>
              <Plus style={{ width: '16px', height: '16px' }} /> Create Course
            </button>
          </div>
        </div>

        {/* System Metric Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem',
          marginTop: '1.5rem',
          borderTop: '1px solid var(--border-color)',
          paddingTop: '1.25rem'
        }}>
          <div style={{ background: 'rgba(15, 23, 42, 0.4)', padding: '0.85rem 1rem', borderRadius: '12px' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Total Registered Students</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-main)' }}>{students.length}</div>
          </div>

          <div style={{ background: 'rgba(15, 23, 42, 0.4)', padding: '0.85rem 1rem', borderRadius: '12px' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Active Faculty</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#c084fc' }}>{teachers.length}</div>
          </div>

          <div style={{ background: 'rgba(15, 23, 42, 0.4)', padding: '0.85rem 1rem', borderRadius: '12px' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Accredited Courses</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary)' }}>{courses.length}</div>
          </div>

          <div style={{ background: 'rgba(15, 23, 42, 0.4)', padding: '0.85rem 1rem', borderRadius: '12px' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>AI System Diagnostics</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#34d399' }}>Healthy (100%)</div>
          </div>
        </div>
      </div>

      {/* Admin Sub Tabs */}
      <div className="nav-tabs">
        <button className={`tab-btn ${activeSubTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveSubTab('overview')}>
          Analytics & AI Monitoring
        </button>
        <button className={`tab-btn ${activeSubTab === 'students' ? 'active' : ''}`} onClick={() => setActiveSubTab('students')}>
          Manage Students ({students.length})
        </button>
        <button className={`tab-btn ${activeSubTab === 'teachers' ? 'active' : ''}`} onClick={() => setActiveSubTab('teachers')}>
          Manage Teachers ({teachers.length})
        </button>
        <button className={`tab-btn ${activeSubTab === 'courses' ? 'active' : ''}`} onClick={() => setActiveSubTab('courses')}>
          Manage Courses ({courses.length})
        </button>
      </div>

      {/* SUB TAB 1: ANALYTICS & AI MONITORING */}
      {activeSubTab === 'overview' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {/* Academic Performance Distribution */}
            <div className="glass-card">
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BarChart2 style={{ width: '20px', height: '20px', color: 'var(--primary)' }} /> Grade Distribution Analysis
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <div style={{ display: 'flex', justifyBetween: 'space-between', fontSize: '0.85rem', marginBottom: '4px' }}>
                    <span>Honor Roll (GPA &gt; 3.5)</span>
                    <strong style={{ color: '#34d399' }}>65%</strong>
                  </div>
                  <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: '65%', background: '#34d399' }} /></div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyBetween: 'space-between', fontSize: '0.85rem', marginBottom: '4px' }}>
                    <span>Satisfactory Standing (GPA 2.8 - 3.5)</span>
                    <strong style={{ color: '#818cf8' }}>25%</strong>
                  </div>
                  <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: '25%', background: '#818cf8' }} /></div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyBetween: 'space-between', fontSize: '0.85rem', marginBottom: '4px' }}>
                    <span>Academic Warning / At Risk</span>
                    <strong style={{ color: '#f87171' }}>10%</strong>
                  </div>
                  <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: '10%', background: '#f87171' }} /></div>
                </div>
              </div>
            </div>

            {/* AI Engine Status & Diagnostics */}
            <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.12), rgba(168, 85, 247, 0.12))' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <BrainCircuit style={{ width: '20px', height: '20px', color: '#c084fc' }} /> AI Engine Diagnostics
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.88rem' }}>
                <div style={{ background: 'rgba(15,23,42,0.6)', padding: '0.75rem', borderRadius: '10px' }}>
                  <div style={{ color: 'var(--text-main)', fontWeight: 600 }}>Student Risk Evaluator: Operational</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Scanning student records every 15 mins for attendance drop triggers.</div>
                </div>

                <div style={{ background: 'rgba(15,23,42,0.6)', padding: '0.75rem', borderRadius: '10px' }}>
                  <div style={{ color: 'var(--text-main)', fontWeight: 600 }}>Automated Feedback Generator: Active</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Assisting teachers with code review & assignment feedback.</div>
                </div>
              </div>
            </div>

            {/* Live Portal Evaluation Hub */}
            <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.12), rgba(99, 102, 241, 0.12))', border: '1px solid rgba(56, 189, 248, 0.3)' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Users style={{ width: '20px', height: '20px', color: '#38bdf8' }} /> Live Portal Evaluation Hub
              </h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.4 }}>
                As an Administrator, you can switch screens to evaluate the student or teacher portal experiences. Use the avatar sidebar menu or header back link to return here.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <button 
                  onClick={() => { setCurrentRole && setCurrentRole('student'); setActiveTab && setActiveTab('dashboard'); }}
                  className="btn btn-sm"
                  style={{ background: 'linear-gradient(135deg, #3b82f6, #6366f1)', color: '#fff', border: 'none', borderRadius: '8px', padding: '0.55rem', fontWeight: 700, cursor: 'pointer' }}
                >
                  ✓ Evaluate Student Dashboard
                </button>
                <button 
                  onClick={() => { setCurrentRole && setCurrentRole('teacher'); setActiveTab && setActiveTab('dashboard'); }}
                  className="btn btn-sm"
                  style={{ background: 'linear-gradient(135deg, #818cf8, #6366f1)', color: '#fff', border: 'none', borderRadius: '8px', padding: '0.55rem', fontWeight: 700, cursor: 'pointer' }}
                >
                  ✓ Evaluate Teacher Dashboard
                </button>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* SUB TAB 2: MANAGE STUDENTS */}
      {activeSubTab === 'students' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyBetween: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <div style={{ position: 'relative', width: '280px' }}>
              <Search style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px', color: 'var(--text-muted)' }} />
              <input type="text" placeholder="Search student name or ID..." className="input-control" style={{ paddingLeft: '36px' }} value={searchStudent} onChange={e => setSearchStudent(e.target.value)} />
            </div>

            <button className="btn btn-primary btn-sm" onClick={() => setShowAddStudent(true)}>
              <Plus style={{ width: '16px', height: '16px' }} /> Register New Student
            </button>
          </div>

          {/* Add Student Modal */}
          {showAddStudent && (
            <div className="modal-overlay animate-fade-in" onClick={() => setShowAddStudent(false)}>
              <div className="modal-content" onClick={e => e.stopPropagation()} style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Register New Student</h3>
                <form onSubmit={handleAddStudent}>
                  <div className="form-group">
                    <label>Student Full Name *</label>
                    <input type="text" className="input-control" placeholder="e.g. Jordan Lee" required value={newStudentData.name} onChange={e => setNewStudentData({ ...newStudentData, name: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input type="email" className="input-control" placeholder="jordan@eduportal.com" required value={newStudentData.email} onChange={e => setNewStudentData({ ...newStudentData, email: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Class Grade</label>
                    <select className="input-control" value={newStudentData.gradeClass} onChange={e => setNewStudentData({ ...newStudentData, gradeClass: e.target.value })}>
                      <option value="10-A">Class 10-A</option>
                      <option value="10-B">Class 10-B</option>
                    </select>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                    <button type="button" className="btn btn-secondary" onClick={() => setShowAddStudent(false)}>Cancel</button>
                    <button type="submit" className="btn btn-primary">Save Student</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Student Management Table */}
          <div className="glass-card" style={{ padding: '1rem' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border-color)', color: 'var(--text-muted)' }}>
                    <th style={{ padding: '0.75rem' }}>Student Name</th>
                    <th style={{ padding: '0.75rem' }}>ID</th>
                    <th style={{ padding: '0.75rem' }}>Class</th>
                    <th style={{ padding: '0.75rem' }}>GPA</th>
                    <th style={{ padding: '0.75rem' }}>Attendance</th>
                    <th style={{ padding: '0.75rem' }}>Risk Status</th>
                    <th style={{ padding: '0.75rem' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map(s => {
                    const metrics = calculateStudentMetrics(s);
                    const risk = calculateRiskLevel(s);

                    return (
                      <tr key={s.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                        <td style={{ padding: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <img src={s.avatar} alt={s.name} style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
                          {s.name}
                        </td>
                        <td style={{ padding: '0.75rem' }}>{s.id}</td>
                        <td style={{ padding: '0.75rem' }}>{s.gradeClass}</td>
                        <td style={{ padding: '0.75rem', fontWeight: 'bold' }}>{s.gpa}</td>
                        <td style={{ padding: '0.75rem' }}>{metrics.attendanceRate}%</td>
                        <td style={{ padding: '0.75rem' }}>
                          <span className={`badge ${risk === 'Low Risk' ? 'badge-low-risk' : risk === 'Moderate Risk' ? 'badge-mod-risk' : 'badge-high-risk'}`}>
                            {risk}
                          </span>
                        </td>
                        <td style={{ padding: '0.75rem' }}>
                          <div style={{ display: 'flex', gap: '6px' }}>
                            <button className="btn btn-secondary btn-sm" onClick={() => onOpenReportModal(s)}>
                              <Printer style={{ width: '12px', height: '12px' }} /> Report
                            </button>
                            <button className="btn btn-danger btn-sm" onClick={() => handleRemoveStudent(s.id)}>
                              <Trash2 style={{ width: '12px', height: '12px' }} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SUB TAB 3: MANAGE TEACHERS */}
      {activeSubTab === 'teachers' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', justifyBetween: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.3rem' }}>Faculty & Instructor Directory</h3>
            <button className="btn btn-primary btn-sm" onClick={() => setShowAddTeacher(true)}>
              <Plus style={{ width: '16px', height: '16px' }} /> Add Faculty Member
            </button>
          </div>

          {/* Add Teacher Modal */}
          {showAddTeacher && (
            <div className="modal-overlay animate-fade-in" onClick={() => setShowAddTeacher(false)}>
              <div className="modal-content" onClick={e => e.stopPropagation()} style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Add Faculty Member</h3>
                <form onSubmit={handleAddTeacher}>
                  <div className="form-group">
                    <label>Professor Name *</label>
                    <input type="text" className="input-control" placeholder="e.g. Dr. Alan Turing" required value={newTeacherData.name} onChange={e => setNewTeacherData({ ...newTeacherData, name: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Department</label>
                    <input type="text" className="input-control" placeholder="e.g. Artificial Intelligence" required value={newTeacherData.department} onChange={e => setNewTeacherData({ ...newTeacherData, department: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Email *</label>
                    <input type="email" className="input-control" required value={newTeacherData.email} onChange={e => setNewTeacherData({ ...newTeacherData, email: e.target.value })} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                    <button type="button" className="btn btn-secondary" onClick={() => setShowAddTeacher(false)}>Cancel</button>
                    <button type="submit" className="btn btn-primary">Save Faculty</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {teachers.map(t => (
              <div key={t.id} className="glass-card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <img src={t.avatar} alt={t.name} style={{ width: '64px', height: '64px', borderRadius: '50%', border: '2px solid var(--primary)' }} />
                <div>
                  <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)' }}>{t.name}</h4>
                  <div style={{ fontSize: '0.82rem', color: 'var(--primary)', fontWeight: 600 }}>{t.department}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>Email: {t.email}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB TAB 4: MANAGE COURSES */}
      {activeSubTab === 'courses' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', justifyBetween: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.3rem' }}>Course Catalog Management</h3>
            <button className="btn btn-primary btn-sm" onClick={() => setShowAddCourse(true)}>
              <Plus style={{ width: '16px', height: '16px' }} /> Create New Course
            </button>
          </div>

          {/* Add Course Modal */}
          {showAddCourse && (
            <div className="modal-overlay animate-fade-in" onClick={() => setShowAddCourse(false)}>
              <div className="modal-content" onClick={e => e.stopPropagation()} style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Create Course Module</h3>
                <form onSubmit={handleAddCourse}>
                  <div className="form-group">
                    <label>Course Title *</label>
                    <input type="text" className="input-control" placeholder="e.g. Deep Learning Architectures" required value={newCourseData.title} onChange={e => setNewCourseData({ ...newCourseData, title: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <select className="input-control" value={newCourseData.category} onChange={e => setNewCourseData({ ...newCourseData, category: e.target.value })}>
                      <option value="Computer Science">Computer Science</option>
                      <option value="Mathematics">Mathematics</option>
                      <option value="Physics">Physics</option>
                      <option value="Chemistry">Chemistry</option>
                    </select>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
                    <button type="button" className="btn btn-secondary" onClick={() => setShowAddCourse(false)}>Cancel</button>
                    <button type="submit" className="btn btn-primary">Create Course</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {courses.map(c => (
              <div key={c.id} className="glass-card">
                <div style={{ display: 'flex', justifyBetween: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span className="badge badge-primary">{c.category}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>ID: {c.id}</span>
                </div>
                <h4 style={{ fontSize: '1.15rem', color: 'var(--text-main)', marginBottom: '0.5rem' }}>{c.title}</h4>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Instructor: {c.instructor} • Duration: {c.duration}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
