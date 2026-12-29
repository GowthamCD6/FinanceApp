import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  RotateCcw,
  Plus,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Activity,
  Send,
  LayoutDashboard,
  Wallet,
  Users,
} from 'lucide-react';
import './AdminPromoVideo.css';

const SCHEME_SCRIPTS = {
  DAILY: {
    url: 'portal.financeapp.io/admin/daily-100',
    actor: 'Admin',
    pageTitle: 'Daily 100-Day Route Ledger',
    actionBtn: '+ New Advance',
    typingText: 'Merchant #M-8821 · ₹125',
    submitBtn: 'Dispatch',
    baseVolume: '₹3,84,125',
    updatedVolume: '₹3,84,250',
    activeRoutes: '42 / 42',
    recoverySla: '99.4%',
    rows: [
      { id: 'TX-9041', title: 'Merchant #M-4412 · Sector 12', amt: '₹250.00', status: 'Completed' },
      { id: 'TX-9040', title: 'Merchant #M-7709 · Sector 02', amt: '₹500.00', status: 'Completed' },
    ],
    newRowId: 'TX-9042',
    newRowTitle: 'Merchant #M-8821 · Sector 04',
    newRowAmt: '₹125.00',
  },
  WEEKLY: {
    url: 'portal.financeapp.io/admin/weekly-chit',
    actor: 'Admin',
    pageTitle: 'Weekly Chit Syndicate Pool',
    actionBtn: '+ Record Chit',
    typingText: 'Chit #G-104 · ₹2,500',
    submitBtn: 'Verify',
    baseVolume: '₹9,97,500',
    updatedVolume: '₹10,00,000',
    activeRoutes: '18 / 18',
    recoverySla: '99.8%',
    rows: [
      { id: 'CH-4409', title: 'Chit Group #G-208 · Batch B', amt: '₹5,000', status: 'Completed' },
      { id: 'CH-4408', title: 'Chit Group #G-112 · Batch A', amt: '₹2,500', status: 'Completed' },
    ],
    newRowId: 'CH-4410',
    newRowTitle: 'Chit Group #G-104 · Batch A',
    newRowAmt: '₹2,500',
  },
  MONTHLY: {
    url: 'portal.financeapp.io/admin/monthly-sme',
    actor: 'Admin',
    pageTitle: 'Monthly SME Term Facilities',
    actionBtn: '+ Post EMI',
    typingText: 'SME #F-904 · ₹14,200',
    submitBtn: 'Settle',
    baseVolume: '₹4,82,35,800',
    updatedVolume: '₹4,82,50,000',
    activeRoutes: '12 Branches',
    recoverySla: '99.1%',
    rows: [
      { id: 'SM-7720', title: 'Wholesale #W-212 · UPI', amt: '₹22,500', status: 'Completed' },
      { id: 'SM-7719', title: 'Retail Hub #R-108 · NACH', amt: '₹18,000', status: 'Completed' },
    ],
    newRowId: 'SM-7721',
    newRowTitle: 'SME Facility #F-904 · NACH',
    newRowAmt: '₹14,200',
  },
};

const LOOP_DURATION_MS = 8400;

export const AdminPromoVideo = ({ scheme = 'DAILY' }) => {
  const cfg = SCHEME_SCRIPTS[scheme] || SCHEME_SCRIPTS.DAILY;

  const layerRef = useRef(null);
  const newBtnRef = useRef(null);
  const inputRef = useRef(null);
  const submitBtnRef = useRef(null);
  const statusBadgeRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsedMs, setElapsedMs] = useState(0);

  const [composerOpen, setComposerOpen] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [newRowVisible, setNewRowVisible] = useState(false);
  const [newRowCleared, setNewRowCleared] = useState(false);
  const [zoomState, setZoomState] = useState({ scale: 1, x: 0, y: 0 });
  const [cursorPos, setCursorPos] = useState({ x: 300, y: 90 });
  const [isClicking, setIsClicking] = useState(false);
  const [ripples, setRipples] = useState([]);
  const [stepLabel, setStepLabel] = useState('1/4 · Opening entry');

  const phaseFiredRef = useRef({ s1: false, s2: false, s3: false, s4: false });
  const prevCycleRef = useRef(0);

  const getCenterInLayer = useCallback((el) => {
    const layer = layerRef.current;
    if (!el || !layer) return { x: 240, y: 120 };
    const elRect = el.getBoundingClientRect();
    const layerRect = layer.getBoundingClientRect();
    const scaleX = layer.offsetWidth ? layerRect.width / layer.offsetWidth : 1;
    const scaleY = layer.offsetHeight ? layerRect.height / layer.offsetHeight : 1;
    return {
      x: (elRect.left - layerRect.left + elRect.width / 2) / scaleX,
      y: (elRect.top - layerRect.top + elRect.height / 2) / scaleY,
    };
  }, []);

  const triggerClickAt = useCallback((pt) => {
    setIsClicking(true);
    const id = `${Date.now()}-${Math.random()}`;
    setRipples((prev) => [...prev.slice(-3), { id, x: pt.x, y: pt.y }]);
    setTimeout(() => setIsClicking(false), 180);
  }, []);

  const resetSequence = useCallback(() => {
    setElapsedMs(0);
    setComposerOpen(false);
    setTypedText('');
    setNewRowVisible(false);
    setNewRowCleared(false);
    setZoomState({ scale: 1, x: 0, y: 0 });
    setStepLabel('1/4 · Opening entry');
    phaseFiredRef.current = { s1: false, s2: false, s3: false, s4: false };
    requestAnimationFrame(() => {
      if (newBtnRef.current) {
        setCursorPos(getCenterInLayer(newBtnRef.current));
      }
    });
  }, [getCenterInLayer]);

  useEffect(() => {
    resetSequence();
  }, [scheme, resetSequence]);

  useEffect(() => {
    if (!isPlaying) return;

    let rafId = null;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min(60, now - last);
      last = now;
      setElapsedMs((prev) => (prev + dt) % LOOP_DURATION_MS);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [isPlaying]);

  useEffect(() => {
    if (elapsedMs < prevCycleRef.current) {
      setComposerOpen(false);
      setTypedText('');
      setNewRowVisible(false);
      setNewRowCleared(false);
      setZoomState({ scale: 1, x: 0, y: 0 });
      phaseFiredRef.current = { s1: false, s2: false, s3: false, s4: false };
    }
    prevCycleRef.current = elapsedMs;

    if (elapsedMs >= 350 && !phaseFiredRef.current.s1) {
      phaseFiredRef.current.s1 = true;
      setStepLabel(`1/4 · Click ${cfg.actionBtn}`);
      const pt = getCenterInLayer(newBtnRef.current);
      setCursorPos(pt);
      setTimeout(() => {
        triggerClickAt(pt);
        setComposerOpen(true);
        setZoomState({ scale: 1.035, x: 0, y: 6 });
      }, 420);
    }

    if (elapsedMs >= 1450 && !phaseFiredRef.current.s2) {
      phaseFiredRef.current.s2 = true;
      setStepLabel('2/4 · Enter collection details');
      requestAnimationFrame(() => {
        const pt = getCenterInLayer(inputRef.current);
        setCursorPos(pt);
        setTimeout(() => triggerClickAt(pt), 360);
      });
    }

    if (elapsedMs >= 1900 && elapsedMs < 4050 && composerOpen) {
      const progress = Math.min(1, (elapsedMs - 1900) / 1850);
      const count = Math.floor(progress * cfg.typingText.length);
      const slice = cfg.typingText.slice(0, count);
      if (slice !== typedText) setTypedText(slice);
    }

    if (elapsedMs >= 4150 && !phaseFiredRef.current.s3) {
      phaseFiredRef.current.s3 = true;
      setTypedText(cfg.typingText);
      setStepLabel(`3/4 · Submit (${cfg.submitBtn})`);
      const pt = getCenterInLayer(submitBtnRef.current);
      setCursorPos(pt);
      setTimeout(() => {
        triggerClickAt(pt);
        setNewRowVisible(true);
        setComposerOpen(false);
        setZoomState({ scale: 1.035, x: 0, y: -10 });
      }, 380);
    }

    if (elapsedMs >= 5500 && !phaseFiredRef.current.s4) {
      phaseFiredRef.current.s4 = true;
      setStepLabel('4/4 · Verify & reconcile ledger');
      requestAnimationFrame(() => {
        const pt = getCenterInLayer(statusBadgeRef.current);
        setCursorPos(pt);
        setTimeout(() => {
          triggerClickAt(pt);
          setNewRowCleared(true);
          setZoomState({ scale: 1, x: 0, y: 0 });
        }, 420);
      });
    }
  }, [elapsedMs, cfg, composerOpen, typedText, getCenterInLayer, triggerClickAt]);

  const progressPct = Math.min(100, (elapsedMs / LOOP_DURATION_MS) * 100);

  return (
    <div className="apv-frame" aria-label="Interactive product walkthrough video">
      {/* 1. Browser Chrome */}
      <div className="apv-chrome">
        <div className="apv-dots">
          <span /><span /><span />
        </div>
        <div className="apv-url">{cfg.url}</div>
        <div className="apv-live-badge">
          <span className={`apv-live-dot ${!isPlaying ? 'paused' : ''}`} />
          <span>{isPlaying ? 'AUTO DEMO' : 'PAUSED'}</span>
        </div>
      </div>

      {/* 2. Zoomable App Viewport + Choreographed Cursor */}
      <div className="apv-viewport">
        <motion.div
          ref={layerRef}
          className="apv-zoom-layer"
          animate={{
            scale: zoomState.scale,
            x: zoomState.x,
            y: zoomState.y,
          }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="apv-app-shell">
            {/* Mini App Sidebar */}
            <div className="apv-app-sidebar">
              <div className="apv-side-ico active"><LayoutDashboard size={13} /></div>
              <div className="apv-side-ico"><Activity size={13} /></div>
              <div className="apv-side-ico"><Users size={13} /></div>
              <div className="apv-side-ico"><Wallet size={13} /></div>
              <div className="apv-side-ico"><ShieldCheck size={13} /></div>
            </div>

            {/* Mini App Main Content */}
            <div className="apv-app-main">
              <div className="apv-app-topbar">
                <div>
                  <span className="apv-app-kicker">{cfg.pageTitle}</span>
                  <strong className="apv-app-vol">
                    {newRowCleared ? cfg.updatedVolume : cfg.baseVolume}
                  </strong>
                </div>
                <button
                  ref={newBtnRef}
                  type="button"
                  tabIndex={-1}
                  className={`apv-btn-new ${composerOpen ? 'active' : ''}`}
                >
                  <Plus size={12} />
                  <span>{cfg.actionBtn.replace('+ ', '')}</span>
                </button>
              </div>

              {/* KPI Strip inside Mini Web App */}
              <div className="apv-kpi-strip">
                <div className="apv-kpi-box">
                  <span>Active Routes</span>
                  <strong>{cfg.activeRoutes}</strong>
                </div>
                <div className="apv-kpi-box">
                  <span>Recovery SLA</span>
                  <strong className="is-green">{cfg.recoverySla}</strong>
                </div>
                <div className="apv-kpi-box">
                  <span>Vault Status</span>
                  <strong className="is-green">{newRowCleared ? 'Synced' : 'Live'}</strong>
                </div>
              </div>

              {/* Animated Quick-Entry Input Drawer */}
              <AnimatePresence initial={false}>
                {composerOpen && (
                  <motion.div
                    className="apv-composer"
                    initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginBottom: 8 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div ref={inputRef} className="apv-fake-input">
                      <span className={typedText ? 'has-text' : 'placeholder'}>
                        {typedText || 'Enter merchant or voucher...'}
                      </span>
                      <span className="apv-caret" />
                    </div>
                    <button ref={submitBtnRef} type="button" tabIndex={-1} className="apv-btn-submit">
                      <Send size={11} />
                      <span>{cfg.submitBtn}</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Mini Ledger Rows */}
              <div className="apv-ledger-list">
                <AnimatePresence initial={false}>
                  {newRowVisible && (
                    <motion.div
                      key="new-row"
                      className={`apv-ledger-row ${newRowCleared ? 'cleared' : 'pending'}`}
                      initial={{ opacity: 0, y: -10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <span className="apv-row-id">{cfg.newRowId}</span>
                      <span className="apv-row-title">{cfg.newRowTitle}</span>
                      <strong className="apv-row-amt">{cfg.newRowAmt}</strong>
                      <span
                        ref={statusBadgeRef}
                        className={`apv-status-pill ${newRowCleared ? 'is-cleared' : 'is-pending'}`}
                      >
                        {newRowCleared ? (
                          <>
                            <CheckCircle2 size={10} />
                            <span>Completed</span>
                          </>
                        ) : (
                          <>
                            <Clock size={10} />
                            <span>Pending</span>
                          </>
                        )}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {cfg.rows.map((r) => (
                  <div className="apv-ledger-row cleared" key={r.id}>
                    <span className="apv-row-id">{r.id}</span>
                    <span className="apv-row-title">{r.title}</span>
                    <strong className="apv-row-amt">{r.amt}</strong>
                    <span className="apv-status-pill is-cleared">
                      <CheckCircle2 size={10} />
                      <span>{r.status}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Click Ripple Rings */}
          {ripples.map((r) => (
            <motion.span
              key={r.id}
              className="apv-click-ripple"
              style={{ left: r.x, top: r.y }}
              initial={{ scale: 0.2, opacity: 0.85 }}
              animate={{ scale: 2.4, opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          ))}

          {/* Choreographed Actor SVG Cursor */}
          <motion.div
            className="apv-cursor"
            animate={{
              x: cursorPos.x,
              y: cursorPos.y,
              scale: isClicking ? 0.84 : 1,
            }}
            transition={{
              x: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
              y: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 0.14 },
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="apv-cursor-svg">
              <path
                d="M4 3L19.5 11.2L12.6 13.4L10.2 20.5L4 3Z"
                fill="#059669"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
            <span className="apv-actor-tag">{cfg.actor}</span>
          </motion.div>
        </motion.div>
      </div>

      {/* 3. Minimal Video-Player Control Bar */}
      <div className="apv-player-bar">
        <button
          type="button"
          className="apv-ctrl-btn"
          onClick={() => setIsPlaying((p) => !p)}
          title={isPlaying ? 'Pause demo' : 'Play demo'}
          aria-label={isPlaying ? 'Pause demo' : 'Play demo'}
        >
          {isPlaying ? <Pause size={12} /> : <Play size={12} />}
        </button>

        <button
          type="button"
          className="apv-ctrl-btn"
          onClick={() => {
            resetSequence();
            setIsPlaying(true);
          }}
          title="Restart demo"
          aria-label="Restart demo"
        >
          <RotateCcw size={12} />
        </button>

        <div className="apv-progress-track">
          <div className="apv-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <span className="apv-step-caption">{stepLabel}</span>
      </div>
    </div>
  );
};

export default AdminPromoVideo;
