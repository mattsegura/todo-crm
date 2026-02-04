import React from 'react';
import { useApp } from '../../context/AppContext';

export function CRTEffects() {
  const { state } = useApp();
  const { scanlineEffect } = state.settings;

  return (
    <>
      {/* Scanline Effect */}
      {scanlineEffect && (
        <div className="fixed inset-0 pointer-events-none z-50 scanlines" />
      )}
      
      {/* CRT Flicker */}
      <div className="fixed inset-0 pointer-events-none z-40 crt-flicker" />

      {/* Grid Background */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
        }} />
      </div>
    </>
  );
}

export default CRTEffects;
