import React, { useState, useEffect } from 'react';
import UnstopSidebar from './components/UnstopSidebar';
import AuthPage from './pages/AuthPage';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import AdminDashboard from './pages/AdminDashboard';
import CourseDetailsModal from './pages/CourseDetailsModal';
import AiAssistantModal from './components/AiAssistantModal';
import NotificationDrawer from './components/NotificationDrawer';
import AcademicReportModal from './components/AcademicReportModal';

import { initialStudents, initialTeachers, initialCourses, initialNotifications } from './data/mockData';
import { Bell, Sparkles, User, Search, ShieldCheck, Sun, Moon } from 'lucide-react';

export default function App() {
  // Authentication & Role State
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('edu_user');
    return saved ? JSON.parse(saved) : {
      name: 'Srimathi S',
      email: 'srimathi@bytebrigade.edu',
      role: 'student',
      id: 'STU-1001',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
    };
  });

  const [currentRole, setCurrentRole] = useState(() => currentUser?.role || 'student');
  const [isAuthPage, setIsAuthPage] = useState(true);

  // Active Navigation Tab
  const [activeTab, setActiveTab] = useState('dashboard');

  // Data Stores with localStorage fallback
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('edu_students');
    return saved ? JSON.parse(saved) : initialStudents;
  });

  const [teachers, setTeachers] = useState(() => {
    const saved = localStorage.getItem('edu_teachers');
    return saved ? JSON.parse(saved) : initialTeachers;
  });

  const [courses, setCourses] = useState(initialCourses);

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('edu_notifications');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  // Active Modals
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showAiModal, setShowAiModal] = useState(false);
  const [showNotificationDrawer, setShowNotificationDrawer] = useState(false);
  const [reportStudent, setReportStudent] = useState(null);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('edu_theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('edu_theme', theme);
  }, [theme]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('edu_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('edu_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('edu_teachers', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    localStorage.setItem('edu_courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('edu_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Login handler
  const handleLoginSuccess = (userPayload, role) => {
    setCurrentUser(userPayload);
    setCurrentRole(role);
    setIsAuthPage(false);
    setActiveTab('dashboard');

    if (role === 'student') {
      setStudents(prev => {
        const studentIndex = prev.findIndex(s => s.id === userPayload.id || s.email === userPayload.email);
        if (studentIndex >= 0) {
          const updated = [...prev];
          updated[studentIndex] = {
            ...updated[studentIndex],
            name: userPayload.name,
            email: userPayload.email,
            phone: userPayload.phone,
            college: userPayload.college,
            id: userPayload.id
          };
          return updated;
        } else {
          return [...prev, {
            id: userPayload.id,
            name: userPayload.name,
            email: userPayload.email,
            phone: userPayload.phone,
            avatar: userPayload.avatar,
            college: userPayload.college,
            gradeClass: "B.E. Biomedical / CSE",
            department: "Computer Science",
            year: "1st Year",
            semester: "Semester 1",
            gpa: 4.0,
            overallAttendance: 100,
            riskLevel: "Low Risk",
            bio: "Newly registered student account.",
            skills: ["Web Development"],
            achievements: ["Successfully Registered"],
            completedCoursesCount: 0,
            placementReadiness: "New Student",
            enrolledCourses: [], // Start empty as requested!
            subjectMarks: {},
            attendanceLog: [],
            assignments: []
          }];
        }
      });
    } else if (role === 'teacher') {
      setTeachers(prev => {
        const teacherIndex = prev.findIndex(t => t.id === userPayload.id || t.email === userPayload.email);
        if (teacherIndex >= 0) {
          const updated = [...prev];
          updated[teacherIndex] = {
            ...updated[teacherIndex],
            name: userPayload.name,
            email: userPayload.email,
            id: userPayload.id
          };
          return updated;
        } else {
          return [...prev, {
            id: userPayload.id,
            name: userPayload.name,
            email: userPayload.email,
            avatar: userPayload.avatar,
            department: "Computer Science & AI",
            assignedCourses: [],
            assignedClasses: [],
            experience: "New Faculty",
            officeHours: "By appointment"
          }];
        }
      });
    }
  };

  // Logout handler
  const handleLogout = () => {
    setIsAuthPage(true);
  };

  // Update single student
  const handleUpdateStudent = (updatedStudent) => {
    setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
  };

  // Teacher Batch Attendance handler (syncs live to student records)
  const handleMarkAttendanceBatch = (courseId, date, attendanceList) => {
    setStudents(prev => prev.map(student => {
      const match = attendanceList.find(a => a.id === student.id);
      if (match) {
        const newLog = [...student.attendanceLog, { date, subject: courseId, status: match.status }];
        const presentCount = newLog.filter(l => l.status === 'Present').length;
        const newOverall = Math.round((presentCount / newLog.length) * 100);
        return {
          ...student,
          overallAttendance: newOverall,
          attendanceLog: newLog
        };
      }
      return student;
    }));
  };

  // Teacher Notification Sender handler (syncs live to notifications drawer)
  const handleSendNotification = (notifPayload) => {
    const newNotif = {
      id: `NOTIF-${Date.now()}`,
      sender: notifPayload.sender,
      title: notifPayload.title,
      message: notifPayload.message,
      date: notifPayload.date,
      read: false,
      type: notifPayload.target === 'all' ? 'Teacher -> Class' : 'Teacher -> Student'
    };

    setNotifications(prev => [newNotif, ...prev]);
  };

  // Lesson Completion handler
  const handleCompleteLesson = (courseId, lessonId) => {
    setCourses(prev => prev.map(c => {
      if (c.id === courseId) {
        const updatedModules = c.modules.map(m => ({
          ...m,
          lessons: m.lessons.map(l => l.id === lessonId ? { ...l, completed: true } : l)
        }));
        return { ...c, modules: updatedModules, progress: Math.min(100, (c.progress || 60) + 10) };
      }
      return c;
    }));
  };

  // Teacher Add Course handler
  const handleAddCourse = (courseData) => {
    const newCourse = {
      id: courseData.id || `COURSE-${Date.now()}`,
      title: courseData.title,
      category: courseData.category,
      level: courseData.level,
      rating: 0,
      enrolledCount: courseData.enrolledCount || 0,
      instructor: activeTeacher?.name || 'Staff Member',
      duration: courseData.duration,
      schedule: courseData.schedule,
      thumbnail: courseData.thumbnail || 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600',
      description: courseData.description || '',
      progress: 0,
      completedLessons: 0,
      totalLessons: 0,
      modules: []
    };

    setCourses(prev => [newCourse, ...prev]);
    
    // Also update the teacher's assigned courses
    setTeachers(prev => prev.map(t => {
      if (t.id === currentUser.id) {
        return {
          ...t,
          assignedCourses: [...(t.assignedCourses || []), newCourse.id]
        };
      }
      return t;
    }));
  };

  const activeStudent = students.find(s => s.id === currentUser.id) || students[0];
  const activeTeacher = teachers.find(t => t.id === currentUser.id) || teachers[0];
  const unreadNotificationCount = notifications.filter(n => !n.read).length;

  if (isAuthPage) {
    return <AuthPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div style={{ minHeight: '100vh', color: 'var(--text-main)', fontFamily: 'Inter, system-ui, sans-serif' }}>
      
      {/* Fixed Unstop Left Vertical Sidebar */}
      <UnstopSidebar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentRole={currentRole}
        setCurrentRole={setCurrentRole}
        currentUser={currentUser}
        unreadNotificationCount={unreadNotificationCount}
        onOpenAiAssistant={() => setShowAiModal(true)}
        onOpenProfileModal={() => setActiveTab('profile')}
        onLogout={handleLogout}
      />

      {/* Main App Container shifted left to accommodate sidebar */}
      <div style={{ marginLeft: '76px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        
        {/* Top Bar Header */}
        <header style={{
          height: '70px',
          background: 'var(--bg-glass)',
          borderBottom: '1px solid var(--border-color)',
          padding: '0 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          backdropFilter: 'blur(10px)'
        }}>
          
          {/* Active Role Indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span className="badge" style={{
              background: currentRole === 'student' ? 'rgba(99, 102, 241, 0.15)' : currentRole === 'teacher' ? 'rgba(129, 140, 248, 0.15)' : 'rgba(56, 189, 248, 0.15)',
              color: currentRole === 'student' ? '#6366f1' : currentRole === 'teacher' ? '#818cf8' : '#38bdf8',
              border: 'none',
              padding: '0.4rem 0.85rem',
              fontWeight: 800,
              fontSize: '0.78rem'
            }}>
              ⚡ {currentRole.toUpperCase()} PORTAL
            </span>

            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              {currentUser?.college || "Kalaignarkarunanidhi Institute of Technology (KIT)"}
            </span>
          </div>

          {/* Right Top Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            
            {/* AI Assistant Pill */}
            <button
              onClick={() => setShowAiModal(true)}
              style={{
                background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(99, 102, 241, 0.2))',
                border: '1px solid rgba(168, 85, 247, 0.4)',
                color: '#c084fc',
                borderRadius: '20px',
                padding: '0.4rem 0.9rem',
                fontSize: '0.82rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer'
              }}
            >
              <Sparkles style={{ width: '16px', height: '16px' }} /> Launch AI Assistant
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')}
              style={{
                background: 'var(--bg-input)',
                border: '1px solid var(--border-color)',
                color: theme === 'dark' ? '#fbbf24' : '#6366f1',
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              {theme === 'dark' ? (
                <Sun style={{ width: '18px', height: '18px' }} />
              ) : (
                <Moon style={{ width: '18px', height: '18px' }} />
              )}
            </button>

            {/* Notification Bell Icon */}
            <button
              onClick={() => setShowNotificationDrawer(true)}
              style={{
                position: 'relative',
                background: 'var(--bg-input)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-main)',
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <Bell style={{ width: '18px', height: '18px' }} />
              {unreadNotificationCount > 0 && (
                <span style={{
                   position: 'absolute',
                   top: '-4px',
                   right: '-4px',
                   background: '#ef4444',
                   color: '#fff',
                   fontSize: '0.65rem',
                   fontWeight: 'bold',
                   width: '18px',
                   height: '18px',
                   borderRadius: '50%',
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center'
                }}>
                  {unreadNotificationCount}
                </span>
              )}
            </button>

            {/* Current User Badge */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--bg-input)', padding: '0.35rem 0.85rem', borderRadius: '50px', border: '1px solid var(--border-color)' }}>
              <img src={currentUser.avatar} alt="User" style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }} />
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>{currentUser.name}</span>
            </div>

            {currentUser?.role === 'admin' && (
              <button
                onClick={() => setIsAuthPage(true)}
                style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer' }}
              >
                Switch Account
              </button>
            )}
          </div>

        </header>

        {/* Content View Area based on Selected Role */}
        <main style={{ flex: 1, padding: '2rem', maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
          
          {currentRole === 'student' && (
            <StudentDashboard 
              student={activeStudent}
              courses={courses}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              onViewCourse={(c) => setSelectedCourse(c)}
              onUpdateStudent={handleUpdateStudent}
              onOpenAiAssistant={() => setShowAiModal(true)}
              onOpenReportModal={() => setReportStudent(activeStudent)}
            />
          )}

          {currentRole === 'teacher' && (
            <TeacherDashboard 
              teacher={activeTeacher}
              students={students}
              courses={courses}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              onSendNotification={handleSendNotification}
              onMarkAttendanceBatch={handleMarkAttendanceBatch}
              onAddCourse={handleAddCourse}
              onOpenAiAssistant={() => setShowAiModal(true)}
              onOpenReportModal={() => setReportStudent(students[0])}
            />
          )}

          {currentRole === 'admin' && (
            <AdminDashboard 
              students={students}
              teachers={teachers}
              courses={courses}
              onUpdateStudents={(s) => setStudents(s)}
              onUpdateTeachers={(t) => setTeachers(t)}
              onUpdateCourses={(c) => setCourses(c)}
              onOpenReportModal={(s) => setReportStudent(s)}
              setCurrentRole={setCurrentRole}
              setActiveTab={setActiveTab}
            />
          )}

        </main>
      </div>

      {/* Global Modals & Drawers */}
      {selectedCourse && (
        <CourseDetailsModal 
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
          onCompleteLesson={handleCompleteLesson}
        />
      )}

      {showAiModal && (
        <AiAssistantModal 
          role={currentRole}
          onClose={() => setShowAiModal(false)}
        />
      )}

      {showNotificationDrawer && (
        <NotificationDrawer 
          notifications={notifications}
          onClose={() => setShowNotificationDrawer(false)}
          onMarkAsRead={(id) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))}
          onClearAll={() => setNotifications([])}
        />
      )}

      {reportStudent && (
        <AcademicReportModal 
          student={reportStudent}
          onClose={() => setReportStudent(null)}
        />
      )}

    </div>
  );
}
