import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Bot, Sparkles, HelpCircle, ChevronDown, CheckCircle, ShieldCheck, Activity, Award } from 'lucide-react';
import { institutionalInfo } from '../data/mockData';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', role: 'Student', subject: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // FAQ Accordion State
  const [openFaq, setOpenFaq] = useState(0);

  // AI Chat Bot Simulator State
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! I am EduBot, your AI Academic Assistant for Byte Brigade & KIT Biomedical Engineering. How can I assist you with portal features, lab schedules, or MoU partnerships today?' }
  ]);
  const [chatInput, setChatInput] = useState('');

  const faqs = [
    {
      q: 'Where is the institution campus located and what are the main contact numbers?',
      a: `Our main campus is at ${institutionalInfo.collegeName}, ${institutionalInfo.campusAddress} Phone Helplines: ${institutionalInfo.phones.join(', ')} | Email: ${institutionalInfo.emails.join(' / ')}.`
    },
    {
      q: 'What specialized laboratories are available for B.E. Biomedical Engineering students?',
      a: `Students access state-of-the-art facilities including: ${institutionalInfo.laboratories.join(', ')}.`
    },
    {
      q: 'Which healthcare institutions & industries has the department signed MoUs with?',
      a: `Our key MoU partners providing internships and research training include: ${institutionalInfo.mouPartners.join(', ')}.`
    },
    {
      q: 'How does the AI Academic Intelligence Engine identify weak subjects?',
      a: 'The engine continuously analyzes subject midterm scores, assignment completion rates, and exam averages. Any subject dropping below the 72% benchmark is automatically categorized as a weak area, generating targeted practice recommendations.'
    },
    {
      q: 'How do administrators & faculty generate institutional progress reports?',
      a: 'Admins and faculty can click the "Generate Academic Report" button on any student profile. This launches an official print-ready progress report containing GPA breakdowns, attendance logs, risk ratings, and AI advice.'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', role: 'Student', subject: '', message: '' });
    }, 4000);
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput;
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setChatInput('');

    setTimeout(() => {
      let botReply = 'I have logged your request. You can check your student dashboard for live AI recommendations or consult faculty office hours!';
      if (userText.toLowerCase().includes('biomedical') || userText.toLowerCase().includes('bme')) {
        botReply = 'B.E. Biomedical Engineering focuses on the interface between engineering and medical applications, with labs in Physiology, DSP, Microcontrollers, and Image Processing.';
      } else if (userText.toLowerCase().includes('contact') || userText.toLowerCase().includes('phone') || userText.toLowerCase().includes('address')) {
        botReply = `Campus Address: ${institutionalInfo.campusAddress} Hotline: ${institutionalInfo.phones[0]}.`;
      } else if (userText.toLowerCase().includes('mou') || userText.toLowerCase().includes('hospital') || userText.toLowerCase().includes('internship')) {
        botReply = `We have MoUs with leading hospitals like Royal Care, Thyrocare, Ortho-One, and Harvey Biomedical for student internships.`;
      } else if (userText.toLowerCase().includes('attendance')) {
        botReply = 'Attendance is tracked per subject lecture. Keep your attendance above 85% to maintain Low Risk status!';
      }

      setMessages(prev => [...prev, { sender: 'bot', text: botReply }]);
    }, 700);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
      
      {/* Page Title */}
      <div>
        <span className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>
          <Mail style={{ width: '12px', height: '12px' }} /> INSTITUTIONAL SUPPORT & CONTACT CENTER
        </span>
        <h1 style={{ fontSize: '2.4rem' }}>{institutionalInfo.collegeName}</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginTop: '4px' }}>
          Official Education & Research Portal for Byte Brigade • {institutionalInfo.campusAddress}
        </p>
      </div>

      {/* Highlights Banner */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '1.25rem'
      }}>
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(99, 102, 241, 0.2)', padding: '12px', borderRadius: '12px', color: 'var(--primary)' }}>
            <Activity style={{ width: '24px', height: '24px' }} />
          </div>
          <div>
            <h4 style={{ fontSize: '1rem', color: 'var(--text-main)' }}>Biomedical Engineering</h4>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>6 Advanced Research Laboratories</div>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '12px', borderRadius: '12px', color: '#10b981' }}>
            <ShieldCheck style={{ width: '24px', height: '24px' }} />
          </div>
          <div>
            <h4 style={{ fontSize: '1rem', color: 'var(--text-main)' }}>MoU Collaborations</h4>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Royal Care, Thyrocare & Harvey Bio</div>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'rgba(168, 85, 247, 0.2)', padding: '12px', borderRadius: '12px', color: '#a855f7' }}>
            <Award style={{ width: '24px', height: '24px' }} />
          </div>
          <div>
            <h4 style={{ fontSize: '1rem', color: 'var(--text-main)' }}>Accreditation</h4>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>NAAC & AICTE Accredited</div>
          </div>
        </div>
      </div>

      {/* Grid: Form & Info Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        
        {/* Contact Form */}
        <div className="glass-card">
          <h3 style={{ fontSize: '1.4rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Send style={{ width: '20px', height: '20px', color: 'var(--primary)' }} /> Send Institutional Inquiry
          </h3>

          {formSubmitted ? (
            <div style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid #10b981', padding: '1.5rem', borderRadius: '12px', textAlign: 'center' }}>
              <CheckCircle style={{ width: '40px', height: '40px', color: '#10b981', margin: '0 auto 0.75rem' }} />
              <h4 style={{ color: '#34d399', fontSize: '1.1rem' }}>Inquiry Submitted Successfully!</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                Thank you for contacting Byte Brigade & KIT Portal Administration. An advisor will respond within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Your Full Name *</label>
                <input 
                  type="text" 
                  className="input-control" 
                  placeholder="e.g. Alex Morgan"
                  required 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input 
                  type="email" 
                  className="input-control" 
                  placeholder="alex@bytebrigade.edu"
                  required 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>I am a...</label>
                <select 
                  className="input-control"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                >
                  <option value="Student">Student (BME / AIDS / ECE)</option>
                  <option value="Teacher">Faculty / Researcher</option>
                  <option value="Parent">Parent / Guardian</option>
                  <option value="Industry">Industry / MoU Partner</option>
                  <option value="Administrator">Administrator</option>
                </select>
              </div>

              <div className="form-group">
                <label>Subject Topic</label>
                <input 
                  type="text" 
                  className="input-control" 
                  placeholder="e.g. B.E. Biomedical Internship or Lab Inquiry"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Message Content *</label>
                <textarea 
                  className="input-control" 
                  rows={4} 
                  placeholder="Describe your inquiry in detail..."
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                <Send style={{ width: '16px', height: '16px' }} /> Submit Inquiry Ticket
              </button>
            </form>
          )}
        </div>

        {/* Contact Info & AI Bot Launcher */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* AI Support Bot Promotion Card */}
          <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(168, 85, 247, 0.15))', borderColor: 'rgba(99, 102, 241, 0.4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '0.75rem' }}>
              <div style={{ background: 'var(--primary)', padding: '10px', borderRadius: '12px', color: '#fff' }}>
                <Bot style={{ width: '24px', height: '24px' }} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--text-main)' }}>EduBot AI Assistant</h3>
                <span className="badge badge-success" style={{ fontSize: '0.65rem' }}>Available 24/7</span>
              </div>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              Ask questions about B.E. Biomedical Engineering, laboratory schedules, hospital MoU training, and AI study tips.
            </p>
            <button 
              className="btn btn-primary" 
              style={{ width: '100%' }}
              onClick={() => setChatOpen(!chatOpen)}
            >
              <Sparkles style={{ width: '16px', height: '16px' }} /> {chatOpen ? 'Close EduBot Assistant' : 'Launch EduBot AI Assistant'}
            </button>
          </div>

          {/* Institutional Contact Cards */}
          <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.5rem' }}>
              Campus Contact Details
            </h4>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <MapPin style={{ width: '20px', height: '20px', color: 'var(--primary)', marginTop: '2px' }} />
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.92rem' }}>Main Campus Address</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {institutionalInfo.collegeName}, Kannampalayam(Post), Coimbatore - 641 402, Tamil Nadu, India.
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <Phone style={{ width: '20px', height: '20px', color: 'var(--primary)', marginTop: '2px' }} />
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.92rem' }}>Telephones & Helplines</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  0422 236 7890 | +91 99655 90056 | +91 99655 90076 | +91 99655 90035
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <Mail style={{ width: '20px', height: '20px', color: 'var(--primary)', marginTop: '2px' }} />
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.92rem' }}>Official Emails</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {institutionalInfo.emails.join(' / ')}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <Clock style={{ width: '20px', height: '20px', color: 'var(--primary)', marginTop: '2px' }} />
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.92rem' }}>Working Hours</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Monday – Saturday: 8:30 AM – 5:00 PM IST</div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Embedded Live AI Support Chat Modal/Drawer */}
      {chatOpen && (
        <div className="glass-card animate-fade-in" style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          width: '380px',
          height: '480px',
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
          padding: 0,
          overflow: 'hidden'
        }}>
          {/* Chat Header */}
          <div style={{
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            color: '#fff',
            padding: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Bot style={{ width: '20px', height: '20px' }} />
              <div>
                <strong style={{ fontSize: '0.95rem' }}>EduBot Academic AI</strong>
                <div style={{ fontSize: '0.7rem', opacity: 0.9 }}>Online • BME & Academic Support</div>
              </div>
            </div>
            <button onClick={() => setChatOpen(false)} style={{ background: 'none', color: '#fff', fontSize: '1.2rem', fontWeight: 'bold' }}>
              ×
            </button>
          </div>

          {/* Messages Body */}
          <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {messages.map((m, idx) => (
              <div key={idx} style={{
                alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '80%',
                background: m.sender === 'user' ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
                color: m.sender === 'user' ? '#fff' : 'var(--text-main)',
                padding: '0.65rem 0.9rem',
                borderRadius: m.sender === 'user' ? '14px 14px 2px 14px' : '14px 14px 14px 2px',
                fontSize: '0.85rem',
                lineHeight: 1.4
              }}>
                {m.text}
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSendChat} style={{ padding: '0.75rem', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '6px' }}>
            <input 
              type="text" 
              placeholder="Ask EduBot a question..." 
              value={chatInput} 
              onChange={(e) => setChatInput(e.target.value)} 
              className="input-control"
              style={{ fontSize: '0.85rem' }}
            />
            <button type="submit" className="btn btn-primary btn-sm">
              Send
            </button>
          </form>
        </div>
      )}

      {/* FAQ Accordion Section */}
      <section>
        <div style={{ marginBottom: '1.5rem' }}>
          <span className="badge badge-primary" style={{ marginBottom: '0.4rem' }}>
            <HelpCircle style={{ width: '12px', height: '12px' }} /> FREQUENTLY ASKED QUESTIONS
          </span>
          <h2 style={{ fontSize: '1.8rem' }}>Campus Knowledge Base & Department Guidance</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              className="glass-card" 
              style={{ padding: '1rem 1.25rem', cursor: 'pointer' }}
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 600, color: 'var(--text-main)' }}>
                <span>{faq.q}</span>
                <ChevronDown style={{ width: '18px', height: '18px', transform: openFaq === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }} />
              </div>

              {openFaq === i && (
                <p style={{ marginTop: '0.75rem', fontSize: '0.88rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', lineHeight: 1.6 }}>
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
