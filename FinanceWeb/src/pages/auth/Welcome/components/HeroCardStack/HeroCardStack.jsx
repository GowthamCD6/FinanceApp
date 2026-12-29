import React, { useRef, useEffect } from 'react';
import { TrendingUp, Layers, Zap, ShieldCheck, ArrowUpRight } from 'lucide-react';
import './HeroCardStack.css';

const STACK_CARDS = [
  {
    id: 'silver-growth',
    title: 'Portfolio Yield',
    badge: '+28.4%',
    metric: '+28.4%',
    subtext: 'Automated 100-day daily merchant advance compounding with live route reconciliation.',
    footer: 'SILVER GROWTH · ₹2,00,000 POOL',
    icon: TrendingUp,
    badgeTheme: 'badge-emerald',
    chartType: 'bars',
  },
  {
    id: 'collection-velocity',
    title: 'Route Velocity',
    badge: '3.5x Faster',
    metric: '3.5x',
    subtext: 'Offline SQLite field collection with 58mm Bluetooth thermal receipts & instant sync.',
    footer: 'FIELD FLEET · 48 ACTIVE AGENTS',
    icon: Zap,
    badgeTheme: 'badge-teal',
    chartType: 'line',
  },
  {
    id: 'settlement-sla',
    title: 'Vault Settlement',
    badge: '24 Hrs',
    metric: '24 Hrs',
    subtext: 'End-of-day branch safe handover and double-entry treasury balancing with zero gap.',
    footer: 'CENTRAL VAULT · ₹4,82,50,000',
    icon: Layers,
    badgeTheme: 'badge-slate',
    chartType: 'bars',
  },
  {
    id: 'tenant-isolation',
    title: 'Recovery SLA',
    badge: '99.4% SLA',
    metric: '99.4%',
    subtext: 'Cryptographic tenant isolation with automated WhatsApp borrower confirmations.',
    footer: 'ENTERPRISE · ZERO LEAKAGE',
    icon: ShieldCheck,
    badgeTheme: 'badge-mint',
    chartType: 'line',
  },
];

const ChartVector = ({ type, id }) => {
  if (type === 'bars') {
    return (
      <svg className="hcs-vector-graphic" viewBox="0 0 88 38" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`barGrad-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0.25" />
          </linearGradient>
        </defs>
        <rect x="4" y="24" width="11" height="12" rx="3" fill={`url(#barGrad-${id})`} opacity="0.45" />
        <rect x="21" y="18" width="11" height="18" rx="3" fill={`url(#barGrad-${id})`} opacity="0.62" />
        <rect x="38" y="13" width="11" height="23" rx="3" fill={`url(#barGrad-${id})`} opacity="0.78" />
        <rect x="55" y="7" width="11" height="29" rx="3" fill={`url(#barGrad-${id})`} opacity="0.92" />
        <rect x="72" y="2" width="11" height="34" rx="3" fill="#34D399" />
      </svg>
    );
  }

  return (
    <svg className="hcs-vector-graphic" viewBox="0 0 88 38" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`areaGrad-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M4 31 C16 29, 25 20, 38 22 C50 24, 58 11, 70 10 C77 9, 81 6, 85 4 L85 36 L4 36 Z"
        fill={`url(#areaGrad-${id})`}
      />
      <path
        d="M4 31 C16 29, 25 20, 38 22 C50 24, 58 11, 70 10 C77 9, 81 6, 85 4"
        stroke="#34D399"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="85" cy="4" r="3" fill="#38BDF8" />
    </svg>
  );
};

export const HeroCardStack = () => {
  const cardRefs = useRef([]);
  const phaseRef = useRef(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    let rafId = null;
    let lastTime = performance.now();
    const SPEED = 0.22;

    const applyLayout = (phase) => {
      const total = STACK_CARDS.length;
      for (let idx = 0; idx < total; idx++) {
        const el = cardRefs.current[idx];
        if (!el) continue;

        const t = ((idx - phase) % total + total) % total;
        const angle = (t / total) * Math.PI * 2;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const depth = (1 - cos) / 2; // 0 = front, 1 = far back

        const x = -58 + 58 * cos;
        const y = -4 - 72 * sin;
        const scale = 0.92 + 0.08 * cos;
        const opacity = 1 - depth * 0.45;
        const zIndex = Math.round(25 + 15 * cos);
        const blurPx = Math.max(0, (depth - 0.18) * 2.2);
        const brightness = 1 - depth * 0.24;

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
        el.style.filter =
          blurPx > 0.1
            ? `blur(${blurPx.toFixed(2)}px) brightness(${brightness.toFixed(2)})`
            : 'none';
      }
    };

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

  return (
    <div
      className="hcs-wrapper"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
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
              <div className={`floating-badge ${card.badgeTheme}`}>
                <IconComponent size={18} strokeWidth={2.1} color="#FFFFFF" />
              </div>

              <div className="hcs-card-header">
                <h3 className="hcs-card-title">{card.title}</h3>
                <span className="hcs-pill-badge">{card.badge}</span>
              </div>

              <div className="hcs-metric-row">
                <div className="hcs-hero-metric">{card.metric}</div>
                <ChartVector type={card.chartType} id={card.id} />
              </div>

              <p className="hcs-subtext">{card.subtext}</p>
              <div className="hcs-divider" />
              <div className="hcs-footer-row">
                <span className="hcs-footer-label">{card.footer}</span>
                <ArrowUpRight size={13} className="hcs-footer-arrow" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HeroCardStack;
