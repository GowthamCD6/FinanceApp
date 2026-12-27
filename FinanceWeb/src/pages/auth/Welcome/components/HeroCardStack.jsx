import React, { useRef, useEffect, useState } from 'react';
import { TrendingUp, Layers, Zap, ShieldCheck } from 'lucide-react';
import './HeroCardStack.css';

const STACK_CARDS = [
  {
    id: 'silver-growth',
    title: 'Portfolio Yield',
    badge: '+28.4%',
    metric: '+28.4%',
    subtext: 'Automated 100-day daily merchant advance compounding with real-time route reconciliation.',
    footer: 'SILVER GROWTH • ₹2,00,000 POOL',
    icon: TrendingUp,
    badgeTheme: 'badge-orange',
    chartType: 'bars',
  },
  {
    id: 'collection-velocity',
    title: 'Route Velocity',
    badge: '3.5x Faster',
    metric: '3.5x',
    subtext: 'Offline SQLite field collection with 58mm Bluetooth thermal receipts & instant sync.',
    footer: 'FIELD FLEET • 48 ACTIVE AGENTS',
    icon: Zap,
    badgeTheme: 'badge-purple',
    chartType: 'line',
  },
  {
    id: 'settlement-sla',
    title: 'Vault Settlement',
    badge: '24 Hrs',
    metric: '24 Hrs',
    subtext: 'End-of-day branch safe handover and double-entry treasury balancing with zero discrepancy.',
    footer: 'GOLD LEDGER • ₹4,82,50,000 VAULT',
    icon: Layers,
    badgeTheme: 'badge-yellow',
    chartType: 'bars',
  },
  {
    id: 'tenant-isolation',
    title: 'Recovery SLA',
    badge: '99.4% On-Time',
    metric: '99.4%',
    subtext: 'Cryptographic tenant isolation with automated WhatsApp borrower confirmations.',
    footer: 'ENTERPRISE TIER • ZERO LEAKAGE',
    icon: ShieldCheck,
    badgeTheme: 'badge-violet',
    chartType: 'line',
  },
];

const ChartVector = ({ type }) => {
  if (type === 'bars') {
    return (
      <svg className="hcs-vector-graphic" viewBox="0 0 96 42" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="barGoldGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <rect x="6" y="26" width="11" height="14" rx="3" fill="url(#barGoldGrad)" opacity="0.55" />
        <rect x="24" y="20" width="11" height="20" rx="3" fill="url(#barGoldGrad)" opacity="0.7" />
        <rect x="42" y="14" width="11" height="26" rx="3" fill="url(#barGoldGrad)" opacity="0.85" />
        <rect x="60" y="8" width="11" height="32" rx="3" fill="url(#barGoldGrad)" />
        <rect x="78" y="3" width="11" height="37" rx="3" fill="#34D399" />
      </svg>
    );
  }

  return (
    <svg className="hcs-vector-graphic" viewBox="0 0 96 42" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="lineAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M4 34 C18 32, 26 22, 40 24 C54 26, 62 12, 76 11 C84 10, 89 6, 93 4 L93 40 L4 40 Z"
        fill="url(#lineAreaGrad)"
      />
      <path
        d="M4 34 C18 32, 26 22, 40 24 C54 26, 62 12, 76 11 C84 10, 89 6, 93 4"
        stroke="#FBBF24"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="93" cy="4" r="3.5" fill="#34D399" />
    </svg>
  );
};

export const HeroCardStack = () => {
  const cardRefs = useRef([]);
  const phaseRef = useRef(0);
  const pausedRef = useRef(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let rafId = null;
    let lastTime = performance.now();
    const SPEED = 0.24; // cards per second (calm nonstop continuous orbit)

    const applyLayout = (phase) => {
      const total = STACK_CARDS.length;
      for (let idx = 0; idx < total; idx++) {
        const el = cardRefs.current[idx];
        if (!el) continue;

        const t = ((idx - phase) % total + total) % total;
        const angle = (t / total) * Math.PI * 2;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);

        const x = -52 + 52 * cos - 8 * sin;
        const y = -10 - 54 * sin + 10 * cos;
        const scale = 0.92 + 0.08 * cos;
        const opacity = 0.84 + 0.16 * cos;
        const zIndex = Math.round(25 + 15 * cos);

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      }
    };

    // Apply initial positions immediately so all 4 cards are present from frame 0
    applyLayout(phaseRef.current);

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!pausedRef.current) {
        phaseRef.current = (phaseRef.current + dt * SPEED) % STACK_CARDS.length;
        applyLayout(phaseRef.current);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleMouseEnter = () => {
    pausedRef.current = true;
    setIsPaused(true);
  };

  const handleMouseLeave = () => {
    pausedRef.current = false;
    setIsPaused(false);
  };

  return (
    <div
      className="hcs-wrapper"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="region"
      aria-label="Live platform metrics stack"
    >
      <div className="card-stack">
        {STACK_CARDS.map((card, idx) => {
          const IconComponent = card.icon;

          return (
            <div
              key={card.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="metric-card"
            >
              {/* 1. Floating Top-Left Squircle Badge */}
              <div className={`floating-badge ${card.badgeTheme}`}>
                <IconComponent size={19} strokeWidth={2.2} color="#FFFFFF" />
              </div>

              {/* 2. Header: Bold white title + top-right warm pill */}
              <div className="hcs-card-header">
                <h3 className="hcs-card-title">{card.title}</h3>
                <span className="hcs-pill-badge">{card.badge}</span>
              </div>

              {/* 3. Vector Graphic (Left) + Hero Metric (Right) */}
              <div className="hcs-metric-row">
                <ChartVector type={card.chartType} />
                <div className="hcs-hero-metric">{card.metric}</div>
              </div>

              {/* 4. Subtext & Footer */}
              <p className="hcs-subtext">{card.subtext}</p>
              <div className="hcs-divider" />
              <div className="hcs-footer-row">
                <span className="hcs-footer-label">{card.footer}</span>
                <span className={`hcs-status-dot ${isPaused ? 'paused' : ''}`} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HeroCardStack;
