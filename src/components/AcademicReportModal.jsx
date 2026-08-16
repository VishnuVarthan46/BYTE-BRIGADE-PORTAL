import React from 'react';
import { X, Printer, Shield, CheckCircle, AlertTriangle, Sparkles, GraduationCap, FileText } from 'lucide-react';
import { calculateStudentMetrics, calculateRiskLevel, generateAIRecommendations } from '../services/aiEngine';

export default function AcademicReportModal({ student, onClose }) {
  if (!student) return null;

  const metrics = calculateStudentMetrics(student);
  const risk = calculateRiskLevel(student);
  const aiData = generateAIRecommendations(student);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay animate-fade-in" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={e => e.stopPropagation()} 
        style={{ 
          padding: '2.5rem', 
          maxWidth: '850px', 
          background: '#ffffff', 
          color: '#0f172a',
          borderRadius: '16px',
          boxShadow: '0 25px 50px rgba(0,0,0,0.3)'
        }}
      >
        
        {/* Header Action Controls (Hidden on print) */}
        <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6366f1', fontWeight: 'bold' }}>
            <FileText style={{ width: '20px', height: '20px' }} /> Official Student Academic Report
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn btn-primary btn-sm" onClick={handlePrint}>
              <Printer style={{ width: '16px', height: '16px' }} /> Print / Save as PDF
            </button>
            <button 
              onClick={onClose} 
              style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <X style={{ width: '18px', height: '18px', color: '#64748b' }} />
            </button>
          </div>
        </div>

        {/* PRINT CONTENT STARTS HERE */}
        <div id="printable-report">
          
          {/* Institutional Document Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #0f172a', paddingBottom: '1.25rem', marginBottom: '1.5rem' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ background: '#6366f1', color: '#fff', padding: '8px', borderRadius: '10px' }}>
                  <GraduationCap style={{ width: '28px', height: '28px' }} />
                </div>
                <div>
                  <h1 style={{ fontSize: '1.6rem', color: '#0f172a', margin: 0, fontFamily: 'serif' }}>BYTE BRIGADE ACADEMY</h1>
                  <div style={{ fontSize: '0.8rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Institutional Office of Academic Records & AI Diagnostic Intelligence
                  </div>
                </div>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: '#6366f1' }}>OFFICIAL REPORT CARD</div>
              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>Date: {new Date().toLocaleDateString()}</div>
              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>Academic Year: 2026 FALL</div>
            </div>
          </div>

          {/* Student Profile Overview */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', background: '#f8fafc', padding: '1rem', borderRadius: '10px', border: '1px solid #e2e8f0', marginBottom: '1.5rem', fontSize: '0.88rem' }}>
            <div>
              <div style={{ color: '#64748b', fontSize: '0.75rem', textTransform: 'uppercase' }}>Student Name</div>
              <div style={{ fontWeight: 'bold', color: '#0f172a' }}>{student.name}</div>
            </div>

            <div>
              <div style={{ color: '#64748b', fontSize: '0.75rem', textTransform: 'uppercase' }}>Student ID</div>
              <div style={{ fontWeight: 'bold', color: '#0f172a' }}>{student.id}</div>
            </div>

            <div>
              <div style={{ color: '#64748b', fontSize: '0.75rem', textTransform: 'uppercase' }}>Class / Grade</div>
              <div style={{ fontWeight: 'bold', color: '#0f172a' }}>{student.gradeClass}</div>
            </div>

            <div>
              <div style={{ color: '#64748b', fontSize: '0.75rem', textTransform: 'uppercase' }}>Risk Level Assessment</div>
              <div style={{ fontWeight: 'bold', color: risk === 'Low Risk' ? '#059669' : risk === 'Moderate Risk' ? '#d97706' : '#dc2626' }}>
                {risk}
              </div>
            </div>
          </div>

          {/* Key Metrics Strip */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem', textAlign: 'center' }}>
            <div style={{ border: '1px solid #e2e8f0', padding: '0.85rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>Cumulative GPA</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#4f46e5' }}>{student.gpa} / 4.0</div>
            </div>

            <div style={{ border: '1px solid #e2e8f0', padding: '0.85rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>Overall Attendance</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: metrics.attendanceRate >= 85 ? '#059669' : '#d97706' }}>
                {metrics.attendanceRate}%
              </div>
            </div>

            <div style={{ border: '1px solid #e2e8f0', padding: '0.85rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.78rem', color: '#64748b' }}>Subject Grade Average</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0f172a' }}>
                {metrics.overallGradeAvg}%
              </div>
            </div>
          </div>

          {/* Subject Performance Matrix Table */}
          <div style={{ marginBottom: '1.75rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#0f172a', marginBottom: '0.75rem', borderBottom: '1px solid #cbd5e1', paddingBottom: '0.4rem' }}>
              Academic Marks & Subject Breakdown
            </h3>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ background: '#f1f5f9', color: '#475569', textAlign: 'left' }}>
                  <th style={{ padding: '0.6rem 0.8rem', border: '1px solid #cbd5e1' }}>Subject Code</th>
                  <th style={{ padding: '0.6rem 0.8rem', border: '1px solid #cbd5e1' }}>Midterm Exam</th>
                  <th style={{ padding: '0.6rem 0.8rem', border: '1px solid #cbd5e1' }}>Assignments Avg</th>
                  <th style={{ padding: '0.6rem 0.8rem', border: '1px solid #cbd5e1' }}>Final Exam</th>
                  <th style={{ padding: '0.6rem 0.8rem', border: '1px solid #cbd5e1' }}>Overall Score</th>
                  <th style={{ padding: '0.6rem 0.8rem', border: '1px solid #cbd5e1' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {Object.keys(student.subjectMarks || {}).map(code => {
                  const item = student.subjectMarks[code];
                  const isWeak = item.overall < 72;

                  return (
                    <tr key={code}>
                      <td style={{ padding: '0.6rem 0.8rem', border: '1px solid #e2e8f0', fontWeight: 'bold' }}>{code}</td>
                      <td style={{ padding: '0.6rem 0.8rem', border: '1px solid #e2e8f0' }}>{item.midterm}%</td>
                      <td style={{ padding: '0.6rem 0.8rem', border: '1px solid #e2e8f0' }}>{item.assignmentAvg}%</td>
                      <td style={{ padding: '0.6rem 0.8rem', border: '1px solid #e2e8f0' }}>{item.finalExam}%</td>
                      <td style={{ padding: '0.6rem 0.8rem', border: '1px solid #e2e8f0', fontWeight: 'bold', color: isWeak ? '#dc2626' : '#0f172a' }}>{item.overall}%</td>
                      <td style={{ padding: '0.6rem 0.8rem', border: '1px solid #e2e8f0' }}>
                        <span style={{
                          padding: '2px 8px',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          fontWeight: 'bold',
                          background: isWeak ? '#fee2e2' : '#dcfce7',
                          color: isWeak ? '#dc2626' : '#15803d'
                        }}>
                          {isWeak ? 'Needs Review' : 'Passed'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* AI Intelligence Recommendations & Risk Analysis */}
          <div style={{ background: '#f8fafc', border: '1px dashed #6366f1', borderRadius: '12px', padding: '1.25rem', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1rem', color: '#4f46e5', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Sparkles style={{ width: '16px', height: '16px' }} /> AI Engine Diagnostics & Recommendations
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.85rem' }}>
              {aiData.recommendations.map((rec, i) => (
                <div key={i} style={{ color: '#334155' }}>
                  <strong>• {rec.title}:</strong> {rec.action}
                </div>
              ))}
            </div>
          </div>

          {/* Institutional Stamp & Authorization Signatures */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', paddingTop: '1.5rem', borderTop: '1px solid #e2e8f0' }}>
            <div>
              <div style={{ borderBottom: '1px solid #0f172a', width: '180px', marginBottom: '4px' }}></div>
              <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#0f172a' }}>Prof. Sarah Jenkins</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Faculty Lead Advisor</div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <div style={{ border: '2px double #6366f1', padding: '4px 12px', borderRadius: '6px', color: '#6366f1', fontWeight: 'bold', fontSize: '0.75rem', letterSpacing: '0.05em' }}>
                OFFICIALLY VERIFIED<br />BY AI ENGINE
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ borderBottom: '1px solid #0f172a', width: '180px', marginBottom: '4px', marginLeft: 'auto' }}></div>
              <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#0f172a' }}>Dr. Robert Vance</div>
              <div style={{ fontSize: '0.72rem', color: '#64748b' }}>Director of Academic Affairs</div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
