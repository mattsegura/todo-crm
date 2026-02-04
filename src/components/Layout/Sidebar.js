import React from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../../context/AppContext';

const navItems = [
  { path: '/', label: 'DASH', icon: '◈' },
  { path: '/contacts', label: 'CONTACTS', icon: '◉' },
  { path: '/tasks', label: 'TASKS', icon: '◎' },
  { path: '/settings', label: 'CONFIG', icon: '◇' },
];

export function Sidebar() {
  const { state } = useApp();
  const pendingTasks = state.tasks.filter((t) => !t.completed).length;
  const totalContacts = state.contacts.length;

  return (
    <aside className="w-48 border-r border-gray-800 bg-black/50 flex flex-col">
      {/* Logo */}
      <div className="p-4 border-b border-gray-800">
        <pre className="text-xs font-mono text-white leading-tight">
{` ██████╗██████╗ ███╗   ███╗
██╔════╝██╔══██╗████╗ ████║
██║     ██████╔╝██╔████╔██║
██║     ██╔══██╗██║╚██╔╝██║
╚██████╗██║  ██║██║ ╚═╝ ██║
 ╚═════╝╚═╝  ╚═╝╚═╝     ╚═╝`}
        </pre>
        <p className="text-center text-gray-600 text-xs mt-1 font-mono">v1.0.0</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4">
        {navItems.map(({ path, label, icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 font-mono text-sm transition-all duration-300
               border-l-2 hover:bg-gray-900/50 hover:text-white
               ${isActive 
                 ? 'border-white text-white bg-gray-900/30' 
                 : 'border-transparent text-gray-500 hover:border-gray-700'}`
            }
          >
            <span className="text-lg">{icon}</span>
            <span className="tracking-wider">[{label}]</span>
            {/* Badge for tasks */}
            {label === 'TASKS' && pendingTasks > 0 && (
              <span className="ml-auto text-xs px-1.5 py-0.5 bg-yellow-900/50 text-yellow-500 border border-yellow-800">
                {pendingTasks}
              </span>
            )}
            {/* Badge for contacts */}
            {label === 'CONTACTS' && totalContacts > 0 && (
              <span className="ml-auto text-xs px-1.5 py-0.5 bg-cyan-900/50 text-cyan-500 border border-cyan-800">
                {totalContacts}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer Stats */}
      <div className="p-4 border-t border-gray-800 font-mono text-xs text-gray-600">
        <div className="space-y-1">
          <div className="flex justify-between">
            <span>CONTACTS:</span>
            <span className="text-cyan-500">{totalContacts}</span>
          </div>
          <div className="flex justify-between">
            <span>PENDING:</span>
            <span className="text-yellow-500">{pendingTasks}</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
