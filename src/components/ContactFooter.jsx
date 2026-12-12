import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const CHAT_PROMPTS = [
  {
    q: 'Tell me about Harsh’s Infosys internship',
    a: 'Harsh interned as a Full Stack Web Developer at Infosys Limited (Aug–Oct 2025), building the Pet Adoption and Rescue Management Portal using Django, Django REST Framework, PostgreSQL, JWT auth, and automated email alert workflows.',
  },
  {
    q: 'What are Harsh’s core tech stacks?',
    a: 'Languages: Python, C++, C, SQL. Web & Backend: React.js, Django, DRF, HTML/CSS/JS, JWT. Databases: PostgreSQL, MySQL. Analytics: Pandas, NumPy, Matplotlib, Tableau, Excel.',
  },
  {
    q: 'Show Education & CGPA',
    a: 'Harsh is pursuing B.Tech in Computer Science (2022–2026) at Medicaps University, Indore with a 7.35 / 10 CGPA, following Higher Secondary at Sanmati HS School (2021–2022).',
  },
  {
    q: 'How can I contact Harsh?',
    a: `Email ${PROFILE.email} or call ${PROFILE.phone}. Links to GitHub, LinkedIn, and his Resume PDF are also available right on this page.`,
  },
];

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [chatOpen, setChatOpen] = useState(false);
  const [chatHistory, setChatHistory] = useState([
    {
      role: 'bot',
      text: "Hi! I'm Harsh's Portfolio Assistant. Pick a question below to explore his stack, Infosys internship, projects, or education.",
    },
  ]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const handlePromptClick = (item) => {
    setChatHistory((prev) => [
      ...prev,
      { role: 'user', text: item.q },
      { role: 'bot', text: item.a },
    ]);
  };

  return (
    <>
      <section id="contact" className="container-editorial contact-section">
        <div>
          <div className="editorial-eyebrow">CONTACT</div>
          <h2 className="editorial-title">
            Let&apos;s <span className="serif-italic-crimson">Connect</span>
          </h2>
        </div>

        <div className="contact-grid">
          <div style={{ display: 'grid', gap: '1.15rem' }}>
            <p style={{ color: 'var(--ink-body)', maxWidth: '46ch' }}>
              Seeking entry-level Software Engineering, Full-Stack (Django / React), or Data Analytics opportunities. Feel free to reach out directly or grab my resume.
            </p>

            <div style={{ display: 'grid', gap: '0.65rem', fontSize: '0.94rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem' }}>
                <Mail size={16} color="#8F7430" aria-hidden="true" />
                <span style={{ fontWeight: 500 }}>{PROFILE.email}</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    padding: '0.2rem 0.65rem',
                    borderRadius: '999px',
                    border: '1px solid #E3D6B0',
                    background: '#FAF5E4',
                    fontSize: '0.75rem',
                  }}
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Phone size={16} color="#8F7430" aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', paddingTop: '0.25rem' }}>
              <a
                href={PROFILE.github.url}
                target="_blank"
                rel="noreferrer"
                className="status-pill-light"
                style={{ padding: '0.55rem 1rem', fontSize: '0.82rem', textTransform: 'none', letterSpacing: 0 }}
              >
                <Github size={15} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin.url}
                target="_blank"
                rel="noreferrer"
                className="status-pill-light"
                style={{ padding: '0.55rem 1rem', fontSize: '0.82rem', textTransform: 'none', letterSpacing: 0 }}
              >
                <Linkedin size={15} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.resumeUrl}
                download="Harsh_Mandloi_Resume.pdf"
                className="btn-obsidian"
                style={{ padding: '0.55rem 1.15rem', fontSize: '0.84rem' }}
              >
                <Download size={15} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.8rem' }}>
            <input
              type="text"
              required
              placeholder="Your Name"
              aria-label="Your Name"
              className="editorial-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="email"
              required
              placeholder="Your Email"
              aria-label="Your Email"
              className="editorial-input"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
            />
            <textarea
              rows={3}
              required
              placeholder="Tell me about the role or project..."
              aria-label="Message"
              className="editorial-input"
              style={{ resize: 'vertical' }}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button type="submit" className="btn-obsidian">
              <Send size={15} aria-hidden="true" />
              <span>{submitted ? 'Email Draft Opened!' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </section>

      <footer className="editorial-footer">
        <div className="container-editorial footer-inner">
          <nav aria-label="Footer navigation" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem' }}>
            <a href="#home">Home</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
            <a href={PROFILE.resumeUrl} download="Harsh_Mandloi_Resume.pdf">
              Resume
            </a>
          </nav>
          <span>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</span>
        </div>
      </footer>

      {/* Floating Portfolio Assistant Button & Drawer */}
      <button
        type="button"
        className="chat-fab"
        onClick={() => setChatOpen((prev) => !prev)}
        aria-label={chatOpen ? "Close Harsh's portfolio assistant" : "Open Harsh's portfolio assistant"}
        aria-expanded={chatOpen}
      >
        {chatOpen ? <X size={21} /> : <MessageCircle size={21} />}
      </button>

      <AnimatePresence>
        {chatOpen && (
          <motion.div
            className="chat-drawer"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label="Harsh Mandloi Portfolio Assistant"
          >
            <div
              style={{
                background: '#FAF5E4',
                color: '#1C1B17',
                borderBottom: '1px solid #E3D6B0',
                padding: '0.85rem 1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Harsh&apos;s Assistant</div>
                <div style={{ fontSize: '0.72rem', color: '#787366' }}>
                  Quick Portfolio Q&amp;A
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Close assistant"
                style={{ background: 'transparent', border: 'none', color: '#1C1B17' }}
              >
                <X size={16} />
              </button>
            </div>

            <div
              style={{
                padding: '0.9rem',
                maxHeight: '230px',
                overflowY: 'auto',
                display: 'grid',
                gap: '0.6rem',
                background: '#FFFFFF',
              }}
            >
              {chatHistory.map((msg, idx) => (
                <div
                  key={idx}
                  style={{
                    justifySelf: msg.role === 'user' ? 'end' : 'start',
                    maxWidth: '88%',
                    padding: '0.55rem 0.78rem',
                    borderRadius: '0.75rem',
                    fontSize: '0.8rem',
                    lineHeight: 1.45,
                    background: msg.role === 'user' ? '#F3E9CA' : '#FAF5E4',
                    color: '#1C1B17',
                    border: '1px solid #E3D6B0',
                  }}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div
              style={{
                padding: '0.75rem',
                borderTop: '1px solid #E3D6B0',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.4rem',
                background: '#FAF5E4',
              }}
            >
              {CHAT_PROMPTS.map((item) => (
                <button
                  key={item.q}
                  type="button"
                  onClick={() => handlePromptClick(item)}
                  style={{
                    padding: '0.32rem 0.65rem',
                    borderRadius: '999px',
                    border: '1px solid #D9CA9E',
                    background: '#FFFFFF',
                    fontSize: '0.72rem',
                    color: '#1C1B17',
                    textAlign: 'left',
                  }}
                >
                  {item.q}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
