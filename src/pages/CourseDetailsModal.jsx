import React, { useState } from 'react';
import { X, Play, BookOpen, CheckCircle, ChevronDown, ChevronRight, FileText, Download, Code, Sparkles, ArrowLeft, ArrowRight } from 'lucide-react';

export default function CourseDetailsModal({ course, onClose, onCompleteLesson }) {
  const [expandedModule, setExpandedModule] = useState("M1");
  const [selectedLesson, setSelectedLesson] = useState(
    course.modules?.[0]?.lessons?.[0] || null
  );

  if (!course) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.85)',
      backdropFilter: 'blur(10px)',
      zIndex: 2000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      overflowY: 'auto'
    }}>
      
      <div className="glass-card animate-fade-in" style={{
        width: '100%',
        maxWidth: '1100px',
        maxHeight: '90vh',
        background: '#161b22',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        borderRadius: '24px',
        padding: 0,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 30px 60px rgba(0,0,0,0.8)'
      }}>
        
        {/* Course Banner Header */}
        <div style={{
          position: 'relative',
          height: '200px',
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.2), #161b22), url(${course.thumbnail})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '1.5rem 2rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          {/* Top Bar with Close Button */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="badge badge-warning" style={{ fontSize: '0.75rem', padding: '0.4rem 0.8rem' }}>
              {course.category} • {course.level}
            </span>
            <button 
              onClick={onClose}
              style={{
                background: 'rgba(0,0,0,0.6)',
                border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X style={{ width: '20px', height: '20px' }} />
            </button>
          </div>

          {/* Title & Info */}
          <div>
            <h2 style={{ fontSize: '1.8rem', color: '#fff', fontWeight: 800, marginBottom: '4px' }}>
              {course.title} ({course.id})
            </h2>
            <div style={{ display: 'flex', gap: '15px', color: 'rgba(255,255,255,0.8)', fontSize: '0.88rem' }}>
              <span>👨‍🏫 Instructor: <strong>{course.instructor}</strong></span>
              <span>⏱️ Duration: <strong>{course.duration}</strong></span>
              <span>⭐ Rating: <strong>{course.rating} / 5.0</strong></span>
            </div>
          </div>
        </div>

        {/* Content Split: Left Modules Navigation, Right Lesson Reader */}
        <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', flex: 1, overflow: 'hidden' }}>
          
          {/* Left Panel: Modules & Lessons Tree */}
          <div style={{
            background: 'rgba(0,0,0,0.3)',
            borderRight: '1px solid rgba(255,255,255,0.08)',
            padding: '1.25rem',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BookOpen style={{ width: '18px', height: '18px', color: '#6366f1' }} /> Course Syllabus & Modules
            </h4>

            {/* Course Progress */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', marginBottom: '4px' }}>
                <span>Overall Progress</span>
                <strong style={{ color: '#6366f1' }}>{course.progress || 65}%</strong>
              </div>
              <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${course.progress || 65}%`, background: 'linear-gradient(90deg, #3b82f6, #6366f1)', borderRadius: '3px' }} />
              </div>
            </div>

            {/* Modules List */}
            {course.modules && course.modules.length > 0 ? (
              course.modules.map((mod) => (
                <div key={mod.id} style={{ border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', overflow: 'hidden' }}>
                  <button
                    onClick={() => setExpandedModule(expandedModule === mod.id ? null : mod.id)}
                    style={{
                      width: '100%',
                      padding: '0.85rem 1rem',
                      background: 'rgba(255,255,255,0.04)',
                      border: 'none',
                      color: '#fff',
                      fontWeight: 600,
                      fontSize: '0.88rem',
                      textAlign: 'left',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer'
                    }}
                  >
                    <span>{mod.title}</span>
                    {expandedModule === mod.id ? <ChevronDown style={{ width: '16px', height: '16px' }} /> : <ChevronRight style={{ width: '16px', height: '16px' }} />}
                  </button>

                  {expandedModule === mod.id && (
                    <div style={{ padding: '0.5rem', display: 'flex', flexDirection: 'column', gap: '4px', background: 'rgba(0,0,0,0.2)' }}>
                      {mod.lessons.map((les) => (
                        <button
                          key={les.id}
                          onClick={() => setSelectedLesson(les)}
                          style={{
                            width: '100%',
                            padding: '0.6rem 0.85rem',
                            borderRadius: '8px',
                            border: 'none',
                            background: selectedLesson?.id === les.id ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                            color: selectedLesson?.id === les.id ? '#6366f1' : 'rgba(255,255,255,0.7)',
                            fontSize: '0.82rem',
                            textAlign: 'left',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            cursor: 'pointer'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {les.completed ? <CheckCircle style={{ width: '14px', height: '14px', color: '#22c55e' }} /> : <Play style={{ width: '14px', height: '14px' }} />}
                            <span>{les.title}</span>
                          </div>
                          <span style={{ fontSize: '0.7rem', opacity: 0.7 }}>{les.duration}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', padding: '1rem 0' }}>
                Course syllabus modules available in class downloads.
              </div>
            )}

          </div>

          {/* Right Panel: Selected Lesson Reader */}
          <div style={{ padding: '2rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {selectedLesson ? (
              <>
                {/* Lesson Header */}
                <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span className="badge badge-primary" style={{ fontSize: '0.7rem', marginBottom: '4px' }}>
                      {selectedLesson.type.toUpperCase()} LESSON
                    </span>
                    <h3 style={{ fontSize: '1.4rem', color: '#fff', fontWeight: 700 }}>{selectedLesson.title}</h3>
                  </div>

                  <button 
                    className="btn btn-sm"
                    onClick={() => onCompleteLesson && onCompleteLesson(course.id, selectedLesson.id)}
                    style={{
                      background: selectedLesson.completed ? 'rgba(34, 197, 94, 0.2)' : '#6366f1',
                      color: selectedLesson.completed ? '#4ade80' : '#fff',
                      border: 'none',
                      fontWeight: 700,
                      padding: '0.5rem 1rem',
                      borderRadius: '10px'
                    }}
                  >
                    {selectedLesson.completed ? '✓ Completed' : 'Mark as Completed'}
                  </button>
                </div>

                {/* Video Player Placeholder */}
                <div style={{
                  height: '240px',
                  background: 'linear-gradient(135deg, #1e293b, #0f172a)',
                  borderRadius: '16px',
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  gap: '12px',
                  boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)'
                }}>
                  <div style={{ background: '#6366f1', width: '56px', height: '56px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer', boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)' }}>
                    <Play style={{ width: '24px', height: '24px', marginLeft: '4px' }} />
                  </div>
                  <strong style={{ fontSize: '0.95rem' }}>Play Lecture Stream for {selectedLesson.title}</strong>
                  <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>1080p HD • Interactive Code Highlights Included</span>
                </div>

                {/* Text Explanation Content */}
                <div>
                  <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>Lesson Overview & Core Concepts</h4>
                  <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.92rem', lineHeight: 1.6 }}>
                    {selectedLesson.content}
                  </p>
                </div>

                {/* Code Example Snippet */}
                {selectedLesson.codeSnippet && (
                  <div>
                    <h4 style={{ color: '#fff', fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Code style={{ width: '18px', height: '18px', color: '#38bdf8' }} /> Practical Code Example
                    </h4>
                    <pre style={{
                      background: '#0d1117',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '12px',
                      padding: '1.25rem',
                      color: '#34d399',
                      fontSize: '0.85rem',
                      fontFamily: 'Courier New, monospace',
                      overflowX: 'auto'
                    }}>
                      <code>{selectedLesson.codeSnippet}</code>
                    </pre>
                  </div>
                )}

                {/* Downloadable Study Material PDF */}
                {selectedLesson.pdfNotes && (
                  <div className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <FileText style={{ width: '24px', height: '24px', color: '#6366f1' }} />
                      <div>
                        <strong style={{ color: '#fff', fontSize: '0.9rem' }}>Downloadable Study Notes & Slides</strong>
                        <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>PDF Document • Official Lecture Material</div>
                      </div>
                    </div>
                    <a 
                      href={selectedLesson.pdfNotes} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="btn btn-secondary btn-sm" 
                      style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fff' }}
                    >
                      <Download style={{ width: '14px', height: '14px' }} /> Download PDF
                    </a>
                  </div>
                )}

              </>
            ) : (
              <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.6)', marginTop: '4rem', padding: '0 2rem' }}>
                <BookOpen style={{ width: '48px', height: '48px', margin: '0 auto 1rem', opacity: 0.4, color: '#6366f1' }} />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>
                  {(!course.modules || course.modules.length === 0) ? "Course Syllabus is Empty" : "Select a lesson from the left syllabus to start learning"}
                </h3>
                {(!course.modules || course.modules.length === 0) && (
                  <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.5rem' }}>
                    There are no online modules registered for this course yet. Course materials and syllabus sheets are available via class downloads.
                  </p>
                )}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
