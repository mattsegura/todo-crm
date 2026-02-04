import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { CRTEffects } from '../Terminal';

export function Layout() {
  return (
    <div className="min-h-screen bg-black text-white flex">
      <CRTEffects />
      
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col relative">
        <TopBar />
        
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-5xl mx-auto">
            <Outlet />
          </div>
        </main>

        {/* Bottom decoration */}
        <footer className="border-t border-gray-800 py-2 px-6 font-mono text-xs text-gray-800 text-center">
          ═══════════════════════════════════════════════════════════════════════════════
        </footer>
      </div>
    </div>
  );
}

export default Layout;
