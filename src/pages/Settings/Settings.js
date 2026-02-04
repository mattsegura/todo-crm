import React, { useState, useEffect } from 'react';

// ASCII Art Header for Settings
const SettingsHeader = () => (
  <pre className="text-center text-xs sm:text-sm font-mono select-none animate-flicker leading-tight">
{`
 ███████╗███████╗████████╗████████╗██╗███╗   ██╗ ██████╗ ███████╗
 ██╔════╝██╔════╝╚══██╔══╝╚══██╔══╝██║████╗  ██║██╔════╝ ██╔════╝
 ███████╗█████╗     ██║      ██║   ██║██╔██╗ ██║██║  ███╗███████╗
 ╚════██║██╔══╝     ██║      ██║   ██║██║╚██╗██║██║   ██║╚════██║
 ███████║███████╗   ██║      ██║   ██║██║ ╚████║╚██████╔╝███████║
 ╚══════╝╚══════╝   ╚═╝      ╚═╝   ╚═╝╚═╝  ╚═══╝ ╚═════╝ ╚══════╝
`}
  </pre>
);

// Toggle Switch Component
function ToggleSwitch({ enabled, onToggle, label, description }) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-800 group hover:bg-gray-900/30 px-4 -mx-4 transition-all duration-300">
      <div className="flex-1">
        <span className="text-white font-mono tracking-wide">{label}</span>
        {description && (
          <p className="text-gray-600 text-xs mt-1 font-mono">{description}</p>
        )}
      </div>
      <button
        onClick={onToggle}
        className={`relative w-16 h-8 border-2 transition-all duration-300 font-mono text-xs
                    ${enabled 
                      ? 'border-green-500 bg-green-900/30' 
                      : 'border-gray-700 bg-gray-900/30'}`}
      >
        <span className={`absolute inset-0 flex items-center justify-center transition-all duration-300
                          ${enabled ? 'text-green-500' : 'text-gray-600'}`}>
          {enabled ? '[ON]' : '[OFF]'}
        </span>
      </button>
    </div>
  );
}

// Select Option Component
function SelectOption({ value, onChange, label, description, options }) {
  return (
    <div className="py-4 border-b border-gray-800 group hover:bg-gray-900/30 px-4 -mx-4 transition-all duration-300">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <span className="text-white font-mono tracking-wide">{label}</span>
          {description && (
            <p className="text-gray-600 text-xs mt-1 font-mono">{description}</p>
          )}
        </div>
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="bg-black border-2 border-gray-700 text-white font-mono px-3 py-2 
                     focus:border-white focus:outline-none transition-all duration-300
                     hover:border-gray-500 cursor-pointer"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

// Action Button Component
function ActionButton({ onClick, label, description, variant = 'default' }) {
  const variants = {
    default: 'border-gray-700 text-gray-400 hover:border-white hover:text-white hover:bg-white/5',
    danger: 'border-red-900 text-red-500 hover:border-red-500 hover:bg-red-900/20',
    success: 'border-green-900 text-green-500 hover:border-green-500 hover:bg-green-900/20',
  };

  return (
    <div className="py-4 border-b border-gray-800 group hover:bg-gray-900/30 px-4 -mx-4 transition-all duration-300">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <span className="text-white font-mono tracking-wide">{label}</span>
          {description && (
            <p className="text-gray-600 text-xs mt-1 font-mono">{description}</p>
          )}
        </div>
        <button
          onClick={onClick}
          className={`px-4 py-2 border-2 font-mono text-sm transition-all duration-300 
                      active:scale-95 ${variants[variant]}`}
        >
          [EXECUTE]
        </button>
      </div>
    </div>
  );
}

// Section Header Component
function SectionHeader({ title, icon }) {
  return (
    <div className="flex items-center gap-3 mb-4 mt-8 first:mt-0">
      <span className="text-gray-600 font-mono">{icon}</span>
      <h2 className="text-white font-mono text-lg tracking-widest uppercase">{title}</h2>
      <div className="flex-1 border-t border-gray-800" />
    </div>
  );
}

// Main Settings Component
function Settings({ onBack }) {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('todo-settings');
    return saved ? JSON.parse(saved) : {
      soundEnabled: false,
      animationsEnabled: true,
      scanlineEffect: true,
      autoSave: true,
      theme: 'terminal',
      fontSize: 'medium',
      confirmDelete: true,
      showCompleted: true,
    };
  });

  const [time, setTime] = useState(new Date());
  const [saved, setSaved] = useState(false);

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Save settings to localStorage
  useEffect(() => {
    localStorage.setItem('todo-settings', JSON.stringify(settings));
  }, [settings]);

  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem('todo-settings', JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    const defaultSettings = {
      soundEnabled: false,
      animationsEnabled: true,
      scanlineEffect: true,
      autoSave: true,
      theme: 'terminal',
      fontSize: 'medium',
      confirmDelete: true,
      showCompleted: true,
    };
    setSettings(defaultSettings);
    localStorage.setItem('todo-settings', JSON.stringify(defaultSettings));
  };

  const handleClearData = () => {
    if (window.confirm('> WARNING: This will delete all tasks. Continue? [Y/N]')) {
      localStorage.removeItem('todos-ascii');
      window.location.reload();
    }
  };

  const handleExportData = () => {
    const data = {
      tasks: JSON.parse(localStorage.getItem('todos-ascii') || '[]'),
      settings: settings,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `todo-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { hour12: false });
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Scanline Effect */}
      {settings.scanlineEffect && (
        <div className="fixed inset-0 pointer-events-none z-50 scanlines" />
      )}
      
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
          <span className="animate-pulse">● SETTINGS MODULE</span>
          <span>{formatTime(time)}</span>
          <span>v1.0.0</span>
        </div>

        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-6 px-4 py-2 border border-gray-700 font-mono text-sm text-gray-400 
                     hover:text-white hover:border-white hover:bg-white/5
                     transition-all duration-300 active:scale-95"
        >
          {'<'} [BACK_TO_TASKS]
        </button>

        {/* ASCII Header */}
        <div className="mb-8">
          <SettingsHeader />
          <p className="text-center font-mono text-gray-600 text-sm tracking-widest mt-2">
            ─── SYSTEM CONFIGURATION ───
          </p>
        </div>

        {/* Settings Sections */}
        <div className="space-y-2">
          {/* Display Settings */}
          <SectionHeader title="Display" icon="[01]" />
          
          <ToggleSwitch
            enabled={settings.animationsEnabled}
            onToggle={() => updateSetting('animationsEnabled', !settings.animationsEnabled)}
            label="ANIMATIONS"
            description="Enable UI animations and transitions"
          />
          
          <ToggleSwitch
            enabled={settings.scanlineEffect}
            onToggle={() => updateSetting('scanlineEffect', !settings.scanlineEffect)}
            label="SCANLINE_EFFECT"
            description="CRT monitor scanline overlay"
          />

          <SelectOption
            value={settings.theme}
            onChange={(value) => updateSetting('theme', value)}
            label="THEME"
            description="Visual color scheme"
            options={[
              { value: 'terminal', label: '> TERMINAL' },
              { value: 'matrix', label: '> MATRIX' },
              { value: 'amber', label: '> AMBER' },
              { value: 'blue', label: '> BLUE_SCREEN' },
            ]}
          />

          <SelectOption
            value={settings.fontSize}
            onChange={(value) => updateSetting('fontSize', value)}
            label="FONT_SIZE"
            description="Text display size"
            options={[
              { value: 'small', label: '> SMALL' },
              { value: 'medium', label: '> MEDIUM' },
              { value: 'large', label: '> LARGE' },
            ]}
          />

          {/* Behavior Settings */}
          <SectionHeader title="Behavior" icon="[02]" />
          
          <ToggleSwitch
            enabled={settings.soundEnabled}
            onToggle={() => updateSetting('soundEnabled', !settings.soundEnabled)}
            label="SOUND_FX"
            description="Enable keyboard and action sounds"
          />

          <ToggleSwitch
            enabled={settings.autoSave}
            onToggle={() => updateSetting('autoSave', !settings.autoSave)}
            label="AUTO_SAVE"
            description="Automatically save changes"
          />

          <ToggleSwitch
            enabled={settings.confirmDelete}
            onToggle={() => updateSetting('confirmDelete', !settings.confirmDelete)}
            label="CONFIRM_DELETE"
            description="Ask before deleting tasks"
          />

          <ToggleSwitch
            enabled={settings.showCompleted}
            onToggle={() => updateSetting('showCompleted', !settings.showCompleted)}
            label="SHOW_COMPLETED"
            description="Display completed tasks in list"
          />

          {/* Data Management */}
          <SectionHeader title="Data" icon="[03]" />

          <ActionButton
            onClick={handleExportData}
            label="EXPORT_DATA"
            description="Download tasks and settings as JSON"
            variant="success"
          />

          <ActionButton
            onClick={handleReset}
            label="RESET_SETTINGS"
            description="Restore default configuration"
            variant="default"
          />

          <ActionButton
            onClick={handleClearData}
            label="CLEAR_ALL_DATA"
            description="Delete all tasks permanently"
            variant="danger"
          />
        </div>

        {/* Save Button */}
        <div className="mt-8 flex justify-center">
          <button
            onClick={handleSave}
            className={`px-8 py-3 border-2 font-mono text-lg tracking-widest
                        transition-all duration-300 active:scale-95
                        ${saved 
                          ? 'border-green-500 text-green-500 bg-green-900/20' 
                          : 'border-white text-white hover:bg-white hover:text-black'}`}
          >
            {saved ? '[ SAVED ✓ ]' : '[ SAVE_CONFIG ]'}
          </button>
        </div>

        {/* System Info */}
        <div className="mt-12 p-4 border border-gray-800 font-mono text-xs text-gray-600">
          <div className="flex justify-between mb-2">
            <span>SYSTEM_INFO</span>
            <span className="text-gray-700">────────────────</span>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between">
              <span>Storage Used:</span>
              <span className="text-white">{(JSON.stringify(localStorage).length / 1024).toFixed(2)} KB</span>
            </div>
            <div className="flex justify-between">
              <span>Tasks Count:</span>
              <span className="text-white">{JSON.parse(localStorage.getItem('todos-ascii') || '[]').length}</span>
            </div>
            <div className="flex justify-between">
              <span>Version:</span>
              <span className="text-white">1.0.0</span>
            </div>
          </div>
        </div>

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

export default Settings;
