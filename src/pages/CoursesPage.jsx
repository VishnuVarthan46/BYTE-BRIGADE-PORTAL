import React, { useState } from 'react';
import { Search, Filter, Star, Clock, Users, BookOpen, CheckCircle, Sparkles } from 'lucide-react';

export default function CoursesPage({ 
  courses, 
  setSelectedCourse, 
  searchQuery, 
  setSearchQuery,
  activeStudent,
  onEnrollCourse 
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');

  const categories = ['All', 'Computer Science', 'Mathematics', 'Physics', 'Chemistry'];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = searchQuery === '' || 
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;

    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Page Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem' }}>
        <div>
          <span className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>
            <BookOpen style={{ width: '12px', height: '12px' }} /> ACADEMIC CATALOG
          </span>
          <h1 style={{ fontSize: '2.4rem' }}>Explore Accredited Courses</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
            Filter by domain, skill level, or instructor to discover specialized learning modules.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(99, 102, 241, 0.1)', padding: '0.5rem 1rem', borderRadius: '12px', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
          <Sparkles style={{ width: '16px', height: '16px', color: 'var(--primary)' }} />
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>
            Showing {filteredCourses.length} of {courses.length} Courses
          </span>
        </div>
      </div>

      {/* Filter & Search Bar Controls */}
      <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
          
          {/* Main Search Input */}
          <div style={{ flex: 1, minWidth: '260px', position: 'relative' }}>
            <Search style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', width: '18px', height: '18px', color: 'var(--text-muted)' }} />
            <input 
              type="text"
              placeholder="Search course title, code, topic or professor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-control"
              style={{ paddingLeft: '42px' }}
            />
          </div>

          {/* Level Filter Dropdown */}
          <div style={{ minWidth: '180px' }}>
            <select 
              className="input-control" 
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
            >
              <option value="All">All Skill Levels</option>
              <option value="Beginner">Beginner Level</option>
              <option value="Intermediate">Intermediate Level</option>
              <option value="Advanced">Advanced Level</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', marginRight: '4px' }}>Categories:</span>
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
              style={{ borderRadius: '20px' }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Course Cards Grid */}
      {filteredCourses.length === 0 ? (
        <div className="glass-card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
          <BookOpen style={{ width: '48px', height: '48px', color: 'var(--text-muted)', margin: '0 auto 1rem' }} />
          <h3>No Courses Found</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
            No courses match your current search query or filter criteria.
          </p>
          <button className="btn btn-secondary" onClick={() => { setSearchQuery(''); setSelectedCategory('All'); setSelectedLevel('All'); }}>
            Reset Search Filters
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))', gap: '1.75rem' }}>
          {filteredCourses.map(course => {
            const isEnrolled = activeStudent && activeStudent.enrolledCourses && activeStudent.enrolledCourses.includes(course.id);

            return (
              <div key={course.id} className="glass-card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                
                {/* Course Banner Image */}
                <div style={{ position: 'relative', height: '190px' }}>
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

                  {isEnrolled && (
                    <span className="badge badge-success" style={{ position: 'absolute', top: '12px', left: '12px', background: '#10b981', color: '#fff' }}>
                      <CheckCircle style={{ width: '12px', height: '12px' }} /> Enrolled
                    </span>
                  )}
                </div>

                {/* Course Info Body */}
                <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', marginBottom: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#fbbf24' }}>
                        <Star style={{ width: '14px', height: '14px', fill: '#fbbf24' }} />
                        <span style={{ fontWeight: 'bold', color: 'var(--text-main)' }}>{course.rating}</span>
                        <span style={{ color: 'var(--text-muted)' }}>({course.reviewsCount})</span>
                      </div>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>ID: {course.id}</span>
                    </div>

                    <h3 style={{ fontSize: '1.2rem', marginBottom: '0.6rem', lineHeight: 1.3 }}>{course.title}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.2rem', lineClamp: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {course.description}
                    </p>

                    <div style={{ background: 'rgba(15, 23, 42, 0.4)', padding: '0.6rem 0.8rem', borderRadius: '8px', fontSize: '0.82rem', marginBottom: '1rem', border: '1px solid var(--border-color)' }}>
                      <div style={{ color: 'var(--text-main)', fontWeight: 600 }}>Instructor: {course.instructor}</div>
                      <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Schedule: {course.schedule}</div>
                    </div>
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

                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button 
                        className="btn btn-secondary btn-sm" 
                        style={{ flex: 1 }}
                        onClick={() => setSelectedCourse(course)}
                      >
                        Details
                      </button>

                      {isEnrolled ? (
                        <button className="btn btn-success btn-sm" style={{ flex: 1 }} disabled>
                          <CheckCircle style={{ width: '14px', height: '14px' }} /> Active
                        </button>
                      ) : (
                        <button 
                          className="btn btn-primary btn-sm" 
                          style={{ flex: 1 }}
                          onClick={() => onEnrollCourse(course.id)}
                        >
                          Enroll Now
                        </button>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
