import React, { useState, useEffect, useMemo } from 'react';
import Settings from './pages/Settings';

const generateId = () => Math.random().toString(36).substr(2, 9);

// ASCII Art Header
const AsciiHeader = () => (
  <pre className="text-center text-xs sm:text-sm font-mono select-none animate-flicker leading-tight">
{`
 ████████╗ ██████╗ ██████╗  ██████╗ 
 ╚══██╔══╝██╔═══██╗██╔══██╗██╔═══██╗
    ██║   ██║   ██║██║  ██║██║   ██║
    ██║   ██║   ██║██║  ██║██║   ██║
    ██║   ╚██████╔╝██████╔╝╚██████╔╝
    ╚═╝    ╚═════╝ ╚═════╝  ╚═════╝ 
`}
  </pre>
);

// Task Input Component
function TaskInput({ onAdd }) {
  const [value, setValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (value.trim()) {
      onAdd(value.trim());
      setValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <div className={`relative border-2 transition-all duration-300 ${
        isFocused ? 'border-white shadow-glow' : 'border-gray-700'
      }`}>
        <div className="absolute -top-3 left-4 bg-black px-2 font-mono text-xs text-gray-500">
          {'>'} NEW_TASK
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Enter task..."
          className="w-full px-4 py-4 bg-transparent font-mono text-white placeholder:text-gray-600 
                     focus:outline-none text-lg tracking-wide"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 border border-gray-700
                     font-mono text-sm text-gray-400 hover:text-black hover:border-white
                     hover:shadow-glow transition-all duration-300 active:scale-95
                     hover:bg-white"
        >
          [ENTER]
        </button>
      </div>
    </form>
  );
}

// Task Item Component
function TaskItem({ task, onToggle, onDelete, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => onDelete(task.id), 300);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${index * 50}ms` }}
      className={`group flex items-center gap-4 px-4 py-3 border border-gray-800 
                  font-mono transition-all duration-300 animate-slideIn
                  hover:border-gray-500 hover:bg-gray-900/50
                  ${task.completed ? 'opacity-50' : ''}
                  ${isDeleting ? 'animate-glitchOut' : ''}`}
    >
      {/* ASCII Checkbox */}
      <button
        onClick={() => onToggle(task.id)}
        className={`flex-shrink-0 w-6 h-6 border-2 transition-all duration-300 flex items-center justify-center
                    font-bold text-sm
                    ${task.completed 
                      ? 'border-white bg-white text-black' 
                      : 'border-gray-600 hover:border-white text-transparent hover:text-gray-600'}`}
      >
        {task.completed ? '×' : '×'}
      </button>

      {/* Task Number */}
      <span className="text-gray-600 text-sm w-8 font-mono">
        {String(index + 1).padStart(2, '0')}.
      </span>

      {/* Task Text */}
      <span className={`flex-1 transition-all duration-300 tracking-wide ${
        task.completed 
          ? 'text-gray-600 line-through decoration-gray-500' 
          : 'text-white'
      }`}>
        {isHovered && !task.completed && <span className="text-white animate-blink mr-1">▌</span>}
        {task.text}
      </span>

      {/* Status Badge */}
      <span className={`text-xs px-2 py-1 border transition-all duration-300 uppercase tracking-widest ${
        task.completed 
          ? 'border-green-800 text-green-600' 
          : 'border-gray-700 text-gray-600'
      }`}>
        {task.completed ? 'DONE' : 'TODO'}
      </span>

      {/* Delete Button */}
      <button
        onClick={handleDelete}
        className="opacity-0 group-hover:opacity-100 px-2 py-1 text-gray-600 
                   hover:text-white hover:bg-red-900/50 border border-transparent
                   hover:border-red-800 transition-all duration-300 font-mono text-sm"
      >
        [DEL]
      </button>
    </div>
  );
}

// Filter Buttons Component
function FilterButtons({ filter, setFilter, counts }) {
  const filters = [
    { key: 'all', label: 'ALL', count: counts.all },
    { key: 'active', label: 'ACTIVE', count: counts.active },
    { key: 'completed', label: 'DONE', count: counts.completed },
  ];

  return (
    <div className="flex gap-1 font-mono text-sm">
      {filters.map(({ key, label, count }) => (
        <button
          key={key}
          onClick={() => setFilter(key)}
          className={`px-4 py-2 border transition-all duration-300 tracking-wider
                      ${filter === key
                        ? 'border-white bg-white text-black'
                        : 'border-gray-700 text-gray-500 hover:border-gray-500 hover:text-white'
                      }`}
        >
          [{label}:{count}]
        </button>
      ))}
    </div>
  );
}

// Stats Display
function StatsDisplay({ counts }) {
  return (
    <div className="font-mono text-xs text-gray-600 flex gap-6 justify-center">
      <span>TOTAL: <span className="text-white">{counts.all}</span></span>
      <span>│</span>
      <span>PENDING: <span className="text-yellow-500">{counts.active}</span></span>
      <span>│</span>
      <span>COMPLETE: <span className="text-green-500">{counts.completed}</span></span>
    </div>
  );
}

// Main App Component
function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('todos-ascii');
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState('all');
  const [time, setTime] = useState(new Date());
  const [currentPage, setCurrentPage] = useState('home');

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('todos-ascii', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    setTasks([...tasks, { id: generateId(), text, completed: false, createdAt: Date.now() }]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed));
  };

  const filteredTasks = useMemo(() => {
    switch (filter) {
      case 'active':
        return tasks.filter((task) => !task.completed);
      case 'completed':
        return tasks.filter((task) => task.completed);
      default:
        return tasks;
    }
  }, [tasks, filter]);

  const counts = useMemo(
    () => ({
      all: tasks.length,
      active: tasks.filter((t) => !t.completed).length,
      completed: tasks.filter((t) => t.completed).length,
    }),
    [tasks]
  );

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { hour12: false });
  };

  // Render Settings page if on settings
  if (currentPage === 'settings') {
    return <Settings onBack={() => setCurrentPage('home')} />;
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Scanline Effect */}
      <div className="fixed inset-0 pointer-events-none z-50 scanlines" />
      
      {/* CRT Flicker */}
      <div className="fixed inset-0 pointer-events-none z-40 crt-flicker" />

      {/* Grid Background */}
      <div className="fixed inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
        }} />
      </div>

      <div className="relative max-w-2xl mx-auto px-6 py-8">
        {/* Top Bar */}
        <div className="flex justify-between items-center mb-6 font-mono text-xs text-gray-600 border-b border-gray-800 pb-4">
          <span className="animate-pulse">● SYSTEM ACTIVE</span>
          <span>{formatTime(time)}</span>
          <button
            onClick={() => setCurrentPage('settings')}
            className="text-gray-600 hover:text-white transition-all duration-300 hover:shadow-glow px-2 py-1 border border-transparent hover:border-gray-700"
          >
            [CONFIG]
          </button>
        </div>

        {/* ASCII Header */}
        <div className="mb-8">
          <AsciiHeader />
          <p className="text-center font-mono text-gray-600 text-sm tracking-widest mt-2">
            ─── TASK MANAGEMENT SYSTEM ───
          </p>
        </div>

        {/* Stats */}
        <div className="mb-6">
          <StatsDisplay counts={counts} />
        </div>

        {/* Task Input */}
        <div className="mb-8">
          <TaskInput onAdd={addTask} />
        </div>

        {/* Filter Buttons */}
        {tasks.length > 0 && (
          <div className="mb-6 flex justify-center">
            <FilterButtons filter={filter} setFilter={setFilter} counts={counts} />
          </div>
        )}

        {/* Task List */}
        <div className="space-y-2">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-16 font-mono">
              <pre className="text-gray-700 text-xs mb-4 animate-pulse">
{`
    ┌─────────────────────┐
    │                     │
    │   NO TASKS FOUND    │
    │                     │
    └─────────────────────┘
`}
              </pre>
              <p className="text-gray-600 text-sm">
                {filter === 'all'
                  ? '> Enter a task above to begin_'
                  : filter === 'active'
                  ? '> All tasks completed_'
                  : '> No completed tasks_'}
              </p>
            </div>
          ) : (
            filteredTasks.map((task, index) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
                index={index}
              />
            ))
          )}
        </div>

        {/* Footer */}
        {tasks.length > 0 && (
          <footer className="mt-8 pt-4 border-t border-gray-800 flex items-center justify-between font-mono text-sm">
            <span className="text-gray-600">
              {counts.active} task{counts.active !== 1 ? 's' : ''} remaining
              <span className="animate-blink">_</span>
            </span>
            {counts.completed > 0 && (
              <button
                onClick={clearCompleted}
                className="px-4 py-2 text-gray-600 border border-gray-800
                           hover:text-red-500 hover:border-red-800 hover:bg-red-900/20
                           transition-all duration-300"
              >
                [CLEAR_DONE]
              </button>
            )}
          </footer>
        )}

        {/* Bottom decoration */}
        <div className="mt-12 text-center font-mono text-xs text-gray-800">
          <pre>
{`═══════════════════════════════════════════════════
                    EOF
═══════════════════════════════════════════════════`}
          </pre>
        </div>
      </div>
    </div>
  );
}

export default App;
