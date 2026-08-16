import React, { useState } from 'react';
import { Sparkles, Bot, X, Send, Brain, AlertTriangle, Lightbulb, CheckCircle2, BookOpen, UserCheck, HelpCircle } from 'lucide-react';

export default function AiAssistantModal({ role = 'student', onClose }) {
  const [activeTab, setActiveTab] = useState('chat'); // 'chat' or 'insights'
  const [inputQuery, setInputQuery] = useState('');
  
  const [chatMessages, setChatMessages] = useState([
    {
      sender: 'ai',
      text: role === 'teacher' 
        ? "Hello Professor! I am your AI Teaching & Performance Assistant. I can help generate class assignments, build quiz questions, identify low-performing students, or construct lesson summaries."
        : "Hello Srimathi! I am EduBot, your AI Academic Assistant. Ask me to explain Java inheritance, help with DBMS queries, or construct a personalized study plan for exams!"
    }
  ]);

  // Prompt suggestions
  const studentPrompts = [
    "Explain Java inheritance in simple words with code example",
    "How to optimize SQL query indexing in DBMS?",
    "Generate a 5-day study plan for Data Structures exam",
    "Summarize Fourier Transform application in Biomedical Signals"
  ];

  const teacherPrompts = [
    "Generate 3 quiz questions on Binary Search Trees with solutions",
    "Identify low-performing students with attendance below 75%",
    "Create a 50-mark Java OOP assignment prompt",
    "Draft student progress feedback remark for high risk students"
  ];

  const prompts = role === 'teacher' ? teacherPrompts : studentPrompts;

  const handleSendMessage = (textToSend) => {
    const text = textToSend || inputQuery;
    if (!text.trim()) return;

    setChatMessages(prev => [...prev, { sender: 'user', text: text }]);
    setInputQuery('');

    // Generate smart AI response
    setTimeout(() => {
      let aiReply = "I have analyzed your query! Here is a structured breakdown based on your academic curriculum:";

      const lower = text.toLowerCase();
      if (lower.includes('java') || lower.includes('inheritance')) {
        aiReply = `💡 **Java Inheritance Concept:**\n\nInheritance allows a subclass to inherit fields and methods from a superclass using the 'extends' keyword. This promotes code reusability.\n\n\`\`\`java\nclass Animal {\n    void eat() { System.out.println("Eating..."); }\n}\nclass Dog extends Animal {\n    void bark() { System.out.println("Barking..."); }\n}\n\`\`\`\n\n✅ **Key Takeaway:** Use inheritance when an "IS-A" relationship exists!`;
      } else if (lower.includes('sql') || lower.includes('dbms')) {
        aiReply = `🔍 **DBMS Indexing Optimization:**\n\nCreating a B-Tree index on frequently queried columns dramatically reduces read latency from O(N) full table scans to O(log N).\n\n\`CREATE INDEX idx_student_gpa ON Students(gpa);\``;
      } else if (lower.includes('study plan')) {
        aiReply = `📅 **AI Recommended 5-Day Study Plan:**\n\n- **Day 1-2:** Review Arrays, Linked Lists & Stack Push/Pop\n- **Day 3:** Binary Search Tree Traversals (In-order, Pre-order)\n- **Day 4:** Practice 5 LeetCode Medium Recursion problems\n- **Day 5:** Self-Quiz & Review AI Performance Recommendations`;
      } else if (lower.includes('quiz') || lower.includes('tree')) {
        aiReply = `📝 **Generated Quiz Questions (DS & Trees):**\n\n1. What is the maximum height of a balanced AVL tree with N nodes? (Answer: O(log N))\n2. True/False: In-order traversal of a BST yields elements in sorted order. (Answer: True)`;
      }

      setChatMessages(prev => [...prev, { sender: 'ai', text: aiReply }]);
    }, 600);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0,0,0,0.85)',
      backdropFilter: 'blur(10px)',
      zIndex: 2500,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem'
    }}>
      
      <div className="glass-card animate-fade-in" style={{
        width: '100%',
        maxWidth: '850px',
        height: '680px',
        background: '#161b22',
        border: '1px solid rgba(168, 85, 247, 0.4)',
        borderRadius: '24px',
        padding: 0,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 30px 60px rgba(168,85,247,0.2)'
      }}>
        
        {/* Modal Header */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.25), rgba(99, 102, 241, 0.25))',
          padding: '1.25rem 1.75rem',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ background: '#a855f7', padding: '10px', borderRadius: '14px', color: '#fff' }}>
              <Bot style={{ width: '24px', height: '24px' }} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', color: '#fff', fontWeight: 800, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                EduBot AI Assistant <span className="badge badge-primary" style={{ fontSize: '0.65rem' }}>{role.toUpperCase()} MODE</span>
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', margin: 0 }}>
                Powered by Byte Brigade AI Performance Diagnostics Engine
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '4px', borderRadius: '10px', display: 'flex' }}>
              <button 
                onClick={() => setActiveTab('chat')}
                style={{
                  padding: '0.4rem 0.85rem',
                  borderRadius: '8px',
                  border: 'none',
                  background: activeTab === 'chat' ? '#a855f7' : 'transparent',
                  color: '#fff',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                AI Tutor Chat
              </button>

              <button 
                onClick={() => setActiveTab('insights')}
                style={{
                  padding: '0.4rem 0.85rem',
                  borderRadius: '8px',
                  border: 'none',
                  background: activeTab === 'insights' ? '#a855f7' : 'transparent',
                  color: '#fff',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Performance Analysis
              </button>
            </div>

            <button 
              onClick={onClose}
              style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', padding: '4px' }}
            >
              <X style={{ width: '22px', height: '22px' }} />
            </button>
          </div>
        </div>

        {/* Tab 1: AI Chat Assistant */}
        {activeTab === 'chat' ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            
            {/* Quick Prompt Pills */}
            <div style={{ padding: '0.85rem 1.5rem', background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: '8px', overflowX: 'auto' }}>
              {prompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(p)}
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'rgba(255,255,255,0.8)',
                    padding: '0.4rem 0.85rem',
                    borderRadius: '20px',
                    fontSize: '0.78rem',
                    whiteSpace: 'nowrap',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  ✨ {p}
                </button>
              ))}
            </div>

            {/* Chat History */}
            <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {chatMessages.map((msg, i) => (
                <div 
                  key={i}
                  style={{
                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    maxWidth: '80%',
                    background: msg.sender === 'user' ? 'linear-gradient(135deg, #a855f7, #6366f1)' : 'rgba(255,255,255,0.08)',
                    color: '#fff',
                    padding: '1rem 1.25rem',
                    borderRadius: msg.sender === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                    fontSize: '0.9rem',
                    lineHeight: 1.5,
                    whiteSpace: 'pre-wrap'
                  }}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} style={{ padding: '1rem 1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', gap: '10px' }}>
              <input 
                type="text" 
                placeholder={role === 'teacher' ? "Ask AI to generate assignment or analyze class data..." : "Ask EduBot a course question or study tip..."} 
                className="input-control" 
                style={{ flex: 1, background: 'rgba(0,0,0,0.3)', color: '#fff' }}
                value={inputQuery}
                onChange={e => setInputQuery(e.target.value)}
              />
              <button type="submit" className="btn" style={{ background: '#a855f7', color: '#fff', border: 'none', borderRadius: '12px', padding: '0 1.25rem', fontWeight: 700 }}>
                <Send style={{ width: '18px', height: '18px' }} />
              </button>
            </form>

          </div>
        ) : (
          /* Tab 2: AI Performance Analysis Engine */
          <div style={{ flex: 1, padding: '2rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Brain style={{ width: '20px', height: '20px', color: '#6366f1' }} /> AI Diagnostic Insights & Performance Analysis
            </h4>

            {/* Insight Card 1 */}
            <div className="glass-card" style={{ background: 'rgba(239, 68, 68, 0.12)', borderColor: '#ef4444', padding: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#f87171', fontWeight: 700, fontSize: '0.95rem', marginBottom: '6px' }}>
                <AlertTriangle style={{ width: '20px', height: '20px' }} /> ⚠️ Performance Risk Alert Detected
              </div>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.88rem', margin: 0 }}>
                Student performance is decreasing in <strong>DBMS-301 (Database Management Systems)</strong> with midterm score at 65%. Attendance is at 72%.
              </p>
            </div>

            {/* Insight Card 2 */}
            <div className="glass-card" style={{ background: 'rgba(99, 102, 241, 0.12)', borderColor: '#6366f1', padding: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#6366f1', fontWeight: 700, fontSize: '0.95rem', marginBottom: '6px' }}>
                <Lightbulb style={{ width: '20px', height: '20px' }} /> 💡 Automated Recommendation
              </div>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.88rem', margin: 0 }}>
                Complete Module 3 (B-Tree Indexing & Relational Algebra) and complete Assignment ASN-03 before August 22nd to recover subject grade.
              </p>
            </div>

            {/* Insight Card 3 */}
            <div className="glass-card" style={{ background: 'rgba(34, 197, 94, 0.12)', borderColor: '#22c55e', padding: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#4ade80', fontWeight: 700, fontSize: '0.95rem', marginBottom: '6px' }}>
                <CheckCircle2 style={{ width: '20px', height: '20px' }} /> ✅ Strong Performance Highlight
              </div>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.88rem', margin: 0 }}>
                Outstanding performance detected in <strong>JAVA-201 (Java Programming)</strong> with 98% assignment score and 96% overall score!
              </p>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
