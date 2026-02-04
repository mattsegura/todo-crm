import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { formatTime } from '../../utils/helpers';

const pageTitles = {
  '/': 'DASHBOARD',
  '/contacts': 'CONTACTS',
  '/contacts/new': 'NEW_CONTACT',
  '/tasks': 'TASKS',
  '/settings': 'SETTINGS',
};

export function TopBar() {
  const [time, setTime] = useState(new Date());
  const location = useLocation();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Get page title, handle dynamic routes
  const getPageTitle = () => {
    if (location.pathname.startsWith('/contacts/') && location.pathname !== '/contacts/new') {
      return 'CONTACT_DETAIL';
    }
    return pageTitles[location.pathname] || 'CRM_SYSTEM';
  };

  return (
    <header className="h-12 border-b border-gray-800 bg-black/50 flex items-center justify-between px-6 font-mono text-xs text-gray-600">
      <div className="flex items-center gap-4">
        <span className="animate-pulse text-green-500">●</span>
        <span className="text-white tracking-widest">{getPageTitle()}</span>
        <span className="text-gray-700">│</span>
        <span className="text-gray-500">
          {location.pathname}
        </span>
      </div>
      
      <div className="flex items-center gap-6">
        <span className="text-gray-500">
          SYS_TIME: <span className="text-white">{formatTime(time)}</span>
        </span>
        <span className="text-gray-700">│</span>
        <span className="text-green-600">SYSTEM_ACTIVE</span>
      </div>
    </header>
  );
}

export default TopBar;
