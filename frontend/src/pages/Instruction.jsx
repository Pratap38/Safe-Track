// src/components/Instruction.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import './instruction.css';
import './home.css'; // Imports the Navbar and Footer styles!

/* =========================================
   NAVIBAR COMPONENT
   ========================================= */
const Navibar = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [instructionText, setInstructionText] = useState('Instruction');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ width: 80, x: 0 });
  const navRefs = useRef([]);
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/' },
    { label: instructionText, path: '/usage' },
    { label: 'About', path: '/about' },
  ];

  useEffect(() => {
    const currentIndex = navItems.findIndex(item => item.path === location.pathname);
    if (currentIndex !== -1) setActiveIndex(currentIndex);
  }, [location.pathname, instructionText]);

  useEffect(() => {
    const el = navRefs.current[activeIndex];
    if (el) {
      const { offsetLeft, offsetWidth } = el;
      setIndicatorStyle({ width: offsetWidth - 16, x: offsetLeft + 8 });
    }
  }, [activeIndex, instructionText]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [mobileOpen]);

  useEffect(() => {
    const interval = setInterval(() => {
      setInstructionText(prev => prev === 'Instruction' ? 'Usage' : 'Instruction');
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleNavClick = (index) => {
    setActiveIndex(index);
    setMobileOpen(false);
  };

  const HamburgerIcon = ({ isOpen }) => (
    <div className="ham-icon">
      <motion.span className="ham-line" animate={isOpen ? { rotate: 45, y: 1 } : { rotate: 0, y: 0 }} transition={{ duration: 0.3 }} />
      <motion.span className="ham-line" animate={isOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }} transition={{ duration: 0.2 }} />
      <motion.span className="ham-line" animate={isOpen ? { rotate: -45, y: -1 } : { rotate: 0, y: 0 }} transition={{ duration: 0.3 }} />
    </div>
  );

  return (
    <>
      <nav className="navbar-fixed">
        <div className="nav-box">
          <div className="nav-content">
            
            {/* Logo */}
            <Link to="/" className="logo-container">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="logo-container">
                <motion.div 
                  className="logo-icon"
                  animate={{ boxShadow: ['0 0 10px rgba(59,130,246,0.4)', '0 0 20px rgba(139,92,246,0.6)', '0 0 10px rgba(59,130,246,0.4)'] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  📍
                </motion.div>
                <span className="logo-text">Safe Tracker</span>
              </motion.div>
            </Link>

            {/* Desktop Nav Items */}
            <div className="desktop-nav">
              <motion.div 
                className="nav-indicator-line"
                animate={{ width: indicatorStyle.width, x: indicatorStyle.x }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              />
              
              {navItems.map((item, index) => (
                <motion.div key={index} ref={el => (navRefs.current[index] = el)} className="nav-item-wrap" whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                  <Link to={item.path} onClick={() => handleNavClick(index)} className={`nav-item ${activeIndex === index ? 'active' : ''}`}>
                    <AnimatePresence>
                      {activeIndex === index && (
                        <motion.div className="nav-active-bg" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} />
                      )}
                    </AnimatePresence>
                    <AnimatePresence mode="wait">
                      <motion.span key={item.label} style={{ position: 'relative', zIndex: 10 }} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
                        {item.label}
                      </motion.span>
                    </AnimatePresence>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Desktop Login Button */}
            <Link to="/login" className="login-wrap">
              <motion.div className="login-btn" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <motion.div className="login-bg-1" animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }} transition={{ duration: 2, repeat: Infinity }} />
                <motion.div className="login-bg-2" animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
                <span className="login-text">Login</span>
                <motion.span className="login-text" animate={{ x: [0, 4, 0] }} transition={{ duration: 1, repeat: Infinity }}>→</motion.span>
              </motion.div>
            </Link>

            {/* Mobile Hamburger */}
            <motion.button onClick={() => setMobileOpen(prev => !prev)} className="hamburger-btn" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <HamburgerIcon isOpen={mobileOpen} />
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div className="mobile-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} />
            <motion.div className="mobile-menu" initial={{ opacity: 0, y: -20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.95 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
              <div style={{ padding: '0.5rem' }}>
                {navItems.map((item, index) => (
                  <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.08 }}>
                    <Link to={item.path} onClick={() => handleNavClick(index)} className={`mobile-nav-item ${activeIndex === index ? 'active' : ''}`}>
                      <span className="m-nav-left">
                        <span className="m-nav-dot">
                          {activeIndex === index && <motion.span className="m-dot-active" layoutId="mobileActiveIndicator" transition={{ type: 'spring', stiffness: 500, damping: 30 }} />}
                        </span>
                        <AnimatePresence mode="wait">
                          <motion.span key={item.label} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.15 }}>
                            {item.label}
                          </motion.span>
                        </AnimatePresence>
                      </span>
                      <motion.span className="m-nav-arrow" animate={activeIndex === index ? { x: [0, 5, 0] } : {}} transition={{ duration: 1, repeat: Infinity }}>→</motion.span>
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="mobile-divider" />
              <div style={{ padding: '0.5rem' }}>
                <Link to="/login" onClick={() => setMobileOpen(false)}>
                  <motion.div className="login-btn" style={{ justifyContent: 'center', padding: '1rem' }} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} whileTap={{ scale: 0.98 }}>
                    <motion.div className="login-bg-1" animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }} transition={{ duration: 2, repeat: Infinity }} />
                    <motion.div className="login-bg-2" animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
                    <span className="login-text" style={{ fontSize: '1rem' }}>Login to Your Account</span>
                    <motion.span className="login-text" animate={{ x: [0, 5, 0] }} transition={{ duration: 1, repeat: Infinity }}>→</motion.span>
                  </motion.div>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

/* =========================================
   FOOTER COMPONENT
   ========================================= */
const Footer = () => {
  const [instructionText, setInstructionText] = useState('Instruction');
  useEffect(() => {
    const interval = setInterval(() => { setInstructionText(prev => prev === 'Instruction' ? 'Usage' : 'Instruction'); }, 2000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [{ label: 'Home', path: '/' }, { label: instructionText, path: '/usage' }, { label: 'About', path: '/about' }];
  const socialLinks = [{ icon: '𝕏', label: 'Twitter', href: '#' }, { icon: '📷', label: 'Instagram', href: '#' }, { icon: '💼', label: 'LinkedIn', href: '#' }, { icon: '🐙', label: 'GitHub', href: '#' }];

  return (
    <footer className="footer-area">
      <div className="footer-top-line" />
      <div className="footer-content">
        
        {/* Brand */}
        <div className="f-col-brand">
          <Link to="/" style={{ textDecoration: 'none' }}>
            <motion.div className="logo-container" style={{ marginBottom: '1rem' }} whileHover={{ scale: 1.02 }}>
              <motion.div className="logo-icon" animate={{ boxShadow: ['0 0 10px rgba(59,130,246,0.3)', '0 0 20px rgba(139,92,246,0.5)', '0 0 10px rgba(59,130,246,0.3)'] }} transition={{ duration: 2, repeat: Infinity }}>📍</motion.div>
              <div>
                <h2 className="logo-text" style={{ fontSize: '1.25rem' }}>Safe Tracker</h2>
                <p style={{ fontSize: '0.75rem', color: '#6b7280', margin: 0 }}>GPS Tracking Solution</p>
              </div>
            </motion.div>
          </Link>
          <p className="f-desc">Build your own GPS tracker with our open-source DIY solution. Track what matters most with precision and privacy.</p>
          <div className="social-links">
            {socialLinks.map((social, index) => (
              <motion.a key={social.label} href={social.href} className="social-btn" whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} aria-label={social.label}>{social.icon}</motion.a>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="f-col-nav">
          <h3 className="f-heading">Navigation</h3>
          <div className="f-links">
            {navItems.map((item, index) => (
              <motion.div key={index} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }} whileHover={{ x: 5 }}>
                <Link to={item.path} className="f-link">
                  <span className="f-link-dot" />{item.label}
                </Link>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/login" className="f-btn">Login <span>→</span></Link>
            </motion.div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="f-col-news">
          <h3 className="f-heading">Stay Updated</h3>
          <p className="f-news-desc">Get notified about new features and updates.</p>
          <div className="f-form">
            <input type="email" placeholder="Enter your email" className="f-input" />
            <motion.button className="f-submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>Subscribe</motion.button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="f-bottom">
        <div className="f-bottom-inner">
          <div className="f-copy">© {new Date().getFullYear()} Safe Tracker. All rights reserved.</div>
          <motion.div className="f-made" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <span>Created with</span>
            <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity }} style={{ color: '#ef4444' }}>❤️</motion.span>
            <span>by</span>
            <motion.span className="f-author" whileHover={{ scale: 1.05 }}>Pratap</motion.span>
          </motion.div>
          <div className="f-legal">
            <Link to="/privacy" className="f-legal-link">Privacy</Link>
            <span className="f-dot">•</span>
            <Link to="/terms" className="f-legal-link">Terms</Link>
          </div>
        </div>
      </div>

      <div className="f-glow-1" />
      <div className="f-glow-2" />
    </footer>
  );
};

/* =========================================
   INSTRUCTION PAGE CONTENT
   ========================================= */
const steps = [
  {
    number: '01',
    icon: '🔌',
    title: 'Device Ko Power Do',
    titleEn: 'Power the Device',
    theme: 'theme-blue',
    content: (
      <>
        <p className="inst-text">
          Tracker ke saath ek <span style={{ color: 'white', fontWeight: 600 }}>USB cable</span> aaya hoga. Isse:
        </p>
        <div className="inst-list">
          {['Power bank se lagao', 'Phone charger (5V) se lagao'].map((item, i) => (
            <div key={i} className="inst-list-item">
              <span className="inst-list-dot" />
              <span className="inst-list-text">{item}</span>
            </div>
          ))}
        </div>
        <div className="inst-alert">
          <span className="inst-alert-icon">💡</span>
          <p className="inst-alert-text">Device mein ek <strong>blue LED</strong> blink karega — matlab device on ho gaya!</p>
        </div>
      </>
    )
  },
  {
    number: '02',
    icon: '📶',
    title: 'WiFi Connect Karo',
    titleEn: 'Connect to WiFi (First Time Only)',
    theme: 'theme-orange',
    content: (
      <>
        <p className="inst-text">Jab pehli baar device on karo, yeh steps follow karo:</p>
        <div className="inst-list">
          {[
            { step: '1', text: 'Apne phone ki WiFi settings kholo' },
            { step: '2', text: '"ESPTrack-Setup" network dikhega — connect karo' },
            { step: '3', text: 'Browser mein likho: 192.168.4.1' },
            { step: '4', text: 'Apna ghar ka WiFi select karo aur password daalo' },
            { step: '5', text: 'Save karo — ho gaya!' },
          ].map((item) => (
            <div key={item.step} className="inst-list-item">
              <span className="inst-list-num">{item.step}</span>
              <span className="inst-list-text">{item.text}</span>
            </div>
          ))}
        </div>
        <div className="inst-alert">
          <span className="inst-alert-icon">✅</span>
          <p className="inst-alert-text">Ab device apne aap WiFi se connect ho jayega — dobara yeh step nahi karni!</p>
        </div>
      </>
    )
  },
  {
    number: '03',
    icon: '🛰️',
    title: 'GPS Fix Hone Do',
    titleEn: 'Wait for GPS Signal',
    theme: 'theme-green',
    content: (
      <>
        <p className="inst-text">
          Device ko <span style={{ color: 'white', fontWeight: 600 }}>khule aasman ke neeche</span> rakho — balcony, window ke paas, ya bahar.
        </p>
        <div className="inst-grid-2">
          {[
            { icon: '⏱️', label: 'Pehli Baar', value: '2-3 minute' },
            { icon: '🟢', label: 'Signal Mila', value: 'Green LED steady' },
          ].map((stat) => (
            <div key={stat.label} className="inst-stat-box">
              <div className="inst-stat-icon">{stat.icon}</div>
              <div className="inst-stat-label">{stat.label}</div>
              <div className="inst-stat-val">{stat.value}</div>
            </div>
          ))}
        </div>
        <div className="inst-alert">
          <span className="inst-alert-icon">💡</span>
          <p className="inst-alert-text">Ghar ke andar GPS thoda slow hota hai — window ke paas rakhne se jaldi fix milti hai!</p>
        </div>
      </>
    )
  },
  {
    number: '04',
    icon: '🗺️',
    title: 'Dashboard Pe Dekho',
    titleEn: 'View Location on Dashboard',
    theme: 'theme-purple',
    content: (
      <>
        <p className="inst-text">Apne phone ya computer mein yeh link kholo:</p>
        <a href="https://track-test-urn9.onrender.com" target="_blank" rel="noopener noreferrer" className="inst-link-box">
          <span className="inst-alert-icon">🌐</span>
          <span className="inst-link-text">track-test-urn9.onrender.com</span>
        </a>
        <div className="inst-list">
          {[
            'Apni ID aur Password se login karo',
            'Dashboard pe aapka device dikhega',
            'Device ke naam pe click karo',
            'Live map pe location dekho! 🗺️',
          ].map((item, i) => (
            <div key={i} className="inst-list-item">
              <span className="inst-list-num">{i + 1}</span>
              <span className="inst-list-text">{item}</span>
            </div>
          ))}
        </div>
      </>
    )
  },
];

const faqs = [
  { q: 'Device WiFi se dur ho gaya toh?', a: 'Jab wapas WiFi range mein aayega, apne aap connect ho jayega! Koi manual kaam nahi hai.' },
  { q: 'Naya WiFi add karna ho toh?', a: 'Device ko restart karo — dobara "ESPTrack-Setup" network aayega, wahan naya WiFi add karo!' },
  { q: 'Location update kitni baar hoti hai?', a: 'Har 10 second mein location automatically update hoti hai — bilkul live!' },
  { q: 'Koi dikkat ho toh?', a: 'Hamse contact karo — hum help karenge! 😊 Hum always available hain aapki help ke liye.' },
];

const InstructionContent = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  const activeTheme = steps[activeStep].theme;

  return (
    <div className="inst-container">
      {/* Backgrounds */}
      <div className="inst-bg-overlay"><div className="inst-bg-pattern" /></div>
      <motion.div 
        className="inst-ambient-glow"
        animate={{ opacity: [0.08, 0.15, 0.08] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="inst-wrapper">
        
        {/* Header */}
        <motion.div className="inst-header" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <motion.div className="inst-badge" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
            <motion.span 
              style={{ width: '8px', height: '8px', background: '#f97316', borderRadius: '50%' }}
              animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }} 
              transition={{ duration: 1.5, repeat: Infinity }} 
            />
            <span className="inst-badge-text">SafeTrack Setup Guide</span>
          </motion.div>

          <h1 className="inst-title">
            Namaste! 👋<br />
            <span className="inst-title-grad">Apka SafeTrack</span><br />
            <span className="inst-title-sub">aa gaya hai!</span>
          </h1>

          <p className="inst-subtitle">
            Yeh ek chhota sa device hai jo aapke family member ki{' '}
            <span style={{ color: 'white', fontWeight: 500 }}>real-time location</span> aapko phone ya computer pe dikhata hai —
            chahe woh school mein ho, office mein ho, ya kahin bhi!
          </p>
        </motion.div>

        {/* Step Tabs */}
        <div className="inst-tabs">
          {steps.map((step, index) => {
            const isActive = activeStep === index;
            return (
              <motion.button
                key={index}
                onClick={() => setActiveStep(index)}
                className={`inst-tab-btn ${step.theme} ${isActive ? 'active' : ''}`}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="inst-tab-icon">{step.icon}</span>
                <span className="inst-tab-text-desktop">Step {step.number}</span>
                <span className="inst-tab-text-mobile">{step.number}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Active Step Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.4 }}
            className={`inst-card ${activeTheme}`}
          >
            <div className="inst-watermark">{steps[activeStep].number}</div>

            <div className="inst-card-header">
              <div className="inst-card-icon">{steps[activeStep].icon}</div>
              <div>
                <div className="inst-card-step-title">Step {steps[activeStep].number} — {steps[activeStep].titleEn}</div>
                <h2 className="inst-card-title">{steps[activeStep].title}</h2>
              </div>
            </div>

            <div>{steps[activeStep].content}</div>

            {/* Nav Buttons Inside Card */}
            <div className="inst-card-nav">
              <motion.button
                onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
                disabled={activeStep === 0}
                className="inst-nav-btn inst-nav-prev"
                whileHover={{ x: -3 }} whileTap={{ scale: 0.97 }}
              >
                ← Pehla Step
              </motion.button>

              <div className="inst-dots">
                {steps.map((step, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveStep(i)}
                    className={`inst-dot ${step.theme} ${i === activeStep ? 'active' : ''}`}
                  />
                ))}
              </div>

              <motion.button
                onClick={() => setActiveStep(prev => Math.min(steps.length - 1, prev + 1))}
                disabled={activeStep === steps.length - 1}
                className="inst-nav-btn inst-nav-next"
                whileHover={{ x: 3 }} whileTap={{ scale: 0.97 }}
              >
                Agla Step →
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Status Table */}
        <motion.div className="inst-table-wrap" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <h2 className="inst-section-title">Kab Online, Kab Offline?</h2>
          <div className="inst-table">
            <div className="inst-t-row inst-t-head">
              <div className="inst-t-th">Status</div>
              <div className="inst-t-th">Matlab</div>
            </div>
            {[
              { icon: '🟢', status: 'Online', meaning: 'Device chal raha hai, location aa rahi hai', colorClass: 'status-online' },
              { icon: '🔴', status: 'Offline', meaning: 'Device band hai ya WiFi nahi hai', colorClass: 'status-offline' },
            ].map((row, i) => (
              <div key={i} className="inst-t-row inst-t-row-inner">
                <div className="inst-t-td">
                  <span style={{ fontSize: '1.125rem' }}>{row.icon}</span>
                  <span className={row.colorClass}>{row.status}</span>
                </div>
                <div className="inst-t-td">{row.meaning}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          <h2 className="inst-section-title">Aksar Pooche Jaane Wale Sawaal ❓</h2>
          <div className="inst-faq-list">
            {faqs.map((faq, index) => (
              <motion.div key={index} className="inst-faq-item" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * index }}>
                <button onClick={() => setOpenFaq(openFaq === index ? null : index)} className="inst-faq-btn">
                  <span className="inst-faq-q">Q: {faq.q}</span>
                  <motion.span className="inst-faq-icon" animate={{ rotate: openFaq === index ? 45 : 0 }} transition={{ duration: 0.2 }}>+</motion.span>
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                      <div className="inst-faq-content">
                        <p className="inst-faq-a"><span style={{ color: '#fb923c', fontWeight: 600 }}>A: </span>{faq.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Footer CTA */}
        <motion.div className="inst-cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
          <div className="inst-cta-icon">🎉</div>
          <h3 className="inst-cta-title">Sab Set Ho Gaya!</h3>
          <p className="inst-cta-desc">Ab aap apne family ka real-time location dekh sakte hain. Koi bhi sawaal ho toh hum yahan hain!</p>
          <motion.a
            href="https://track-test-urn9.onrender.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inst-cta-btn"
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          >
            Dashboard Kholo
            <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1, repeat: Infinity }}>→</motion.span>
          </motion.a>
        </motion.div>

      </div>
    </div>
  );
};

/* =========================================
   MAIN WRAPPER COMPONENT
   ========================================= */
function Instruction() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'black' }}>
      <Navibar />
      <main style={{ flexGrow: 1 }}>
        <InstructionContent />
      </main>
      <Footer />
    </div>
  );
}

export default Instruction;