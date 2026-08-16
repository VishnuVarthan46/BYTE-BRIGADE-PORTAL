import React, { useState } from 'react';
import { UserCheck, Search, GraduationCap, Shield, ArrowRight, Lock, Mail, User, Phone, IdCard, CheckCircle2 } from 'lucide-react';
import { studentService } from '../services/studentService';

export default function AuthPage({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [selectedRole, setSelectedRole] = useState('student');

  const [formData, setFormData] = useState({
    name: 'Srimathi S',
    email: 'srimathi@bytebrigade.edu',
    password: 'password123',
    confirmPassword: 'password123',
    phone: '+91 99655 90056',
    idNumber: 'STU-1001',
    role: 'student',
    college: 'Kalaignarkarunanidhi Institute of Technology (KIT), Coimbatore'
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setFormData(prev => ({ ...prev, role: role }));
    if (role === 'student' || role === 'teacher') {
      setIsLogin(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!isLogin && formData.password !== formData.confirmPassword) {
      setErrorMsg('Passwords do not match. Please re-enter.');
      return;
    }

    if (!formData.email || !formData.password) {
      setErrorMsg('Please fill in all required credentials.');
      return;
    }

    // Generate a unique ID if registering
    const finalId = isLogin 
      ? (formData.idNumber || (selectedRole === 'student' ? 'STU-1001' : selectedRole === 'teacher' ? 'TCH-201' : 'ADM-999'))
      : (selectedRole === 'student' ? `STU-${Math.floor(1000 + Math.random() * 9000)}` : selectedRole === 'teacher' ? `TCH-${Math.floor(200 + Math.random() * 800)}` : `ADM-${Math.floor(800 + Math.random() * 200)}`);

    // Authenticate user and redirect to appropriate portal based on role
    const userPayload = {
      name: formData.name || (selectedRole === 'student' ? 'Srimathi S' : 'Dr. Marcus'),
      email: formData.email,
      phone: formData.phone || '+91 99655 90056',
      id: finalId,
      role: selectedRole,
      college: formData.college || 'Kalaignarkarunanidhi Institute of Technology (KIT), Coimbatore',
      avatar: selectedRole === 'teacher' 
        ? "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"
        : selectedRole === 'admin'
        ? "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
        : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
    };

    // If registering as student, save to MongoDB
    if (!isLogin && selectedRole === 'student') {
      setIsSubmitting(true);
      try {
        const studentData = {
          name: userPayload.name,
          email: userPayload.email,
          phone: userPayload.phone,
          studentId: finalId,
          department: formData.college,
          semester: 1,
          overallAttendance: 85,
          subjectMarks: {},
          assignments: [],
          attendanceLog: []
        };
        
        const response = await studentService.registerStudent(studentData);
        console.log('✓ Student registered successfully:', response);
        
        // Include the saved MongoDB ID
        userPayload._id = response._id;
      } catch (error) {
        console.error('✗ Error registering student:', error);
        setErrorMsg('Failed to register student. Please check if MongoDB is running at localhost:27017');
        setIsSubmitting(false);
        return;
      }
      setIsSubmitting(false);
    }

    onLoginSuccess(userPayload, selectedRole);
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      background: 'url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUUofkeFlQOU06YoC6h_-dTF4blMOZHKL6okT8FiZzUw&s=10") center/cover no-repeat',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem 1rem',
      fontFamily: 'Inter, system-ui, sans-serif'
    }}>
      
      {/* Outer Card Container styled like Unstop Reference Screenshot but in Light Glassmorphic Theme */}
      <div style={{
        width: '100%',
        maxWidth: '1080px',
        background: 'rgba(255, 255, 255, 0.85)',
        borderRadius: '28px',
        border: '1px solid rgba(255, 255, 255, 0.4)',
        boxShadow: '0 30px 60px rgba(0, 0, 0, 0.15)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
        overflow: 'hidden'
      }}>
        
        {/* Left Side: Frosted Light Wash Panel */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.35)',
          padding: '3rem 2.5rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          color: '#1f2937',
          position: 'relative',
          overflow: 'hidden',
          borderRight: '1px solid rgba(0, 0, 0, 0.08)'
        }}>
          <div>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 900, lineHeight: 1.15, color: '#111827', marginBottom: '1rem', marginTop: '1rem' }}>
              Practice, Learn & Achieve Excellence
            </h2>
            <p style={{ fontSize: '1rem', fontWeight: 600, color: '#4b5563', lineHeight: 1.5 }}>
              Join the next-generation AI-powered Education & Academic Diagnostic Portal for Students, Mentors & Administrators.
            </p>
          </div>

          {/* Central Feature Badges without the old logos */}
          <div style={{ margin: '3rem 0', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{
              background: 'rgba(255, 255, 255, 0.85)',
              padding: '0.85rem 1.25rem',
              borderRadius: '16px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.04)',
              border: '1px solid rgba(0,0,0,0.06)',
              fontSize: '0.9rem',
              fontWeight: 800,
              color: '#2563eb',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <CheckCircle2 style={{ width: '18px', height: '18px', color: '#2563eb' }} /> 5-Day Interview Prep Course
            </div>
            <div style={{
              background: 'rgba(255, 255, 255, 0.85)',
              padding: '0.85rem 1.25rem',
              borderRadius: '16px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.04)',
              border: '1px solid rgba(0,0,0,0.06)',
              fontSize: '0.9rem',
              fontWeight: 800,
              color: '#4f46e5',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <CheckCircle2 style={{ width: '18px', height: '18px', color: '#4f46e5' }} /> 100-Day AI Coding Challenge
            </div>
          </div>

          {/* Bottom Footer Quote banner */}
          <div style={{ 
            background: 'rgba(59, 130, 246, 0.08)', 
            border: '1px solid rgba(59, 130, 246, 0.15)', 
            color: '#2563eb', 
            padding: '0.85rem 1.2rem', 
            borderRadius: '16px', 
            fontSize: '0.85rem', 
            fontWeight: 700, 
            textAlign: 'center' 
          }}>
            ⚡ Practice easy to complex problems • Automated AI Performance Analytics
          </div>
        </div>

        {/* Right Side: Account Type Selector & Auth Form */}
        <div style={{
          padding: '3rem 2.5rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          background: 'rgba(255, 255, 255, 0.4)'
        }}>
          
          {/* Header & Toggle */}
          <div style={{ marginBottom: '1.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#111827' }}>
                {isLogin ? 'Sign In to Portal' : 'Identify Your Account Type'}
              </h3>

              <button 
                type="button" 
                onClick={() => setIsLogin(!isLogin)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#2563eb',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  textDecoration: 'underline'
                }}
              >
                {isLogin ? 'Need an account? Register' : 'Existing user? Log In'}
              </button>
            </div>
            <p style={{ color: '#4b5563', fontSize: '0.88rem' }}>
              Select your role to access your personalized student, teacher, or administrator portal.
            </p>
          </div>

          {/* Role Selection Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', marginBottom: '1.75rem' }}>
            
            {/* Candidate / Student */}
            <div 
              onClick={() => handleRoleSelect('student')}
              style={{
                background: selectedRole === 'student' ? 'rgba(59, 130, 246, 0.08)' : 'rgba(0, 0, 0, 0.02)',
                border: selectedRole === 'student' ? '2px solid #2563eb' : '1px solid rgba(0, 0, 0, 0.08)',
                padding: '0.85rem',
                borderRadius: '16px',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <div style={{ 
                  background: selectedRole === 'student' ? '#2563eb' : 'rgba(0, 0, 0, 0.06)', 
                  padding: '6px', 
                  borderRadius: '8px', 
                  color: selectedRole === 'student' ? '#fff' : '#4b5563' 
                }}>
                  <GraduationCap style={{ width: '16px', height: '16px' }} />
                </div>
                <strong style={{ color: selectedRole === 'student' ? '#1d4ed8' : '#1f2937', fontSize: '0.85rem' }}>I'm a Candidate</strong>
              </div>
              <div style={{ fontSize: '0.7rem', color: selectedRole === 'student' ? '#2563eb' : '#6b7280', lineHeight: 1.3 }}>
                Compete, learn, submit assignments & track CGPA.
              </div>
            </div>

            {/* Mentor / Teacher */}
            <div 
              onClick={() => handleRoleSelect('teacher')}
              style={{
                background: selectedRole === 'teacher' ? 'rgba(99, 102, 241, 0.08)' : 'rgba(0, 0, 0, 0.02)',
                border: selectedRole === 'teacher' ? '2px solid #6366f1' : '1px solid rgba(0, 0, 0, 0.08)',
                padding: '0.85rem',
                borderRadius: '16px',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <div style={{ 
                  background: selectedRole === 'teacher' ? '#6366f1' : 'rgba(0, 0, 0, 0.06)', 
                  padding: '6px', 
                  borderRadius: '8px', 
                  color: selectedRole === 'teacher' ? '#fff' : '#4b5563' 
                }}>
                  <UserCheck style={{ width: '16px', height: '16px' }} />
                </div>
                <strong style={{ color: selectedRole === 'teacher' ? '#4338ca' : '#1f2937', fontSize: '0.85rem' }}>I'm a Mentor</strong>
              </div>
              <div style={{ fontSize: '0.7rem', color: selectedRole === 'teacher' ? '#4f46e5' : '#6b7280', lineHeight: 1.3 }}>
                Batch attendance, mark assignments & host classes.
              </div>
            </div>

            {/* Admin */}
            <div 
              onClick={() => handleRoleSelect('admin')}
              style={{
                background: selectedRole === 'admin' ? 'rgba(168, 85, 247, 0.08)' : 'rgba(0, 0, 0, 0.02)',
                border: selectedRole === 'admin' ? '2px solid #a855f7' : '1px solid rgba(0, 0, 0, 0.08)',
                padding: '0.85rem',
                borderRadius: '16px',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <div style={{ 
                  background: selectedRole === 'admin' ? '#a855f7' : 'rgba(0, 0, 0, 0.06)', 
                  padding: '6px', 
                  borderRadius: '8px', 
                  color: selectedRole === 'admin' ? '#fff' : '#4b5563'
                }}>
                  <Shield style={{ width: '16px', height: '16px' }} />
                </div>
                <strong style={{ color: selectedRole === 'admin' ? '#7e22ce' : '#1f2937', fontSize: '0.85rem' }}>Administrator</strong>
              </div>
              <div style={{ fontSize: '0.7rem', color: selectedRole === 'admin' ? '#9333ea' : '#6b7280', lineHeight: 1.3 }}>
                System control, course creation & progress reports.
              </div>
            </div>

          </div>

          {/* Form Credentials */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            
            {errorMsg && (
              <div style={{ background: 'rgba(239, 68, 68, 0.08)', border: '1px solid #ef4444', color: '#b91c1c', padding: '0.75rem', borderRadius: '10px', fontSize: '0.85rem' }}>
                ⚠️ {errorMsg}
              </div>
            )}

            {!isLogin && (
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label style={{ color: '#374151', fontSize: '0.82rem', marginBottom: '4px', display: 'block' }}>Full Name *</label>
                <div style={{ position: 'relative' }}>
                  <User style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px', color: 'rgba(0,0,0,0.4)' }} />
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. Srimathi S"
                    className="input-control" 
                    style={{ paddingLeft: '38px', background: '#ffffff', color: '#1f2937', borderColor: 'rgba(0,0,0,0.15)' }}
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>
            )}

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label style={{ color: '#374151', fontSize: '0.82rem', marginBottom: '4px', display: 'block' }}>Email Address *</label>
              <div style={{ position: 'relative' }}>
                <Mail style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px', color: 'rgba(0,0,0,0.4)' }} />
                <input 
                  type="email" 
                  required 
                  placeholder="srimathi@bytebrigade.edu"
                  className="input-control" 
                  style={{ paddingLeft: '38px', background: '#ffffff', color: '#1f2937', borderColor: 'rgba(0,0,0,0.15)' }}
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: isLogin ? '1fr' : '1fr 1fr', gap: '0.85rem' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label style={{ color: '#374151', fontSize: '0.82rem', marginBottom: '4px', display: 'block' }}>Password *</label>
                <div style={{ position: 'relative' }}>
                  <Lock style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px', color: 'rgba(0,0,0,0.4)' }} />
                  <input 
                    type="password" 
                    required 
                    placeholder="••••••••"
                    className="input-control" 
                    style={{ paddingLeft: '38px', background: '#ffffff', color: '#1f2937', borderColor: 'rgba(0,0,0,0.15)' }}
                    value={formData.password}
                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                  />
                </div>
              </div>

              {!isLogin && (
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label style={{ color: '#374151', fontSize: '0.82rem', marginBottom: '4px', display: 'block' }}>Confirm Password *</label>
                  <div style={{ position: 'relative' }}>
                    <Lock style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px', color: 'rgba(0,0,0,0.4)' }} />
                    <input 
                      type="password" 
                      required 
                      placeholder="••••••••"
                      className="input-control" 
                      style={{ paddingLeft: '38px', background: '#ffffff', color: '#1f2937', borderColor: 'rgba(0,0,0,0.15)' }}
                      value={formData.confirmPassword}
                      onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                    />
                  </div>
                </div>
              )}
            </div>

            {!isLogin && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label style={{ color: '#374151', fontSize: '0.82rem', marginBottom: '4px', display: 'block' }}>Phone Number</label>
                  <div style={{ position: 'relative' }}>
                    <Phone style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px', color: 'rgba(0,0,0,0.4)' }} />
                    <input 
                      type="text" 
                      placeholder="+91 99655 90056"
                      className="input-control" 
                      style={{ paddingLeft: '38px', background: '#ffffff', color: '#1f2937', borderColor: 'rgba(0,0,0,0.15)' }}
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label style={{ color: '#374151', fontSize: '0.82rem', marginBottom: '4px', display: 'block' }}>Student / Employee ID</label>
                  <div style={{ position: 'relative' }}>
                    <IdCard style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px', color: 'rgba(0,0,0,0.4)' }} />
                    <input 
                      type="text" 
                      placeholder="STU-1001"
                      className="input-control" 
                      style={{ paddingLeft: '38px', background: '#ffffff', color: '#1f2937', borderColor: 'rgba(0,0,0,0.15)' }}
                      value={formData.idNumber}
                      onChange={e => setFormData({ ...formData, idNumber: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            )}

            {!isLogin && (
              <div className="form-group" style={{ marginTop: '0.85rem', marginBottom: 0 }}>
                <label style={{ color: '#374151', fontSize: '0.82rem', marginBottom: '4px', display: 'block' }}>College Name *</label>
                <div style={{ position: 'relative' }}>
                  <GraduationCap style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '16px', height: '16px', color: 'rgba(0,0,0,0.4)' }} />
                  <input 
                    type="text" 
                    required
                    placeholder="Kalaignarkarunanidhi Institute of Technology (KIT), Coimbatore"
                    className="input-control" 
                    style={{ paddingLeft: '38px', background: '#ffffff', color: '#1f2937', borderColor: 'rgba(0,0,0,0.15)' }}
                    value={formData.college}
                    onChange={e => setFormData({ ...formData, college: e.target.value })}
                  />
                </div>
              </div>
            )}

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="btn" 
              style={{
                width: '100%',
                padding: '0.9rem',
                borderRadius: '14px',
                background: isSubmitting ? '#9ca3af' : 'linear-gradient(135deg, #2563eb, #4f46e5)',
                color: '#fff',
                fontWeight: 800,
                fontSize: '1rem',
                marginTop: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                border: 'none',
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                boxShadow: isSubmitting ? 'none' : '0 10px 25px rgba(59,130,246,0.2)',
                opacity: isSubmitting ? 0.7 : 1
              }}
            >
              <span>{isSubmitting ? 'Registering...' : isLogin ? `Access ${selectedRole.toUpperCase()} Portal` : `Complete ${selectedRole.toUpperCase()} Registration`}</span>
              {!isSubmitting && <ArrowRight style={{ width: '18px', height: '18px' }} />}
            </button>
          </form>

          {/* Footer Terms */}
          <div style={{ marginTop: '1.5rem', fontSize: '0.75rem', color: 'rgba(0,0,0,0.5)', textAlign: 'center' }}>
            By signing in, you accept our <strong style={{ color: '#111827' }}>Terms of Service</strong> & <strong style={{ color: '#111827' }}>Privacy Policy</strong>.
          </div>

        </div>

      </div>

    </div>
  );
}
