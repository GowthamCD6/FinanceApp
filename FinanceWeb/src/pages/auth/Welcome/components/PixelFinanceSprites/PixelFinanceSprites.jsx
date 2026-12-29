import React from 'react';

export const PixelVaultSprite = ({ className = '' }) => (
  <svg
    viewBox="0 0 16 16"
    width="36"
    height="36"
    shapeRendering="crispEdges"
    className={`pixel-sprite ${className}`}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="12" height="12" fill="#0F172A" />
    <rect x="3" y="3" width="10" height="10" fill="#1E293B" />
    <rect x="4" y="4" width="8" height="8" fill="#0B2235" />
    <rect x="2" y="2" width="12" height="1" fill="#38BDF8" />
    <rect x="2" y="13" width="12" height="1" fill="#0284C7" />
    <rect x="7" y="6" width="2" height="2" fill="#34D399" />
    <rect x="6" y="7" width="1" height="2" fill="#059669" />
    <rect x="9" y="7" width="1" height="2" fill="#059669" />
    <rect x="7" y="9" width="2" height="1" fill="#059669" />
    <rect x="3" y="14" width="2" height="1" fill="#0F172A" />
    <rect x="11" y="14" width="2" height="1" fill="#0F172A" />
  </svg>
);

export const PixelCoinStackSprite = ({ className = '' }) => (
  <svg
    viewBox="0 0 16 16"
    width="34"
    height="34"
    shapeRendering="crispEdges"
    className={`pixel-sprite ${className}`}
    aria-hidden="true"
  >
    {/* Top coin */}
    <rect x="5" y="2" width="6" height="1" fill="#6EE7B7" />
    <rect x="4" y="3" width="8" height="2" fill="#10B981" />
    <rect x="5" y="3" width="2" height="1" fill="#A7F3D0" />
    <rect x="4" y="5" width="8" height="1" fill="#059669" />
    {/* Middle coin */}
    <rect x="3" y="7" width="8" height="2" fill="#38BDF8" />
    <rect x="4" y="7" width="2" height="1" fill="#BAE6FD" />
    <rect x="3" y="9" width="8" height="1" fill="#0284C7" />
    {/* Bottom coin */}
    <rect x="5" y="11" width="8" height="2" fill="#059669" />
    <rect x="6" y="11" width="2" height="1" fill="#34D399" />
    <rect x="5" y="13" width="8" height="1" fill="#064E3B" />
  </svg>
);

export const PixelChartSprite = ({ className = '' }) => (
  <svg
    viewBox="0 0 16 16"
    width="36"
    height="36"
    shapeRendering="crispEdges"
    className={`pixel-sprite ${className}`}
    aria-hidden="true"
  >
    <rect x="2" y="13" width="12" height="1" fill="#0F172A" />
    <rect x="3" y="9" width="2" height="4" fill="#0284C7" />
    <rect x="3" y="9" width="2" height="1" fill="#38BDF8" />
    <rect x="7" y="6" width="2" height="7" fill="#059669" />
    <rect x="7" y="6" width="2" height="1" fill="#34D399" />
    <rect x="11" y="3" width="2" height="10" fill="#10B981" />
    <rect x="11" y="3" width="2" height="1" fill="#6EE7B7" />
    <rect x="10" y="2" width="1" height="1" fill="#34D399" />
    <rect x="13" y="2" width="1" height="1" fill="#34D399" />
  </svg>
);

export const PixelShieldSprite = ({ className = '' }) => (
  <svg
    viewBox="0 0 16 16"
    width="34"
    height="34"
    shapeRendering="crispEdges"
    className={`pixel-sprite ${className}`}
    aria-hidden="true"
  >
    <rect x="4" y="2" width="8" height="2" fill="#0F172A" />
    <rect x="3" y="4" width="10" height="4" fill="#0B2235" />
    <rect x="4" y="8" width="8" height="2" fill="#0284C7" />
    <rect x="5" y="10" width="6" height="2" fill="#059669" />
    <rect x="7" y="12" width="2" height="2" fill="#34D399" />
    <rect x="6" y="5" width="4" height="3" fill="#34D399" />
    <rect x="7" y="6" width="2" height="1" fill="#FFFFFF" />
  </svg>
);
