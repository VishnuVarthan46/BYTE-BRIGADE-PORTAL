import React from 'react';
import { 
  Sparkles, 
  BookOpen, 
  Users, 
  Award, 
  ArrowRight, 
  Star, 
  Clock, 
  Megaphone, 
  Lightbulb, 
  GraduationCap, 
  BrainCircuit,
  TrendingUp,
  CheckCircle
} from 'lucide-react';

export default function HomePage({ 
  courses, 
  teachers, 
  announcements, 
  aiTips, 
  setActiveTab, 
  setSelectedCourse, 
  setCurrentRole 
}) {
  const featuredCourses = courses.slice(0, 3);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}>
      
      {/* Hero / Banner Section */}
      <section className="glass-card" style={{
        background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.95)), url("https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1200") center/cover no-repeat',
        position: 'relative',
        overflow: 'hidden',
        padding: '4rem 2.5rem',
        borderRadius: '24px',
        border: '1px solid rgba(99, 102, 241, 0.3)'
      }}>
        {/* Glow backdrop circle */}
        <div style={{
          position: 'absolute',
          top: '-100px',
          right: '-100px',
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.3), transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{ maxWidth: '750px', position: 'relative', zIndex: 1 }}>
          <span className="badge badge-primary" style={{ marginBottom: '1.25rem', padding: '6px 14px', fontSize: '0.85rem' }}>
            <BrainCircuit style={{ width: '14px', height: '14px' }} /> Powered by Academic AI Intelligence
          </span>

          <h1 style={{
            fontSize: '3.2rem',
            lineHeight: 1.15,
            fontWeight: 800,
            marginBottom: '1.25rem',
            background: 'linear-gradient(135deg, #ffffff 0%, #cbd5e1 50%, #818cf8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Smart Education Management for Tomorrow's Leaders
          </h1>

          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.6 }}>
            Empower students, teachers, and administrators with AI-driven academic diagnostics, automated attendance, assignment feedback, and personalized risk interventions.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <button 
              className="btn btn-primary"
              onClick={() => setActiveTab('courses')}
              style={{ padding: '0.9rem 2rem', fontSize: '1.05rem' }}
            >
              Explore Courses <ArrowRight style={{ width: '18px', height: '18px' }} />
            </button>

            <button 
              className="btn btn-secondary"
              onClick={() => { setCurrentRole('student'); setActiveTab('student-dash'); }}
              style={{ padding: '0.9rem 1.8rem', fontSize: '1.05rem' }}
            >
              <Users style={{ width: '18px', height: '18px' }} /> Launch Student Portal
            </button>
          </div>
        </div>

        {/* Quick Highlights Floating Card */}
        <div className="glass-card" style={{
          position: 'absolute',
          bottom: '2rem',
          right: '2.5rem',
          maxWidth: '300px',
          padding: '1rem 1.25rem',
          background: 'rgba(15, 23, 42, 0.85)',
          display: 'none',
          backdropFilter: 'blur(12px)',
          '@media (min-width: 1024px)': { display: 'block' }
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <TrendingUp style={{ color: '#34d399', width: '18px', height: '18px' }} />
            <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--text-main)' }}>AI Diagnostic Alert</span>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Real-time performance tracking active across 4 enrolled subjects.
          </p>
        </div>
      </section>

      {/* Live Announcements Ticker Banner */}
      <section style={{ margin: '-1rem 0' }}>
        <div className="glass-card" style={{ padding: '1rem 1.5rem', background: 'rgba(99, 102, 241, 0.08)', borderColor: 'rgba(99, 102, 241, 0.25)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--primary)', color: '#fff', padding: '4px 10px', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 'bold' }}>
              <Megaphone style={{ width: '14px', height: '14px' }} /> ANNOUNCEMENTS
            </div>
            <div style={{ flex: 1, minWidth: '250px' }}>
              {announcements.map(ann => (
                <div key={ann.id} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem' }}>
                  <span className="badge badge-warning" style={{ fontSize: '0.65rem' }}>{ann.badge}</span>
                  <strong style={{ color: 'var(--text-main)' }}>{ann.title}:</strong>
                  <span style={{ color: 'var(--text-muted)' }}>{ann.content}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stat Metric Grid */}
      <section className="stat-grid">
        <div className="glass-card stat-card">
          <div className="stat-icon" style={{ background: 'rgba(99, 102, 241, 0.15)', color: '#818cf8' }}>
            <Users />
          </div>
          <div className="stat-info">
            <p>Active Enrolled Students</p>
            <h3>1,240+</h3>
          </div>
        </div>

        <div className="glass-card stat-card">
          <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#34d399' }}>
            <BookOpen />
          </div>
          <div className="stat-info">
            <p>Accredited Courses</p>
            <h3>48+</h3>
          </div>
        </div>

        <div className="glass-card stat-card">
          <div className="stat-icon" style={{ background: 'rgba(168, 85, 247, 0.15)', color: '#c084fc' }}>
            <Award />
          </div>
          <div className="stat-info">
            <p>Expert Faculty</p>
            <h3>85+</h3>
          </div>
        </div>

        <div className="glass-card stat-card">
          <div className="stat-icon" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#fbbf24' }}>
            <Sparkles />
          </div>
          <div className="stat-info">
            <p>AI Insights Served</p>
            <h3>12.5k+</h3>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyBetween: 'space-between', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontWeight: 'bold', fontSize: '0.85rem' }}>
              <BookOpen style={{ width: '16px', height: '16px' }} /> EXPLORE CURRICULUM
            </div>
            <h2 style={{ fontSize: '2rem', marginTop: '0.2rem' }}>Featured Academic Courses</h2>
          </div>
          <button 
            className="btn btn-outline"
            onClick={() => setActiveTab('courses')}
          >
            View All Courses ({courses.length}) <ArrowRight style={{ width: '16px', height: '16px' }} />
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {featuredCourses.map(course => (
            <div key={course.id} className="glass-card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ position: 'relative', height: '180px' }}>
                <img 
                  src={course.thumbnail} 
                  alt={course.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span className="badge badge-primary" style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(15,23,42,0.85)', backdropFilter: 'blur(8px)' }}>
                  {course.category}
                </span>
                <span className="badge badge-success" style={{ position: 'absolute', bottom: '12px', left: '12px' }}>
                  {course.level}
                </span>
              </div>

              <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#fbbf24', marginBottom: '0.4rem' }}>
                    <Star style={{ width: '14px', height: '14px', fill: '#fbbf24' }} />
                    <span style={{ fontWeight: 'bold', color: 'var(--text-main)' }}>{course.rating}</span>
                    <span style={{ color: 'var(--text-muted)' }}>({course.reviewsCount} reviews)</span>
                  </div>

                  <h3 style={{ fontSize: '1.15rem', marginBottom: '0.6rem', lineHeight: 1.3 }}>{course.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem', lineClamp: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {course.description}
                  </p>
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', marginBottom: '1rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Clock style={{ width: '14px', height: '14px' }} /> {course.duration}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Users style={{ width: '14px', height: '14px' }} /> {course.enrolledCount} Students
                    </span>
                  </div>

                  <button 
                    className="btn btn-secondary" 
                    style={{ width: '100%' }}
                    onClick={() => setSelectedCourse(course)}
                  >
                    View Syllabus & Schedule
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Top Faculty Showcase */}
      <section>
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#c084fc', fontWeight: 'bold', fontSize: '0.85rem' }}>
            <Award style={{ width: '16px', height: '16px' }} /> FACULTY DIRECTORY
          </div>
          <h2 style={{ fontSize: '2rem', marginTop: '0.2rem' }}>Meet Our Distinguished Educators</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {teachers.map(t => (
            <div key={t.id} className="glass-card" style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
              <img 
                src={t.avatar} 
                alt={t.name} 
                style={{ width: '70px', height: '70px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary)' }}
              />
              <div>
                <h4 style={{ fontSize: '1.05rem', color: 'var(--text-main)' }}>{t.name}</h4>
                <div style={{ fontSize: '0.82rem', color: 'var(--primary)', fontWeight: 600, marginBottom: '0.2rem' }}>
                  {t.department}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Office Hours: {t.officeHours}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Study Tips Carousel / Cards */}
      <section>
        <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.1))', borderColor: 'rgba(99, 102, 241, 0.3)', padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.25rem' }}>
            <div style={{ background: 'var(--primary)', padding: '8px', borderRadius: '10px', color: '#fff' }}>
              <Lightbulb style={{ width: '22px', height: '22px' }} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.4rem' }}>AI Study Intelligence Tips</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Cognitive learning strategies recommended by our AI engine</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {aiTips.map(tip => (
              <div key={tip.id} style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '1.25rem', borderRadius: '14px', border: '1px solid var(--border-color)' }}>
                <span className="badge badge-primary" style={{ marginBottom: '0.5rem', fontSize: '0.68rem' }}>{tip.category}</span>
                <h4 style={{ fontSize: '1rem', color: 'var(--text-main)', marginBottom: '0.4rem' }}>{tip.title}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="glass-card" style={{
        textAlign: 'center',
        padding: '3rem 2rem',
        background: 'linear-gradient(135deg, hsl(235, 86%, 60%), hsl(270, 75%, 55%))',
        color: '#ffffff',
        borderRadius: '24px'
      }}>
        <h2 style={{ fontSize: '2.2rem', marginBottom: '1rem' }}>Ready to Experience Next-Gen Academic Management?</h2>
        <p style={{ maxWidth: '650px', margin: '0 auto 1.75rem', fontSize: '1.05rem', opacity: 0.9 }}>
          Access student performance diagnostics, manage class attendance, grade assignments with AI assistance, and generate institutional reports in seconds.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <button 
            className="btn" 
            style={{ background: '#ffffff', color: '#0f172a', fontWeight: 'bold', padding: '0.85rem 2rem' }}
            onClick={() => { setCurrentRole('student'); setActiveTab('student-dash'); }}
          >
            Launch Student Portal
          </button>
          <button 
            className="btn" 
            style={{ background: 'rgba(255,255,255,0.2)', color: '#ffffff', border: '1px solid rgba(255,255,255,0.4)', padding: '0.85rem 2rem' }}
            onClick={() => { setCurrentRole('teacher'); setActiveTab('teacher-dash'); }}
          >
            Launch Teacher Portal
          </button>
        </div>
      </section>

    </div>
  );
}
