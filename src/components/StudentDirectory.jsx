import React, { useState, useEffect } from 'react';
import { Mail, Phone, Trash2, Edit3, Download, Search, Filter } from 'lucide-react';
import { studentService } from '../services/studentService';

export default function StudentDirectory() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const data = await studentService.getAllStudents();
      setStudents(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching students:', err);
      setError('Failed to load students. Make sure MongoDB is running at localhost:27017');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await studentService.deleteStudent(id);
        setStudents(students.filter(s => s._id !== id));
      } catch (err) {
        console.error('Error deleting student:', err);
        alert('Failed to delete student');
      }
    }
  };

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.studentId.includes(searchTerm);
    const matchesDept = !filterDepartment || student.department === filterDepartment;
    return matchesSearch && matchesDept;
  });

  const departments = [...new Set(students.map(s => s.department))];

  const downloadStudentList = () => {
    const csv = [
      ['Name', 'Email', 'Phone', 'Student ID', 'Department', 'Semester'],
      ...filteredStudents.map(s => [
        s.name,
        s.email,
        s.phone,
        s.studentId,
        s.department,
        s.semester
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'students.csv';
    a.click();
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 900, color: '#111827', marginBottom: '0.5rem' }}>
            Student Directory
          </h1>
          <p style={{ color: '#6b7280', fontSize: '0.95rem' }}>
            {filteredStudents.length} student{filteredStudents.length !== 1 ? 's' : ''} registered
          </p>
        </div>

        <button
          onClick={downloadStudentList}
          style={{
            background: 'linear-gradient(135deg, #10b981, #059669)',
            color: '#fff',
            border: 'none',
            padding: '0.75rem 1.5rem',
            borderRadius: '12px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontWeight: 700,
            fontSize: '0.9rem'
          }}
        >
          <Download style={{ width: '18px', height: '18px' }} />
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        <div style={{ position: 'relative' }}>
          <Search style={{
            position: 'absolute',
            left: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '18px',
            height: '18px',
            color: '#9ca3af'
          }} />
          <input
            type="text"
            placeholder="Search by name, email, or student ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem 0.75rem 0.75rem 2.5rem',
              border: '1px solid #e5e7eb',
              borderRadius: '10px',
              fontSize: '0.9rem',
              backgroundColor: '#f9fafb'
            }}
          />
        </div>

        <div style={{ position: 'relative' }}>
          <Filter style={{
            position: 'absolute',
            left: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            width: '18px',
            height: '18px',
            color: '#9ca3af'
          }} />
          <select
            value={filterDepartment}
            onChange={(e) => setFilterDepartment(e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem 0.75rem 0.75rem 2.5rem',
              border: '1px solid #e5e7eb',
              borderRadius: '10px',
              fontSize: '0.9rem',
              backgroundColor: '#f9fafb',
              cursor: 'pointer'
            }}
          >
            <option value="">All Departments</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div style={{
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid #fca5a5',
          color: '#b91c1c',
          padding: '1rem',
          borderRadius: '12px',
          marginBottom: '2rem'
        }}>
          ⚠️ {error}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div style={{
          textAlign: 'center',
          padding: '2rem',
          color: '#6b7280'
        }}>
          <div style={{
            display: 'inline-block',
            animation: 'spin 1s linear infinite',
            fontSize: '2rem'
          }}>
            ⚙️
          </div>
          <p style={{ marginTop: '1rem' }}>Loading students...</p>
        </div>
      )}

      {/* Students Table */}
      {!loading && filteredStudents.length > 0 && (
        <div style={{
          overflowX: 'auto',
          borderRadius: '12px',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
        }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            backgroundColor: '#fff'
          }}>
            <thead>
              <tr style={{ background: '#f3f4f6', borderBottom: '2px solid #e5e7eb' }}>
                <th style={{
                  padding: '1rem',
                  textAlign: 'left',
                  fontWeight: 700,
                  color: '#374151',
                  fontSize: '0.9rem'
                }}>Name</th>
                <th style={{
                  padding: '1rem',
                  textAlign: 'left',
                  fontWeight: 700,
                  color: '#374151',
                  fontSize: '0.9rem'
                }}>Email</th>
                <th style={{
                  padding: '1rem',
                  textAlign: 'left',
                  fontWeight: 700,
                  color: '#374151',
                  fontSize: '0.9rem'
                }}>Phone</th>
                <th style={{
                  padding: '1rem',
                  textAlign: 'left',
                  fontWeight: 700,
                  color: '#374151',
                  fontSize: '0.9rem'
                }}>Student ID</th>
                <th style={{
                  padding: '1rem',
                  textAlign: 'left',
                  fontWeight: 700,
                  color: '#374151',
                  fontSize: '0.9rem'
                }}>Department</th>
                <th style={{
                  padding: '1rem',
                  textAlign: 'center',
                  fontWeight: 700,
                  color: '#374151',
                  fontSize: '0.9rem'
                }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student, idx) => (
                <tr
                  key={student._id}
                  style={{
                    borderBottom: '1px solid #e5e7eb',
                    backgroundColor: idx % 2 === 0 ? '#fff' : '#f9fafb',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#eff6ff'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = idx % 2 === 0 ? '#fff' : '#f9fafb'}
                >
                  <td style={{
                    padding: '1rem',
                    color: '#1f2937',
                    fontWeight: 600,
                    fontSize: '0.95rem'
                  }}>
                    {student.name}
                  </td>
                  <td style={{
                    padding: '1rem',
                    color: '#6b7280',
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <Mail style={{ width: '16px', height: '16px', color: '#3b82f6' }} />
                    {student.email}
                  </td>
                  <td style={{
                    padding: '1rem',
                    color: '#6b7280',
                    fontSize: '0.9rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}>
                    <Phone style={{ width: '16px', height: '16px', color: '#10b981' }} />
                    {student.phone}
                  </td>
                  <td style={{
                    padding: '1rem',
                    color: '#1f2937',
                    fontWeight: 600,
                    fontSize: '0.9rem'
                  }}>
                    {student.studentId}
                  </td>
                  <td style={{
                    padding: '1rem',
                    color: '#6b7280',
                    fontSize: '0.9rem'
                  }}>
                    <span style={{
                      background: 'rgba(59, 130, 246, 0.1)',
                      color: '#1e40af',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '20px',
                      fontSize: '0.85rem',
                      fontWeight: 600
                    }}>
                      {student.department}
                    </span>
                  </td>
                  <td style={{
                    padding: '1rem',
                    textAlign: 'center',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                  }}>
                    <button
                      style={{
                        background: 'rgba(59, 130, 246, 0.1)',
                        color: '#2563eb',
                        border: 'none',
                        padding: '0.5rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = '#2563eb'}
                      onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)'}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#2563eb';
                        e.currentTarget.style.color = '#fff';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)';
                        e.currentTarget.style.color = '#2563eb';
                      }}
                    >
                      <Edit3 style={{ width: '16px', height: '16px' }} />
                    </button>
                    <button
                      onClick={() => handleDelete(student._id)}
                      style={{
                        background: 'rgba(239, 68, 68, 0.1)',
                        color: '#ef4444',
                        border: 'none',
                        padding: '0.5rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#ef4444';
                        e.currentTarget.style.color = '#fff';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
                        e.currentTarget.style.color = '#ef4444';
                      }}
                    >
                      <Trash2 style={{ width: '16px', height: '16px' }} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredStudents.length === 0 && students.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          background: 'rgba(0, 0, 0, 0.02)',
          borderRadius: '12px'
        }}>
          <p style={{ color: '#6b7280', fontSize: '1rem' }}>
            No students registered yet. Refresh or register students to see them here.
          </p>
        </div>
      )}

      {/* No Results State */}
      {!loading && filteredStudents.length === 0 && students.length > 0 && (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          background: 'rgba(0, 0, 0, 0.02)',
          borderRadius: '12px'
        }}>
          <p style={{ color: '#6b7280', fontSize: '1rem' }}>
            No students match your search criteria.
          </p>
        </div>
      )}

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
