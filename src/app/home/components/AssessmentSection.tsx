'use client';

import React, { useState, useEffect, useRef } from 'react';

interface SliderModuleProps {
  label: string;
  min: number;
  max: number;
  defaultValue: number;
  unit: string;
  description: string;
  benchmark: string;
  formatValue?: (v: number) => string;
  onEngaged?: () => void;
}

const SliderModule: React.FC<SliderModuleProps> = ({
  label, min, max, defaultValue, unit, description, benchmark, formatValue, onEngaged
}) => {
  const [value, setValue] = useState(defaultValue);
  const [engaged, setEngaged] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(Number(e.target.value));
    if (!engaged) {
      setEngaged(true);
      onEngaged?.();
    }
  };

  const display = formatValue ? formatValue(value) : `${value}${unit}`;
  const percent = ((value - min) / (max - min)) * 100;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 hover:border-coral/30 hover:shadow-soft-md transition-all duration-300 card-hover">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">{label}</p>
          <p className="text-sm text-slate-500 leading-relaxed max-w-xs">{description}</p>
        </div>
        <div className="text-right ml-4 shrink-0">
          <p className="font-display text-3xl font-medium text-slate-800">{display}</p>
          <p className="text-xs text-coral font-semibold mt-0.5">{benchmark}</p>
        </div>
      </div>

      {/* Slider */}
      <div className="relative mt-2">
        <div className="relative h-1.5 bg-slate-200 rounded-full mb-1">
          <div
            className="absolute left-0 top-0 h-full bg-gradient-to-r from-slate-400 to-coral rounded-full transition-all duration-150"
            style={{ width: `${percent}%` }}
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={handleChange}
          className="w-full"
          aria-label={label}
        />
        <div className="flex justify-between text-[10px] text-slate-400 font-medium mt-1">
          <span>{min}{unit}</span>
          <span>{max}{unit}</span>
        </div>
      </div>

      {/* Benchmark indicator */}
      <div className="mt-4 flex items-center gap-2 text-xs">
        <div className="w-2 h-2 rounded-full bg-slate-400" />
        <span className="text-slate-400">Market average: {benchmark}</span>
        {value > defaultValue && (
          <span className="ml-auto text-coral font-semibold flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
            </svg>
            Premium position
          </span>
        )}
        {value < defaultValue && (
          <span className="ml-auto text-slate-400 font-semibold flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
            Below average
          </span>
        )}
      </div>
    </div>
  );
};

const MarketRiskModule: React.FC<{ onEngaged?: () => void }> = ({ onEngaged }) => {
  const [selections, setSelections] = useState<Record<string, string>>({
    zoning: 'stable',
    age: '5-15',
    tenant: ' diversified',
  });
  const [engaged, setEngaged] = useState(false);

  const handleChange = (key: string, val: string) => {
    setSelections(prev => ({ ...prev, [key]: val }));
    if (!engaged) {
      setEngaged(true);
      onEngaged?.();
    }
  };

  const riskScore = (() => {
    let score = 82;
    if (selections.zoning === 'changing') score -= 12;
    if (selections.zoning === 'restricted') score -= 20;
    if (selections.age === '0-5') score += 8;
    if (selections.age === '25+') score -= 15;
    if (selections.tenant === 'single') score -= 10;
    if (selections.tenant === 'anchor') score -= 5;
    return Math.min(100, Math.max(35, score));
  })();

  const riskLabel = riskScore >= 80 ? 'Favorable' : riskScore >= 60 ? 'Moderate' : 'Caution';
  const riskColor = riskScore >= 80 ? 'text-coral' : riskScore >= 60 ? 'text-slate-500' : 'text-slate-400';
  const barColor = riskScore >= 80 ? 'bg-coral' : riskScore >= 60 ? 'bg-slate-400' : 'bg-slate-300';

  return (
    <div className="bg-navy text-white rounded-xl p-6">
      <div className="flex items-start justify-between mb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Investment Risk Score</p>
          <p className="text-sm text-slate-300 leading-relaxed max-w-xs">Market conditions, property age, and tenant mix affect valuation stability.</p>
        </div>
        <div className="text-right ml-4 shrink-0">
          <p className="font-display text-4xl font-light text-white">{riskScore}</p>
          <p className={`text-xs font-semibold mt-0.5 ${riskColor}`}>{riskLabel}</p>
        </div>
      </div>

      {/* Score bar */}
      <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-6">
        <div
          className={`h-full rounded-full transition-all duration-700 ${barColor}`}
          style={{ width: `${riskScore}%` }}
        />
      </div>

      <div className="space-y-4">
        {[
          {
            key: 'zoning',
            label: 'Zoning Stability',
            options: [
              { value: 'stable', label: 'Stable' },
              { value: 'changing', label: 'Under Review' },
              { value: 'restricted', label: 'Restricted Use' },
            ]
          },
          {
            key: 'age',
            label: 'Property Age',
            options: [
              { value: '0-5', label: '0-5 years' },
              { value: '5-15', label: '5-15 years' },
              { value: '25+', label: '25+ years' },
            ]
          },
          {
            key: 'tenant',
            label: 'Tenant Mix',
            options: [
              { value: 'diversified', label: 'Diversified' },
              { value: 'anchor', label: 'Anchor + Small' },
              { value: 'single', label: 'Single Tenant' },
            ]
          },
        ].map((field) => (
          <div key={field.key}>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{field.label}</p>
            <div className="flex flex-wrap gap-2">
              {field.options.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleChange(field.key, opt.value)}
                  className={`text-xs font-semibold px-3.5 py-1.5 rounded-full border transition-all duration-200 ${
                    selections[field.key] === opt.value
                      ? 'bg-coral border-coral text-white'
                      : 'bg-white/5 border-white/15 text-slate-300 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AssessmentSection: React.FC<{ onEngagementChange?: (count: number) => void }> = ({ onEngagementChange }) => {
  const [engagementCount, setEngagementCount] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleEngaged = () => {
    const newCount = engagementCount + 1;
    setEngagementCount(newCount);
    onEngagementChange?.(newCount);
  };

  return (
    <section id="services" ref={sectionRef} className="bg-slate-100 py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <div className={`max-w-2xl mb-14 reveal-hidden ${visible ? 'reveal-visible' : ''}`}>
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="w-6 h-px bg-coral" />
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-coral">Interactive Calculator</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-[2.75rem] font-medium text-slate-800 leading-[1.15] tracking-tight mb-4">
            Benchmark your property{' '}
            <span className="italic text-coral">instantly.</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Adjust the variables below. See how your commercial asset compares to current market standards — no consultation required.
          </p>
        </div>

        {/* Modules grid */}
        <div className="grid lg:grid-cols-2 gap-5">
          <div className={`reveal-hidden stagger-1 ${visible ? 'reveal-visible' : ''}`}>
            <SliderModule
              label="Occupancy Rate"
              min={60}
              max={100}
              defaultValue={87}
              unit="%"
              description="Current lease occupancy directly impacts net operating income and property value."
              benchmark="87%"
              onEngaged={handleEngaged}
            />
          </div>

          <div className={`reveal-hidden stagger-2 ${visible ? 'reveal-visible' : ''}`}>
            <SliderModule
              label="Price per Square Foot"
              min={100}
              max={800}
              defaultValue={340}
              unit=""
              unitLabel="$/SF"
              description="Regional market rate affects valuation multiples and investment returns."
              benchmark="$340/SF"
              formatValue={(v) => `$${v}`}
              onEngaged={handleEngaged}
            />
          </div>

          <div className={`reveal-hidden stagger-3 ${visible ? 'reveal-visible' : ''}`}>
            <SliderModule
              label="Operating Expense Ratio"
              min={25}
              max={55}
              defaultValue={38}
              unit="%"
              description="Opex as percentage of EGI. Lower ratios improve NOI and cap rates."
              benchmark="38%"
              onEngaged={handleEngaged}
            />
          </div>

          <div className={`reveal-hidden stagger-4 ${visible ? 'reveal-visible' : ''}`}>
            <MarketRiskModule onEngaged={handleEngaged} />
          </div>
        </div>

        {/* Engagement nudge */}
        {engagementCount >= 2 && (
          <div className="mt-10 text-center animate-[fadeIn_0.5s_ease-out]">
            <div className="inline-flex items-center gap-3 bg-coral/10 border border-coral/25 rounded-xl px-5 py-3">
              <div className="w-2 h-2 rounded-full bg-coral animate-ping" />
              <p className="text-sm font-semibold text-slate-700">
                Your property profile is developing.{' '}
                <a href="#valuation-form" className="text-coral underline underline-offset-2 hover:text-coral-dark transition-colors">
                  Get comprehensive analysis →
                </a>
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AssessmentSection;