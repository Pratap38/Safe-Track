// src/pages/Home.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import './home.css';

/* =========================================
   SVG ICONS & PAGE LOADER
   ========================================= */
const IconBeacon = () => (
  <svg viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" style={{width: '100%', height: '100%'}}>
    <path d="M25 5C14 5 5 14 5 25" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" style={{opacity: 0.3}} />
    <path d="M25 5C36 5 45 14 45 25" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" style={{opacity: 0.3}} />
    <path d="M25 10C16.7 10 10 16.7 10 25" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" style={{opacity: 0.5}} />
    <path d="M25 10C33.3 10 40 16.7 40 25" stroke="#3b82f6" strokeWidth="1.5" strokeLinecap="round" style={{opacity: 0.5}} />
    <path d="M25 15C19.5 15 15 19.5 15 25" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" style={{opacity: 0.7}} />
    <path d="M25 15C30.5 15 35 19.5 35 25" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" style={{opacity: 0.7}} />
    <circle cx="25" cy="25" r="6" fill="#3b82f6" />
    <circle cx="25" cy="25" r="3" fill="white" />
    <path d="M25 31V42" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="25" cy="44" r="2" fill="#3b82f6" style={{opacity: 0.6}} />
  </svg>
);

function PageLoader({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2500); // 2.5 seconds loading time
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="page-loader">
      <div className="page-loader-content">
        <div className="loader-logo">
          <div className="loader-pulse-ring loader-pulse-1" />
          <div className="loader-pulse-ring loader-pulse-2" />
          <div className="loader-pulse-ring loader-pulse-3" />
          <div className="loader-icon">
            <IconBeacon />
          </div>
        </div>
        <h1 className="loader-brand">
          Safe<span>Track</span>
        </h1>
        <p className="loader-tagline">Location Intelligence</p>
        <div className="loader-bar">
          <div className="loader-bar-fill" />
        </div>
      </div>
    </div>
  );
}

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
   HERO SECTION
   ========================================= */
const HeroSection = () => {
  const [activeComponent, setActiveComponent] = useState(0);

  const components = [
    {
      id: 0, name: 'ESP8266', subtitle: 'WiFi Module',
      description: 'Powerful WiFi-enabled microcontroller with 802.11 b/g/n connectivity. The brain of your tracker.',
      image: '/images/nodemodule.png', color: 'blue',
      specs: ['160 MHz CPU', '4MB Flash', 'WiFi Built-in', '17 GPIO Pins'], icon: '📡'
    },
    {
      id: 1, name: 'NEO-6M', subtitle: 'GPS Module',
      description: 'High-performance GPS receiver with 50 channels. Track location with 2.5m accuracy anywhere.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg8nrEfqvxJqMxPQRZvk8UmgWcwRvV_g9mqw&s', color: 'green',
      specs: ['50 Channels', '2.5m Accuracy', '-162 dBm', '5Hz Update'], icon: '🛰️'
    },
    {
      id: 2, name: 'TP4056', subtitle: 'Charger Module',
      description: 'Safe LiPo battery charging with overcharge and over-discharge protection. USB powered.',
      image: 'https://ielectrony.com/wp-content/uploads/2022/12/10-5-TYPE-C-USB-18_-1.webp', color: 'orange',
      specs: ['1A Charging', 'USB-C Input', 'LED Indicators', 'Protection IC'], icon: '⚡'
    },
    {
      id: 3, name: 'LiPo Battery', subtitle: '3.7V 1000mAh',
      description: 'Compact lithium polymer battery providing days of tracking on a single charge.',
      image: 'https://www.lipobatteries.net/wp-content/uploads/2021/01/LiPo-Battery-LP18650A-3200mAh.jpg', color: 'purple',
      specs: ['1000mAh', '3.7V Output', 'Rechargeable', 'Compact Size'], icon: '🔋'
    }
  ];

  const currentComponent = components[activeComponent];
  const themeClass = `theme-${currentComponent.color}`;

  return (
    <div className={`home-container ${themeClass}`} style={{ paddingTop: '6rem' }}>
      <div className="bg-grid-overlay"><div className="bg-grid-pattern" /></div>
      <motion.div className="gradient-orb orb-1" animate={{ x: [0, 30, 0], y: [0, 20, 0] }} transition={{ duration: 8, repeat: Infinity }} />
      <motion.div className="gradient-orb orb-2" animate={{ x: [0, -30, 0], y: [0, -20, 0] }} transition={{ duration: 8, repeat: Infinity, delay: 1 }} />

      <div className="main-wrapper">
        <motion.div className="hero-header" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <motion.div className="badge-pill" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
            <span className="pulse-dot" />
            <span className="badge-text">Open Source Hardware</span>
          </motion.div>
          <h1 className="main-title">Build Your Own<br /><span className="title-gradient">GPS Tracker</span></h1>
          <p className="subtitle">A complete DIY IoT tracking solution. Combine WiFi connectivity, GPS precision, and portable power in one compact device.</p>
          <div><motion.button className="cta-button" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Get Started</motion.button></div>
        </motion.div>

        <div className="content-grid">
          <motion.div className="selector-col" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
            <h2 className="section-title">What's Inside</h2>
            <div className="component-list">
              {components.map((component, index) => {
                const isActive = activeComponent === index;
                const rowTheme = `theme-${component.color}`;
                return (
                  <motion.div key={component.id} className={`component-card ${isActive ? 'active' : ''} ${rowTheme}`} onClick={() => setActiveComponent(index)} whileHover={{ x: 5 }} whileTap={{ scale: 0.98 }}>
                    {isActive && <motion.div className="active-indicator" layoutId="activeIndicator" />}
                    <div className="card-flex">
                      <div className={`card-icon ${isActive ? '' : 'inactive'}`}>{component.icon}</div>
                      <div className="card-content">
                        <div className="card-header-row">
                          <h3 className="card-name">{component.name}</h3>
                          <span className="card-subtitle">{component.subtitle}</span>
                        </div>
                        <p className="card-desc">{component.description}</p>
                      </div>
                      <motion.div className="card-arrow" animate={{ x: isActive ? 5 : 0 }}>→</motion.div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div className="display-col" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.5 }}>
            <div className="display-box">
              <div className="floating-particles">
                {[...Array(6)].map((_, i) => (
                  <motion.div key={i} className="particle p-small" style={{ left: `${20 + i * 12}%`, top: `${10 + (i % 3) * 25}%` }} animate={{ y: [0, -15, 0], opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 2 + i * 0.5, repeat: Infinity, delay: i * 0.2 }} />
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={activeComponent} className="image-container" initial={{ opacity: 0, scale: 0.8, rotateY: -20 }} animate={{ opacity: 1, scale: 1, rotateY: 0 }} exit={{ opacity: 0, scale: 0.8, rotateY: 20 }} transition={{ duration: 0.5 }}>
                  <motion.div className="image-glow" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 3, repeat: Infinity }} />
                  <img src={currentComponent.image} alt={currentComponent.name} className="product-image" />
                </motion.div>
              </AnimatePresence>
              <div className="mobile-display-title">
                <h3 className="mdt-name">{currentComponent.name}</h3>
                <p className="mdt-sub">{currentComponent.subtitle}</p>
              </div>
              <motion.div className="specs-grid" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                {currentComponent.specs.map((spec, index) => (
                  <motion.div key={spec} className="spec-badge" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 * index }}>
                    <span className="spec-text">{spec}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div className="stats-container" initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7 }}>
          {[{ value: '< ₹1500', label: 'Total Cost' }, { value: '2.5m', label: 'GPS Accuracy' }, { value: '3h+', label: 'Battery Life' }, { value: '100m+', label: 'WiFi Range' }].map((stat) => (
            <motion.div key={stat.label} className="stat-box">
              <div className="stat-val">{stat.value}</div>
              <div className="stat-lbl">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="features-container" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.9 }}>
          <h2 className="features-title">Why Build Your Own?</h2>
          <div className="features-grid">
            {[{ icon: '💰', title: 'Cost Effective', desc: 'Build a powerful GPS tracker for under ₹1000, compared to ₹3000 commercial options.' }, { icon: '🔧', title: 'Fully Customizable', desc: 'Modify the code, add sensors, or change the form factor to suit your needs.' }, { icon: '📖', title: 'Learn Electronics', desc: 'Understand IoT, embedded systems, and wireless communication hands-on.' }, { icon: '🔒', title: 'Privacy First', desc: 'Your data stays on your server. No third-party tracking or subscriptions.' }, { icon: '🌍', title: 'Global Coverage', desc: 'Works anywhere with GPS signal and WiFi or can be extended with GSM.' }, { icon: '⚡', title: 'Low Power', desc: 'Optimized sleep modes provide days of battery life on a single charge.' }].map((feature, index) => (
              <motion.div key={feature.title} className="feature-card" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * index }}>
                <span className="f-icon">{feature.icon}</span>
                <h3 className="f-title">{feature.title}</h3>
                <p className="f-desc">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="mobile-dots">
          {components.map((c, index) => (
            <button key={index} onClick={() => setActiveComponent(index)} className={`dot-btn theme-${c.color} ${activeComponent === index ? 'active' : ''}`} />
          ))}
        </div>
      </div>
    </div>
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

      <div className="f-glow-1" />
      <div className="f-glow-2" />
    </footer>
  );
};

/* =========================================
   MAIN HOME COMPONENT WITH LOADER
   ========================================= */
export default function Home() {
  const [pageLoaded, setPageLoaded] = useState(false);

  // If pageLoaded is false, show the loading screen!
  if (!pageLoaded) {
    return <PageLoader onComplete={() => setPageLoaded(true)} />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: 'black' }}>
      <Navibar />
      <main style={{ flexGrow: 1 }}>
        <HeroSection />
      </main>
      <Footer />
    </div>
  );
}