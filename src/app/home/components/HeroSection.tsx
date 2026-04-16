'use client';

import React, { useState, useRef, useEffect } from 'react';

const HeroSection: React.FC = () => {
  const [address, setAddress] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [barAnimated, setBarAnimated] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Mock property profile data
  const profileData = {
    propertyName: 'Metro Office Plaza',
    propertyType: 'Class A Office Building',
    location: 'Downtown District, TX',
    sqFootage: '125,000 SF',
    lowValue: '$18.5M',
    highValue: '$24.2M',
    midValue: '$21.2M',
    barPercent: 72
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!address.trim()) return;
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setShowProfile(true);
      setTimeout(() => setBarAnimated(true), 300);
    }, 1500);
  };

  // Badge content rotator
  const [badgeIdx, setBadgeIdx] = useState(0);
  const badges = ['$4.2B in assets appraised', '850+ properties valued', 'AI-enhanced analysis'];
  useEffect(() => {
    const t = setInterval(() => setBadgeIdx((i) => (i + 1) % badges.length), 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col lg:flex-row overflow-hidden bg-ivory">
      {/* LEFT PANEL */}
      <div className="relative flex-1 flex flex-col justify-center px-6 md:px-12 lg:px-16 pt-24 pb-12 lg:pt-28 lg:pb-16 z-10">
        {/* Subtle background glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-coral/5 blur-[100px] pointer-events-none" />

        {/* Eyebrow label */}
        <div className="inline-flex items-center gap-2 mb-6 self-start">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-coral opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-coral" />
          </span>
          <span className="text-xs font-semibold text-slate-500 tracking-[0.15em] uppercase">
            Commercial Real Estate Specialists
          </span>
        </div>

        {!showProfile ? (
          /* SEARCH STATE */
          <div className="max-w-md">
            <h1 className="font-display text-4xl md:text-5xl lg:text-[3rem] font-medium leading-[1.1] text-slate-800 mb-4 tracking-tight">
              Discover what your{' '}
              <span className="italic text-coral">property</span>{' '}
              is truly worth.
            </h1>
            <p className="text-slate-500 text-base md:text-lg font-normal leading-relaxed mb-8 max-w-sm">
              Enter any commercial address. Receive an instant valuation range powered by market data and AI analysis.
            </p>

            <form onSubmit={handleSearch} className="relative">
              <div className="relative search-pulse rounded-xl">
                {/* Map pin icon */}
                <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-5 h-5 text-coral" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <input
                  ref={inputRef}
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter property address"
                  className="w-full pl-12 pr-32 py-4 text-base text-slate-700 bg-white border-2 border-slate-200 rounded-xl outline-none focus:border-coral transition-all duration-200 placeholder:text-slate-400 font-medium shadow-soft"
                  aria-label="Property address for valuation"
                />

                <button
                  type="submit"
                  disabled={isSearching || !address.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-coral text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-coral-dark transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-coral flex items-center gap-2"
                >
                  {isSearching ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      Value It
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-3 text-xs text-slate-400 font-medium pl-1">
                No signup required. Instant preliminary estimate.
              </p>
            </form>

            {/* Trust signals */}
            <div className="mt-10 flex items-center gap-6 flex-wrap">
              {[
                { label: 'MAI Certified', icon: '◆' },
                { label: 'USPAP Compliant', icon: '◆' },
                { label: 'Lender Accepted', icon: '◆' }
              ].map((t) => (
                <div key={t.label} className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 tracking-wide">
                  <span className="text-coral text-[10px]">{t.icon}</span>
                  {t.label}
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* PROFILE STATE */
          <div className="max-w-md">
            {/* Back button */}
            <button
              onClick={() => { setShowProfile(false); setBarAnimated(false); setAddress(''); }}
              className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-coral transition-colors mb-5 group"
            >
              <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
              New search
            </button>

            <div className="inline-flex items-center gap-2 mb-4 bg-coral/10 border border-coral/20 rounded-full px-3 py-1">
              <svg className="w-3.5 h-3.5 text-coral" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              <span className="text-xs font-semibold text-coral truncate max-w-[200px]">{address}</span>
            </div>

            <h2 className="font-display text-2xl font-medium text-slate-800 mb-1">Property Profile</h2>
            <p className="text-slate-400 text-sm mb-5">Based on public records, zoning data, and comparable sales.</p>

            {/* Property profile cards */}
            <div className="grid grid-cols-2 gap-3 mb-5">
              {[
                { label: 'Property Type', value: 'Office', sub: 'Class A Building' },
                { label: 'Size', value: '125K', sub: 'Square feet' },
                { label: 'Market Area', value: 'Downtown', sub: 'TX — Active' },
                { label: 'Comps Available', value: '18', sub: 'Recent sales' }
              ].map((item) => (
                <div key={item.label} className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-soft">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="text-xl font-display font-medium text-slate-800">{item.value}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.sub}</p>
                </div>
              ))}
            </div>

            {/* Valuation range */}
            <div className="bg-navy text-white rounded-xl p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Estimated Valuation Range</p>
              <div className="flex items-end justify-between mb-4">
                <div>
                  <p className="text-xs text-slate-400 mb-0.5">Conservative</p>
                  <p className="font-display text-2xl font-light">{profileData.lowValue}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-coral mb-0.5">Market Value</p>
                  <p className="font-display text-3xl font-semibold text-coral">{profileData.midValue}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400 mb-0.5">Optimistic</p>
                  <p className="font-display text-2xl font-light">{profileData.highValue}</p>
                </div>
              </div>
              {/* Bar */}
              <div className="relative h-2.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-slate-400 via-coral to-coral transition-all duration-1000 ${barAnimated ? 'w-[72%]' : 'w-0'}`}
                  style={{ transition: 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1)' }}
                />
                {barAnimated && (
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-coral border-2 border-white shadow-coral transition-all duration-1000" style={{ left: '72%' }} />
                )}
              </div>
              <p className="text-xs text-slate-400 mt-3">Confidence: 78% · Full analysis narrows to ±6%</p>
            </div>

            <a
              href="#valuation-form"
              className="mt-4 flex items-center justify-center gap-2 w-full bg-coral text-white font-semibold text-sm py-3.5 rounded-xl hover:bg-coral-dark transition-all duration-200 shadow-coral"
            >
              Request Comprehensive Valuation Report
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>
        )}
      </div>

      {/* DIVIDER */}
      <div className="hidden lg:block w-px bg-gradient-to-b from-transparent via-slate-300 to-transparent absolute left-1/2 top-0 bottom-0 z-20" />

      {/* RIGHT PANEL */}
      <div className="relative flex-1 min-h-[50vh] lg:min-h-screen overflow-hidden bg-slate-100">
        {/* Modern office building image */}
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=800&fit=crop"
          alt="Modern commercial office building with glass facade in urban setting"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-navy/20 via-transparent to-coral/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />

        {/* Floating live badge */}
        <div className="absolute top-28 left-6 md:left-8 float-badge z-10">
          <div className="glass-card border border-white/40 rounded-xl px-4 py-3 shadow-soft-md">
            <div className="flex items-center gap-2 mb-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-coral opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-coral" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-coral">Live Market</span>
            </div>
            <p className="text-sm font-semibold text-slate-700 transition-all duration-500">{badges[badgeIdx]}</p>
          </div>
        </div>

        {/* Floating stat card bottom-right */}
        <div className="absolute bottom-12 right-6 md:right-8 float-badge-delayed z-10">
          <div className="glass-card border border-white/40 rounded-xl px-5 py-4 shadow-soft-md max-w-[200px]">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">Recent Transaction</p>
            <p className="font-display text-2xl font-medium text-slate-800">$31.5M</p>
            <p className="text-xs text-slate-500 mt-1">180K SF mixed-use · Austin, TX</p>
            <div className="mt-2 h-1 bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full w-3/4 bg-coral rounded-full" />
            </div>
          </div>
        </div>

        {/* Bottom caption */}
        <div className="absolute bottom-4 left-6 z-10">
          <p className="text-xs font-medium text-white/60 tracking-wide">
            Metro Office Plaza · Austin, TX · Sold 2024
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;