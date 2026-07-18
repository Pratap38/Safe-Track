// src/components/About.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import './about.css';
import './home.css'; // For Navbar and Footer styles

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

  const navItems = [{ label: 'Home', path: '/' }, { label: instructionText, path: '/usage' }, { label: 'About', path: '/about' }];

  useEffect(() => {
    const currentIndex = navItems.findIndex(item => item.path === location.pathname);
    if (currentIndex !== -1) setActiveIndex(currentIndex);
  }, [location.pathname, instructionText]);

  useEffect(() => {
    const el = navRefs.current[activeIndex];
    if (el) { setIndicatorStyle({ width: el.offsetWidth - 16, x: el.offsetLeft + 8 }); }
  }, [activeIndex, instructionText]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : 'unset';
    return () => { document.body.style.overflow = 'unset'; };
  }, [mobileOpen]);

  useEffect(() => {
    const interval = setInterval(() => { setInstructionText(prev => prev === 'Instruction' ? 'Usage' : 'Instruction'); }, 2000);
    return () => clearInterval(interval);
  }, []);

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
            <Link to="/" className="logo-container">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="logo-container">
                <motion.div className="logo-icon" animate={{ boxShadow: ['0 0 10px rgba(59,130,246,0.4)', '0 0 20px rgba(139,92,246,0.6)', '0 0 10px rgba(59,130,246,0.4)'] }} transition={{ duration: 1.5, repeat: Infinity }}>📍</motion.div>
                <span className="logo-text">Safe Tracker</span>
              </motion.div>
            </Link>
            <div className="desktop-nav">
              <motion.div className="nav-indicator-line" animate={{ width: indicatorStyle.width, x: indicatorStyle.x }} transition={{ type: 'spring', stiffness: 400, damping: 25 }} />
              {navItems.map((item, index) => (
                <motion.div key={index} ref={el => (navRefs.current[index] = el)} className="nav-item-wrap" whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                  <Link to={item.path} onClick={() => { setActiveIndex(index); setMobileOpen(false); }} className={`nav-item ${activeIndex === index ? 'active' : ''}`}>
                    <AnimatePresence>{activeIndex === index && <motion.div className="nav-active-bg" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} />}</AnimatePresence>
                    <AnimatePresence mode="wait"><motion.span key={item.label} style={{ position: 'relative', zIndex: 10 }} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>{item.label}</motion.span></AnimatePresence>
                  </Link>
                </motion.div>
              ))}
            </div>
            <Link to="/login" className="login-wrap">
              <motion.div className="login-btn" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <motion.div className="login-bg-1" animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }} transition={{ duration: 2, repeat: Infinity }} />
                <motion.div className="login-bg-2" animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
                <span className="login-text">Login</span>
                <motion.span className="login-text" animate={{ x: [0, 4, 0] }} transition={{ duration: 1, repeat: Infinity }}>→</motion.span>
              </motion.div>
            </Link>
            <motion.button onClick={() => setMobileOpen(prev => !prev)} className="hamburger-btn" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <HamburgerIcon isOpen={mobileOpen} />
            </motion.button>
          </div>
        </div>
      </nav>
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div className="mobile-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} />
            <motion.div className="mobile-menu" initial={{ opacity: 0, y: -20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.95 }} transition={{ duration: 0.3, ease: 'easeOut' }}>
              <div style={{ padding: '0.5rem' }}>
                {navItems.map((item, index) => (
                  <motion.div key={index} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.08 }}>
                    <Link to={item.path} onClick={() => { setActiveIndex(index); setMobileOpen(false); }} className={`mobile-nav-item ${activeIndex === index ? 'active' : ''}`}>
                      <span className="m-nav-left">
                        <span className="m-nav-dot">{activeIndex === index && <motion.span className="m-dot-active" layoutId="mobileActiveIndicator" transition={{ type: 'spring', stiffness: 500, damping: 30 }} />}</span>
                        <AnimatePresence mode="wait"><motion.span key={item.label} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.15 }}>{item.label}</motion.span></AnimatePresence>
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
        <div className="f-col-nav">
          <h3 className="f-heading">Navigation</h3>
          <div className="f-links">
            {navItems.map((item, index) => (
              <motion.div key={index} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }} whileHover={{ x: 5 }}>
                <Link to={item.path} className="f-link"><span className="f-link-dot" />{item.label}</Link>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/login" className="f-btn">Login <span>→</span></Link>
            </motion.div>
          </div>
        </div>
        <div className="f-col-news">
          <h3 className="f-heading">Stay Updated</h3>
          <p className="f-news-desc">Get notified about new features and updates.</p>
          <div className="f-form">
            <input type="email" placeholder="Enter your email" className="f-input" />
            <motion.button className="f-submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>Subscribe</motion.button>
          </div>
        </div>
      </div>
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
      <div className="f-glow-1" /><div className="f-glow-2" />
    </footer>
  );
};

/* =========================================
   ABOUT PAGE CONTENT
   ========================================= */
const AboutContent = () => {
  const [activeUseCase, setActiveUseCase] = useState(0);
  const [currentLocation, setCurrentLocation] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLocation({ x: 30 + Math.random() * 40, y: 30 + Math.random() * 40 });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => { setActiveUseCase(prev => (prev + 1) % useCases.length); }, 4000);
    return () => clearInterval(interval);
  }, []);

  const useCases = [
    { icon: '🎓', title: 'College Students', description: 'Track your daughter safely as she commutes to college. Get real-time location updates and arrival notifications.', color: 'blue' },
    { icon: '💼', title: 'Working Women', description: 'Ensure safety during late-night work shifts. Share live location with family during commute.', color: 'purple' },
    { icon: '🚶‍♀️', title: 'Daily Commuters', description: 'Peace of mind for daily travelers using public transport. SOS alerts in emergency situations.', color: 'pink' },
    { icon: '✈️', title: 'Travelers', description: 'Stay connected during solo trips. Share your journey with loved ones in real-time.', color: 'cyan' }
  ];

  const stats = [
    { value: '10K+', label: 'Women Protected' },
    { value: '50K+', label: 'Safe Journeys' },
    { value: '99.9%', label: 'Uptime' },
    { value: '< 5s', label: 'Alert Response' }
  ];

  return (
    <div className="about-container">
      
      {/* Background Elements */}
      <div className="about-bg-overlay"><div className="about-bg-pattern" /></div>
      <motion.div className="about-orb-top" animate={{ x: [0, 50, 0], y: [0, 30, 0] }} transition={{ duration: 10, repeat: Infinity }} />
      <motion.div className="about-orb-bottom" animate={{ x: [0, -50, 0], y: [0, -30, 0] }} transition={{ duration: 10, repeat: Infinity, delay: 2 }} />

      <div className="about-wrapper">
        
        {/* HERO SECTION */}
        <div className="about-hero-grid">
          
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <motion.div className="about-badge" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
              <span className="about-badge-icon">🛡️</span>
              <span className="about-badge-text">Safety First</span>
            </motion.div>

            <h1 className="about-h1">
              Keeping Your<br />
              <span className="about-h1-grad">Loved Ones Safe</span>
            </h1>

            <p className="about-hero-desc">
              SafeTrack is designed with one mission — to ensure the safety of women 
              and girls during their daily commute to <span className="text-pink-hl">college</span>, 
              <span className="text-purple-hl"> work</span>, or anywhere they go. 
              Give your family peace of mind with real-time location tracking.
            </p>

            <div className="about-cta-group">
              <motion.button className="about-btn-primary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                Start Protecting Now
              </motion.button>
              <motion.button className="about-btn-secondary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <span>How It Works</span><span>→</span>
              </motion.button>
            </div>

            <div className="about-trust-badges">
              <div className="about-trust-item"><span className="text-green-check">✓</span><span>No Monthly Fees</span></div>
              <div className="about-trust-item"><span className="text-green-check">✓</span><span>Easy Setup</span></div>
              <div className="about-trust-item"><span className="text-green-check">✓</span><span>24/7 Tracking</span></div>
            </div>
          </motion.div>

          {/* Map Visualization */}
          <motion.div className="relative" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
            <div className="about-map-box">
              <div className="map-container">
                <div className="map-svg-bg">
                  <svg className="map-svg-path" viewBox="0 0 400 300">
                    {[...Array(10)].map((_, i) => (
                      <g key={i}>
                        <line x1={i * 40} y1="0" x2={i * 40} y2="300" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                        <line x1="0" y1={i * 30} x2="400" y2={i * 30} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                      </g>
                    ))}
                    <path d="M0,150 Q100,150 150,100 T250,120 T400,80" stroke="rgba(255,255,255,0.2)" strokeWidth="4" fill="none" />
                    <path d="M50,0 Q80,100 120,150 T180,250 T250,300" stroke="rgba(255,255,255,0.2)" strokeWidth="3" fill="none" />
                    <path d="M300,0 Q280,80 260,150 T300,220 T350,300" stroke="rgba(255,255,255,0.2)" strokeWidth="3" fill="none" />
                    <rect x="60" y="60" width="30" height="30" fill="rgba(255,255,255,0.1)" rx="4"/>
                    <rect x="200" y="180" width="40" height="25" fill="rgba(255,255,255,0.1)" rx="4"/>
                    <rect x="300" y="100" width="35" height="35" fill="rgba(255,255,255,0.1)" rx="4"/>
                    <rect x="120" y="200" width="25" height="30" fill="rgba(255,255,255,0.1)" rx="4"/>
                  </svg>
                </div>

                <svg className="map-svg-path" viewBox="0 0 100 100">
                  <motion.path d="M20,80 Q30,60 40,55 T55,45 T65,35" stroke="url(#pathGradient)" strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="5,3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, repeat: Infinity, repeatType: 'loop' }} />
                  <defs>
                    <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ec4899" /><stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>

                <motion.div className="map-pin-home" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 }}>
                  <div className="pin-icon-home">🏠</div><div className="pin-label-home">Home</div>
                </motion.div>

                <motion.div className="map-pin-dest" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.7 }}>
                  <div className="pin-icon-dest">🎓</div><div className="pin-label-dest">College</div>
                </motion.div>

                <motion.div className="map-pin-current" animate={{ left: `${currentLocation.x}%`, top: `${currentLocation.y}%` }} transition={{ duration: 2, ease: 'easeInOut' }}>
                  {[...Array(3)].map((_, i) => (
                    <motion.div key={i} className="pulse-ring" initial={{ width: 20, height: 20, opacity: 1 }} animate={{ width: 60 + i * 20, height: 60 + i * 20, opacity: 0 }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }} />
                  ))}
                  <motion.div className="current-dot" animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 1, repeat: Infinity }}>👩</motion.div>
                </motion.div>

                <div className="map-status-bar">
                  <div className="msb-left"><span className="msb-dot" /><span className="msb-text">Live Tracking</span></div>
                  <div className="msb-time">Updated 2s ago</div>
                </div>
              </div>

              <div className="map-info-grid">
                <motion.div className="map-info-card" whileHover={{ scale: 1.05 }}><div className="mic-val">2.3</div><div className="mic-lbl">km away</div></motion.div>
                <motion.div className="map-info-card" whileHover={{ scale: 1.05 }}><div className="mic-val mic-val-safe">Safe</div><div className="mic-lbl">Status</div></motion.div>
                <motion.div className="map-info-card" whileHover={{ scale: 1.05 }}><div className="mic-val">12m</div><div className="mic-lbl">ETA</div></motion.div>
              </div>
            </div>

            <motion.div className="floating-notif" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
              <span className="fn-icon">✅</span>
              <div><div className="fn-title">Arrived Safely</div><div className="fn-sub">College Campus</div></div>
            </motion.div>
          </motion.div>
        </div>

        {/* USE CASES SECTION */}
        <motion.div className="mb-[6rem]" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <div className="section-header">
            <h2 className="section-h2">Who Is SafeTrack For?</h2>
            <p className="section-p">Designed for every woman who deserves to feel safe, anywhere, anytime.</p>
          </div>

          <div className="uc-grid">
            {useCases.map((uc, index) => {
              const isActive = activeUseCase === index;
              return (
                <motion.div key={uc.title} className={`uc-card theme-${uc.color} ${isActive ? 'active' : ''}`} onClick={() => setActiveUseCase(index)} whileHover={{ y: -5 }} whileTap={{ scale: 0.98 }}>
                  <div style={{ position: 'relative', zIndex: 10 }}>
                    <motion.div className="uc-icon" animate={isActive ? { scale: [1, 1.2, 1] } : {}} transition={{ duration: 0.5 }}>{uc.icon}</motion.div>
                    <h3 className="uc-title">{uc.title}</h3>
                    <p className="uc-desc">{uc.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={activeUseCase} className="uc-mobile-desc" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              {useCases[activeUseCase].description}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* STATS SECTION */}
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <div className="stats-banner">
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <motion.div key={stat.label} className="stat-item" initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
                  <motion.div className="stat-val" whileHover={{ scale: 1.1 }}>{stat.value}</motion.div>
                  <div className="stat-lbl">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* HOW IT WORKS */}
        <motion.div className="mb-[6rem]" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <div className="section-header">
            <h2 className="section-h2">How It Works</h2>
            <p className="section-p">Simple setup, powerful protection.</p>
          </div>

          <div className="hw-grid">
            {[
              { step: '01', icon: '📦', title: 'Get the Device', description: 'Build your own tracker using our guide or get a pre-built device.' },
              { step: '02', icon: '📱', title: 'Setup the App', description: 'Download the app, connect the device, and add family members.' },
              { step: '03', icon: '🛡️', title: 'Stay Protected', description: 'Carry the device and your family can track you in real-time.' }
            ].map((item, index) => (
              <motion.div key={item.step} className="hw-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.2 }} whileHover={{ y: -5 }}>
                <div className="hw-step-num">{item.step}</div>
                {index < 2 && <div className="hw-connector" />}
                <motion.div className="hw-icon" animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}>{item.icon}</motion.div>
                <h3 className="hw-title">{item.title}</h3>
                <p className="hw-desc">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA SECTION */}
        <motion.div className="bcta-box" initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <div className="bcta-bg-grad" /><div className="bcta-bg-dark" /><div className="bcta-border" />
          
          <div className="bcta-content">
            <motion.div className="bcta-icon" animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }} transition={{ duration: 3, repeat: Infinity }}>🛡️</motion.div>
            <h2 className="bcta-title">Start Protecting Your <span style={{ color: '#ec4899' }}>Loved Ones</span> Today</h2>
            <p className="bcta-desc">Don't wait for an emergency. Give your family the peace of mind they deserve with real-time location tracking and instant SOS alerts.</p>
            
            <div className="bcta-btn-group">
              <motion.button className="bcta-btn-primary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Get SafeTrack Now</motion.button>
              <motion.button className="bcta-btn-secondary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Contact Us</motion.button>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

/* =========================================
   MAIN WRAPPER COMPONENT
   ========================================= */
function About() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'black' }}>
      <Navibar />
      <main style={{ flexGrow: 1 }}>
        <AboutContent />
      </main>
      <Footer />
    </div>
  );
}

export default About;