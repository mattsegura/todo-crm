import React, { useState, useEffect, useRef, useMemo } from 'react';

/**
 * Command Palette / Global Search Component
 * Terminal-styled search modal with keyboard navigation
 */
export function CommandPalette({ 
  isOpen, 
  onClose, 
  items = [], 
  onSelect,
  placeholder = "Type to search...",
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  // Filter items based on query
  const filteredItems = useMemo(() => {
    if (!query.trim()) return items.slice(0, 10);
    
    const lowerQuery = query.toLowerCase();
    return items
      .filter(item => 
        item.title?.toLowerCase().includes(lowerQuery) ||
        item.subtitle?.toLowerCase().includes(lowerQuery) ||
        item.keywords?.some(k => k.toLowerCase().includes(lowerQuery))
      )
      .slice(0, 10);
  }, [items, query]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Reset selection when results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [filteredItems]);

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(i => Math.min(i + 1, filteredItems.length - 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(i => Math.max(i - 1, 0));
        break;
      case 'Enter':
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          onSelect(filteredItems[selectedIndex]);
          onClose();
        }
        break;
      case 'Escape':
        e.preventDefault();
        onClose();
        break;
      default:
        break;
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center pt-24"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      
      {/* Modal */}
      <div 
        className="relative w-full max-w-xl border-2 border-gray-700 bg-black shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-800">
          <span className="text-gray-500 font-mono">{'>'}</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            className="flex-1 bg-transparent font-mono text-white placeholder:text-gray-600 
                       focus:outline-none text-lg"
          />
          <span className="text-gray-700 font-mono text-xs border border-gray-800 px-2 py-1">
            ESC
          </span>
        </div>

        {/* Results */}
        <div className="max-h-80 overflow-y-auto">
          {filteredItems.length === 0 ? (
            <div className="px-4 py-8 text-center font-mono text-gray-600">
              <pre className="text-xs mb-2">
{`┌─────────────────┐
│  NO RESULTS     │
└─────────────────┘`}
              </pre>
              <p className="text-sm">> No matches found_</p>
            </div>
          ) : (
            filteredItems.map((item, index) => (
              <div
                key={item.id || index}
                onClick={() => {
                  onSelect(item);
                  onClose();
                }}
                className={`flex items-center gap-4 px-4 py-3 cursor-pointer transition-all duration-150
                            border-l-2 font-mono
                            ${index === selectedIndex 
                              ? 'bg-gray-900 border-white text-white' 
                              : 'border-transparent text-gray-400 hover:bg-gray-900/50'}`}
              >
                {/* Icon */}
                <span className={`text-lg ${index === selectedIndex ? 'text-white' : 'text-gray-600'}`}>
                  {item.icon || '◎'}
                </span>
                
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="text-sm truncate">{item.title}</div>
                  {item.subtitle && (
                    <div className="text-xs text-gray-600 truncate">{item.subtitle}</div>
                  )}
                </div>

                {/* Type badge */}
                {item.type && (
                  <span className="text-xs px-2 py-0.5 border border-gray-800 text-gray-600 uppercase">
                    {item.type}
                  </span>
                )}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-gray-800 flex items-center justify-between font-mono text-xs text-gray-700">
          <div className="flex items-center gap-4">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>ESC Close</span>
          </div>
          <span>{filteredItems.length} results</span>
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;
