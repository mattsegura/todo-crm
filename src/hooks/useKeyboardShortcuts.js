import { useEffect, useCallback } from 'react';

/**
 * Custom hook for handling keyboard shortcuts
 * @param {Object} shortcuts - Object mapping key combinations to callbacks
 * @example
 * useKeyboardShortcuts({
 *   'ctrl+k': () => openSearch(),
 *   'ctrl+n': () => createNew(),
 *   'escape': () => closeModal(),
 * });
 */
export function useKeyboardShortcuts(shortcuts) {
  const handleKeyDown = useCallback((event) => {
    const key = event.key.toLowerCase();
    const ctrl = event.ctrlKey || event.metaKey;
    const shift = event.shiftKey;
    const alt = event.altKey;

    // Build the key combination string
    let combo = '';
    if (ctrl) combo += 'ctrl+';
    if (shift) combo += 'shift+';
    if (alt) combo += 'alt+';
    combo += key;

    // Check if we have a handler for this combination
    if (shortcuts[combo]) {
      // Don't trigger shortcuts when typing in inputs
      const tagName = event.target.tagName.toLowerCase();
      const isInput = tagName === 'input' || tagName === 'textarea' || tagName === 'select';
      
      // Allow escape to work even in inputs
      if (isInput && key !== 'escape') {
        return;
      }

      event.preventDefault();
      shortcuts[combo](event);
    }
  }, [shortcuts]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}

// Predefined shortcut configurations
export const SHORTCUTS = {
  SEARCH: 'ctrl+k',
  NEW: 'ctrl+n',
  SAVE: 'ctrl+s',
  CLOSE: 'escape',
  DELETE: 'ctrl+backspace',
  HELP: 'ctrl+/',
  HOME: 'ctrl+h',
};

export default useKeyboardShortcuts;
