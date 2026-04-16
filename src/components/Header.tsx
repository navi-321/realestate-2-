'use client';

import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-lg border-b border-slate-200/60 py-3.5 shadow-soft'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-navy flex items-center justify-center group-hover:bg-coral transition-colors duration-200">
            <svg className="w-4.5 h-4.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h6v3H9v-3Zm0 6h6v3H9v-3Z" />
            </svg>
          </div>
          <span className="font-display text-xl font-semibold text-slate-800">ValueWise</span>
        </a>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-8">
          {['Services', 'Process', 'Results', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="nav-link text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#valuation-form"
          className="hidden md:inline-flex items-center gap-2 bg-coral text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-coral-dark transition-all duration-200 shadow-coral hover:shadow-coral-lg hover:-translate-y-0.5"
        >
          Get Valuation
        </a>
      </div>
    </header>
  );
};

export default Header;