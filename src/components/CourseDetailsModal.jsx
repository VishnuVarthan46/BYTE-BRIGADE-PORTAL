import React from 'react';
import { X, Star, Clock, Users, BookOpen, Calendar, CheckCircle2, Award, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CourseDetailsModal({ 
  course, 
  onClose, 
  activeStudent, 
  onEnrollCourse 
}) {
  if (!course) return null;

  const isEnrolled = activeStudent && activeStudent.enrolledCourses && activeStudent.enrolledCourses.includes(course.id);

  const handleEnrollClick = () => {
    onEnrollCourse(course.id);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="modal-overlay animate-fade-in" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ padding: '2rem' }}>
        
        {/* Header Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: 'rgba(255, 255, 255, 0.1)',
            border: 'none',
            color: 'var(--text-main)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <X style={{ width: '20px', height: '20px' }} />
        </button>

        {/* Course Banner */}
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', marginBottom: '1.5rem', alignItems: 'center' }}>
          <img 
            src={course.thumbnail} 
            alt={course.title}
            style={{ width: '120px', height: '120px', borderRadius: '16px', objectFit: 'cover' }} 
          />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '6px' }}>
              <span className="badge badge-primary">{course.category}</span>
              <span className="badge badge-success">{course.level}</span>
            </div>
            <h2 style={{ fontSize: '1.6rem', marginBottom: '0.4rem', lineHeight: 1.2 }}>{course.title}</h2>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Course Code: <strong style={{ color: 'var(--text-main)' }}>{course.id}</strong>
            </div>
          </div>
        </div>

        {/* Key Attributes Bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
          gap: '1rem',
          background: 'rgba(15, 23, 42, 0.4)',
          padding: '1rem',
          borderRadius: '14px',
          border: '1px solid var(--border-color)',
          marginBottom: '1.5rem',
          fontSize: '0.85rem'
        }}>
          <div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Instructor</div>
            <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{course.instructor}</div>
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Schedule</div>
            <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{course.schedule}</div>
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Duration</div>
            <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{course.duration}</div>
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Student Rating</div>
            <div style={{ fontWeight: 600, color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Star style={{ width: '14px', height: '14px', fill: '#fbbf24' }} /> {course.rating} / 5.0
            </div>
          </div>
        </div>

        {/* Overview Description */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ fontSize: '1.05rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Course Overview</h4>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6 }}>
            {course.description}
          </p>
        </div>

        {/* Weekly Syllabus Breakdown */}
        <div style={{ marginBottom: '1.75rem' }}>
          <h4 style={{ fontSize: '1.05rem', marginBottom: '0.75rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <BookOpen style={{ width: '18px', height: '18px', color: 'var(--primary)' }} /> Syllabus Breakdown
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {course.syllabus && course.syllabus.map((topic, index) => (
              <div 
                key={index}
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  padding: '0.75rem 1rem',
                  borderRadius: '10px',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '0.88rem'
                }}
              >
                <CheckCircle2 style={{ width: '16px', height: '16px', color: '#10b981', flexShrink: 0 }} />
                <span>{topic}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Action Footer */}
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Tuition Fee</span>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>{course.price}</div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn btn-secondary" onClick={onClose}>
              Close Preview
            </button>

            {isEnrolled ? (
              <button className="btn btn-success" disabled>
                <CheckCircle2 style={{ width: '18px', height: '18px' }} /> Currently Enrolled
              </button>
            ) : (
              <button className="btn btn-primary" onClick={handleEnrollClick}>
                <Sparkles style={{ width: '18px', height: '18px' }} /> Enroll In Course
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
