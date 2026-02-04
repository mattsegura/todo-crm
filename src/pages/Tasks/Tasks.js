import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { AsciiHeader } from '../../components/Terminal';
import { Button } from '../../components/Forms';
import { TASK_PRIORITIES } from '../../utils/helpers';

// Task Input Component
function TaskInput({ onAdd, contacts }) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('normal');
  const [contactId, setContactId] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd({
        text: text.trim(),
        priority,
        contactId: contactId || null,
      });
      setText('');
      setPriority('normal');
      setContactId('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className={`relative border-2 transition-all duration-300 ${
        isFocused ? 'border-white shadow-glow' : 'border-gray-700'
      }`}>
        <div className="absolute -top-3 left-4 bg-black px-2 font-mono text-xs text-gray-500">
          {'>'} NEW_TASK
        </div>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Enter task..."
          className="w-full px-4 py-4 bg-transparent font-mono text-white placeholder:text-gray-600 
                     focus:outline-none text-lg tracking-wide"
        />
      </div>
      
      <div className="flex items-center gap-3">
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="bg-black border border-gray-700 text-white font-mono text-xs px-3 py-2
                     focus:border-white focus:outline-none cursor-pointer"
        >
          {TASK_PRIORITIES.map((p) => (
            <option key={p.value} value={p.value}>[{p.label}]</option>
          ))}
        </select>

        {contacts.length > 0 && (
          <select
            value={contactId}
            onChange={(e) => setContactId(e.target.value)}
            className="bg-black border border-gray-700 text-white font-mono text-xs px-3 py-2
                       focus:border-white focus:outline-none cursor-pointer flex-1 max-w-xs"
          >
            <option value="">[NO_CONTACT]</option>
            {contacts.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        )}

        <Button type="submit" variant="primary" size="sm">
          [ADD]
        </Button>
      </div>
    </form>
  );
}

// Task Item Component
function TaskItem({ task, onToggle, onDelete, index, contacts }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => onDelete(task.id), 300);
  };

  const priorityConfig = TASK_PRIORITIES.find((p) => p.value === task.priority) || TASK_PRIORITIES[2];
  const linkedContact = task.contactId ? contacts.find((c) => c.id === task.contactId) : null;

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
      {/* Checkbox */}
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

      {/* Priority */}
      <span className={`text-xs ${priorityConfig.color}`}>
        [{priorityConfig.label.slice(0, 3)}]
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

      {/* Linked Contact */}
      {linkedContact && (
        <span className="text-xs px-2 py-1 border border-cyan-900 text-cyan-600">
          @{linkedContact.name.split(' ')[0]}
        </span>
      )}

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

export function Tasks() {
  const { state, addTask, toggleTask, deleteTask, clearCompletedTasks } = useApp();
  const { tasks, contacts } = state;

  const [filter, setFilter] = useState('all');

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

  return (
    <div className="space-y-6">
      <AsciiHeader type="tasks" subtitle="TASK MANAGEMENT" />

      {/* Stats */}
      <div className="font-mono text-xs text-gray-600 flex gap-6 justify-center">
        <span>TOTAL: <span className="text-white">{counts.all}</span></span>
        <span>│</span>
        <span>PENDING: <span className="text-yellow-500">{counts.active}</span></span>
        <span>│</span>
        <span>COMPLETE: <span className="text-green-500">{counts.completed}</span></span>
      </div>

      {/* Task Input */}
      <TaskInput onAdd={addTask} contacts={contacts} />

      {/* Filter Buttons */}
      {tasks.length > 0 && (
        <div className="flex justify-center">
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
              contacts={contacts}
            />
          ))
        )}
      </div>

      {/* Footer */}
      {tasks.length > 0 && (
        <footer className="pt-4 border-t border-gray-800 flex items-center justify-between font-mono text-sm">
          <span className="text-gray-600">
            {counts.active} task{counts.active !== 1 ? 's' : ''} remaining
            <span className="animate-blink">_</span>
          </span>
          {counts.completed > 0 && (
            <Button variant="danger" size="sm" onClick={clearCompletedTasks}>
              [CLEAR_DONE]
            </Button>
          )}
        </footer>
      )}
    </div>
  );
}

export default Tasks;
