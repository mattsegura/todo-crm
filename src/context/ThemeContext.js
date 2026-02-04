import React, { createContext, useContext, useState, useEffect } from 'react';

// Theme definitions
export const themes = {
  terminal: {
    name: 'Terminal',
    colors: {
      bg: '#000000',
      bgSecondary: '#0a0a0a',
      text: '#ffffff',
      textMuted: '#666666',
      border: '#333333',
      accent: '#00ff00',
      accentSecondary: '#00cc00',
      danger: '#ff4444',
      warning: '#ffaa00',
      success: '#00ff00',
    },
  },
  matrix: {
    name: 'Matrix',
    colors: {
      bg: '#0d0d0d',
      bgSecondary: '#001a00',
      text: '#00ff00',
      textMuted: '#006600',
      border: '#003300',
      accent: '#00ff00',
      accentSecondary: '#00cc00',
      danger: '#ff0000',
      warning: '#ffff00',
      success: '#00ff00',
    },
  },
  amber: {
    name: 'Amber',
    colors: {
      bg: '#1a1000',
      bgSecondary: '#0d0800',
      text: '#ffb000',
      textMuted: '#805800',
      border: '#4d3500',
      accent: '#ffb000',
      accentSecondary: '#cc8c00',
      danger: '#ff4444',
      warning: '#ffcc00',
      success: '#88ff00',
    },
  },
  blue: {
    name: 'Blue Screen',
    colors: {
      bg: '#000033',
      bgSecondary: '#000022',
      text: '#00aaff',
      textMuted: '#005588',
      border: '#003366',
      accent: '#00aaff',
      accentSecondary: '#0088cc',
      danger: '#ff4444',
      warning: '#ffaa00',
      success: '#00ff88',
    },
  },
  cyberpunk: {
    name: 'Cyberpunk',
    colors: {
      bg: '#0a0014',
      bgSecondary: '#14001f',
      text: '#ff00ff',
      textMuted: '#660066',
      border: '#330033',
      accent: '#00ffff',
      accentSecondary: '#ff00ff',
      danger: '#ff0055',
      warning: '#ffff00',
      success: '#00ff88',
    },
  },
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [themeName, setThemeName] = useState(() => {
    const saved = localStorage.getItem('crm-theme');
    return saved || 'terminal';
  });

  const theme = themes[themeName] || themes.terminal;

  useEffect(() => {
    localStorage.setItem('crm-theme', themeName);
    
    // Apply CSS variables
    const root = document.documentElement;
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
  }, [themeName, theme]);

  const setTheme = (name) => {
    if (themes[name]) {
      setThemeName(name);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, themeName, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export default ThemeContext;
