import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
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
    actionBtn: 'New Advance',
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
    actionBtn: 'Record Chit',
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
    actionBtn: 'Post EMI',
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

export const AdminPromoVideo = ({ scheme = 'DAILY' }) => {
  const cfg = SCHEME_SCRIPTS[scheme] || SCHEME_SCRIPTS.DAILY;

  const layerRef = useRef(null);
  const newBtnRef = useRef(null);
  const inputRef = useRef(null);
  const submitBtnRef = useRef(null);
  const statusBadgeRef = useRef(null);

  const [activeNavIdx, setActiveNavIdx] = useState(0);
  const [hoveredTarget, setHoveredTarget] = useState(null); // 'new' | 'submit' | 'status' | null
  const [composerOpen, setComposerOpen] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [newRowVisible, setNewRowVisible] = useState(false);
  const [newRowCleared, setNewRowCleared] = useState(false);
  const [zoomState, setZoomState] = useState({ scale: 1, x: 0, y: 0 });
  const [cursorPos, setCursorPos] = useState({ x: 310, y: 95 });
  const [isClicking, setIsClicking] = useState(false);
  const [ripples, setRipples] = useState([]);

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

  useEffect(() => {
    let cancelled = false;
    const timers = [];

    const wait = (ms) =>
      new Promise((resolve) => {
        const id = setTimeout(resolve, ms);
        timers.push(id);
      });

    const resetAll = () => {
      setActiveNavIdx(0);
      setHoveredTarget(null);
      setComposerOpen(false);
      setTypedText('');
      setNewRowVisible(false);
      setNewRowCleared(false);
      setZoomState({ scale: 1, x: 0, y: 0 });
    };

    const runLoop = async () => {
      while (!cancelled) {
        resetAll();
        await wait(450);
        if (cancelled) break;

        // Step 1: Glide to + New button & click
        const ptNew = getCenterInLayer(newBtnRef.current);
        setCursorPos(ptNew);
        await wait(550);
        if (cancelled) break;
        setHoveredTarget('new');
        await wait(160);
        triggerClickAt(ptNew);
        setComposerOpen(true);
        setActiveNavIdx(1);
        setZoomState({ scale: 1.035, x: -4, y: 6 });

        // Step 2: Glide to input, click, & type smoothly character-by-character
        await wait(480);
        if (cancelled) break;
        const ptInput = getCenterInLayer(inputRef.current);
        setHoveredTarget(null);
        setCursorPos(ptInput);
        await wait(480);
        if (cancelled) break;
        triggerClickAt(ptInput);

        for (let i = 1; i <= cfg.typingText.length; i++) {
          if (cancelled) break;
          setTypedText(cfg.typingText.slice(0, i));
          await wait(55);
        }
        if (cancelled) break;

        // Step 3: Glide to Submit button & click
        await wait(240);
        const ptSubmit = getCenterInLayer(submitBtnRef.current);
        setCursorPos(ptSubmit);
        await wait(480);
        if (cancelled) break;
        setHoveredTarget('submit');
        await wait(140);
        triggerClickAt(ptSubmit);
        setHoveredTarget(null);
        setNewRowVisible(true);
        setComposerOpen(false);
        setActiveNavIdx(3);
        setZoomState({ scale: 1.035, x: -4, y: -12 });

        // Step 4: Glide to Pending pill & mark Completed
        await wait(700);
        if (cancelled) break;
        const ptBadge = getCenterInLayer(statusBadgeRef.current);
        setCursorPos(ptBadge);
        await wait(560);
        if (cancelled) break;
        setHoveredTarget('status');
        await wait(160);
        triggerClickAt(ptBadge);
        setHoveredTarget(null);
        setNewRowCleared(true);
        setActiveNavIdx(4);
        setZoomState({ scale: 1, x: 0, y: 0 });

        // Hold completed state smoothly before next seamless cycle
        await wait(2200);
      }
    };

    runLoop();

    return () => {
      cancelled = true;
      timers.forEach((id) => clearTimeout(id));
    };
  }, [scheme, cfg, getCenterInLayer, triggerClickAt]);

  return (
    <div className="apv-frame" aria-label="Interactive product walkthrough video">
      {/* 1. Browser Chrome */}
      <div className="apv-chrome">
        <div className="apv-dots">
          <span /><span /><span />
        </div>
        <div className="apv-url">{cfg.url}</div>
        <div className="apv-live-badge">
          <span className="apv-live-dot" />
          <span>LIVE PORTAL</span>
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
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="apv-app-shell">
            {/* Mini App Sidebar */}
            <div className="apv-app-sidebar">
              {[LayoutDashboard, Activity, Users, Wallet, ShieldCheck].map((IconComp, idx) => (
                <div
                  key={idx}
                  className={`apv-side-ico ${activeNavIdx === idx ? 'active' : ''}`}
                >
                  <IconComp size={13} />
                </div>
              ))}
            </div>

            {/* Mini App Main Content */}
            <div className="apv-app-main">
              <div className="apv-app-topbar">
                <div>
                  <span className="apv-app-kicker">{cfg.pageTitle}</span>
                  <motion.strong
                    key={newRowCleared ? 'upd' : 'base'}
                    className="apv-app-vol"
                    initial={{ opacity: 0.65, y: 2 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                  >
                    {newRowCleared ? cfg.updatedVolume : cfg.baseVolume}
                  </motion.strong>
                </div>
                <button
                  ref={newBtnRef}
                  type="button"
                  tabIndex={-1}
                  className={`apv-btn-new ${composerOpen || hoveredTarget === 'new' ? 'active' : ''}`}
                >
                  <Plus size={12} />
                  <span>{cfg.actionBtn}</span>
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
                    animate={{ opacity: 1, height: 'auto', marginBottom: 6 }}
                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div ref={inputRef} className="apv-fake-input">
                      <span className={typedText ? 'has-text' : 'placeholder'}>
                        {typedText || 'Enter merchant or voucher...'}
                      </span>
                      <span className="apv-caret" />
                    </div>
                    <button
                      ref={submitBtnRef}
                      type="button"
                      tabIndex={-1}
                      className={`apv-btn-submit ${hoveredTarget === 'submit' ? 'hovered' : ''}`}
                    >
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
                      initial={{ opacity: 0, y: -12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <span className="apv-row-id">{cfg.newRowId}</span>
                      <span className="apv-row-title">{cfg.newRowTitle}</span>
                      <strong className="apv-row-amt">{cfg.newRowAmt}</strong>
                      <span
                        ref={statusBadgeRef}
                        className={`apv-status-pill ${newRowCleared ? 'is-cleared' : 'is-pending'} ${hoveredTarget === 'status' ? 'is-hovered' : ''}`}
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
              initial={{ scale: 0.25, opacity: 0.9 }}
              animate={{ scale: 2.6, opacity: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
            />
          ))}

          {/* Choreographed Actor SVG Cursor with Spring Physics */}
          <motion.div
            className="apv-cursor"
            animate={{
              x: cursorPos.x,
              y: cursorPos.y,
              scale: isClicking ? 0.84 : 1,
            }}
            transition={{
              x: { type: 'spring', stiffness: 165, damping: 24, mass: 0.85 },
              y: { type: 'spring', stiffness: 165, damping: 24, mass: 0.85 },
              scale: { duration: 0.14 },
            }}
          >
            <span className="apv-cursor-halo" />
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
    </div>
  );
};

export default AdminPromoVideo;
