import React, { useState, useEffect } from 'react';

const navLinks = [
  { label: 'Home', href: '#home', section: 'home' },
  { label: 'About', href: '#about', section: 'about' },
  { label: 'Instructions', href: '#instructions', section: 'instructions' },
  { label: 'GitHub', href: 'https://github.com', external: true },
];

export default function Navbar({ view, onNavigateHome }) {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (view !== 'home') return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    const sections = document.querySelectorAll('section[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [view]);

  const handleClick = (e, link) => {
    if (link.external) return;
    e.preventDefault();

    // If we're in test or result view, clicking Home goes back to home page
    if (view !== 'home' && link.section === 'home') {
      onNavigateHome?.();
      return;
    }

    // If in test/result view and clicking non-home, also go home first
    if (view !== 'home') {
      onNavigateHome?.();
      return;
    }

    const target = document.querySelector(link.href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || view !== 'home'
          ? 'bg-background/80 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a
            href="#home"
            onClick={(e) => handleClick(e, { href: '#home', section: 'home' })}
            className="text-xl font-bold text-white tracking-tight"
          >
            Typing<span className="text-primary">Master</span>
          </a>

          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleClick(e, link)}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  view === 'home' && activeSection === link.section && !link.external
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.label}
                {view === 'home' && activeSection === link.section && !link.external && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-primary rounded-full" />
                )}
              </a>
            ))}
          </div>

          <div className="md:hidden flex items-center">
            <MobileMenu links={navLinks} activeSection={activeSection} view={view} onNavigateHome={onNavigateHome} handleClick={handleClick} />
          </div>
        </div>
      </div>
    </nav>
  );
}

function MobileMenu({ links, activeSection, view, onNavigateHome, handleClick }) {
  const [open, setOpen] = useState(false);

  const onItemClick = (e, link) => {
    handleClick(e, link);
    setOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="p-2 text-gray-400 hover:text-white transition-colors"
        aria-label="Toggle menu"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {open ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-[#12121a] border border-white/10 rounded-xl shadow-2xl overflow-hidden">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => onItemClick(e, link)}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className={`block px-4 py-3 text-sm font-medium transition-colors ${
                view === 'home' && activeSection === link.section && !link.external
                  ? 'text-primary bg-primary/10'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
