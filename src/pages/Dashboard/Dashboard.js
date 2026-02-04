import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { AsciiHeader } from '../../components/Terminal';
import { formatDate } from '../../utils/helpers';

function StatCard({ label, value, subValue, color = 'text-white' }) {
  return (
    <div className="border border-gray-800 p-4 hover:border-gray-700 transition-all duration-300">
      <div className="font-mono text-xs text-gray-600 mb-2">{label}</div>
      <div className={`font-mono text-2xl ${color}`}>{value}</div>
      {subValue && (
        <div className="font-mono text-xs text-gray-500 mt-1">{subValue}</div>
      )}
    </div>
  );
}

function RecentItem({ icon, title, subtitle, time, to }) {
  return (
    <Link 
      to={to}
      className="flex items-center gap-4 py-3 px-4 border-b border-gray-800 last:border-0
                 hover:bg-gray-900/50 transition-all duration-300 group"
    >
      <span className="text-gray-600 group-hover:text-white transition-colors">{icon}</span>
      <div className="flex-1 min-w-0">
        <div className="font-mono text-sm text-white truncate">{title}</div>
        <div className="font-mono text-xs text-gray-600">{subtitle}</div>
      </div>
      <div className="font-mono text-xs text-gray-700">{time}</div>
    </Link>
  );
}

export function Dashboard() {
  const { state } = useApp();
  const { contacts, tasks } = state;

  // Calculate stats
  const totalContacts = contacts.length;
  const activeContacts = contacts.filter((c) => c.status !== 'inactive').length;
  const customerCount = contacts.filter((c) => c.status === 'customer').length;
  const leadCount = contacts.filter((c) => c.status === 'lead').length;

  const totalTasks = tasks.length;
  const pendingTasks = tasks.filter((t) => !t.completed).length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Recent contacts (last 5)
  const recentContacts = [...contacts]
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
    .slice(0, 5);

  // Recent/pending tasks (last 5)
  const recentTasks = [...tasks]
    .filter((t) => !t.completed)
    .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <AsciiHeader type="dashboard" subtitle="SYSTEM OVERVIEW" />

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard 
          label="TOTAL_CONTACTS" 
          value={totalContacts} 
          subValue={`${activeContacts} active`}
          color="text-cyan-500"
        />
        <StatCard 
          label="CUSTOMERS" 
          value={customerCount}
          subValue={totalContacts > 0 ? `${Math.round((customerCount / totalContacts) * 100)}% of total` : '---'}
          color="text-green-500"
        />
        <StatCard 
          label="LEADS" 
          value={leadCount}
          subValue="awaiting conversion"
          color="text-yellow-500"
        />
        <StatCard 
          label="PENDING_TASKS" 
          value={pendingTasks}
          subValue={`${completionRate}% complete`}
          color="text-orange-500"
        />
      </div>

      {/* Two Column Layout */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Recent Contacts */}
        <div className="border border-gray-800">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800 bg-gray-900/30">
            <span className="font-mono text-sm text-white tracking-wider">[RECENT_CONTACTS]</span>
            <Link 
              to="/contacts" 
              className="font-mono text-xs text-gray-500 hover:text-white transition-colors"
            >
              VIEW_ALL →
            </Link>
          </div>
          <div>
            {recentContacts.length === 0 ? (
              <div className="p-8 text-center font-mono text-gray-600 text-sm">
                <pre className="text-xs mb-2">
{`┌─────────────────┐
│  NO CONTACTS    │
└─────────────────┘`}
                </pre>
                <Link to="/contacts/new" className="text-cyan-500 hover:text-cyan-400">
                  + ADD_FIRST_CONTACT
                </Link>
              </div>
            ) : (
              recentContacts.map((contact) => (
                <RecentItem
                  key={contact.id}
                  icon="◉"
                  title={contact.name}
                  subtitle={contact.company || contact.email}
                  time={formatDate(contact.createdAt)}
                  to={`/contacts/${contact.id}`}
                />
              ))
            )}
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="border border-gray-800">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800 bg-gray-900/30">
            <span className="font-mono text-sm text-white tracking-wider">[PENDING_TASKS]</span>
            <Link 
              to="/tasks" 
              className="font-mono text-xs text-gray-500 hover:text-white transition-colors"
            >
              VIEW_ALL →
            </Link>
          </div>
          <div>
            {recentTasks.length === 0 ? (
              <div className="p-8 text-center font-mono text-gray-600 text-sm">
                <pre className="text-xs mb-2">
{`┌─────────────────┐
│   NO TASKS      │
└─────────────────┘`}
                </pre>
                <Link to="/tasks" className="text-yellow-500 hover:text-yellow-400">
                  + ADD_FIRST_TASK
                </Link>
              </div>
            ) : (
              recentTasks.map((task) => (
                <RecentItem
                  key={task.id}
                  icon="◎"
                  title={task.text}
                  subtitle={task.priority ? `Priority: ${task.priority.toUpperCase()}` : 'No priority'}
                  time={formatDate(task.createdAt)}
                  to="/tasks"
                />
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick Stats Bar */}
      <div className="border border-gray-800 p-4 font-mono text-xs">
        <div className="flex items-center justify-between text-gray-600">
          <span>SYSTEM_STATUS: <span className="text-green-500">OPERATIONAL</span></span>
          <span>│</span>
          <span>CONTACTS: <span className="text-cyan-500">{totalContacts}</span></span>
          <span>│</span>
          <span>TASKS: <span className="text-white">{totalTasks}</span></span>
          <span>│</span>
          <span>COMPLETION: <span className="text-green-500">{completionRate}%</span></span>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
