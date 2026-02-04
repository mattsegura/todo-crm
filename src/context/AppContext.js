import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { generateId } from '../utils/helpers';

// Initial state
const initialState = {
  contacts: [],
  tasks: [],
  settings: {
    soundEnabled: false,
    animationsEnabled: true,
    scanlineEffect: true,
    autoSave: true,
    theme: 'terminal',
    fontSize: 'medium',
    confirmDelete: true,
    showCompleted: true,
  },
};

// Action types
const ACTIONS = {
  // Contacts
  ADD_CONTACT: 'ADD_CONTACT',
  UPDATE_CONTACT: 'UPDATE_CONTACT',
  DELETE_CONTACT: 'DELETE_CONTACT',
  SET_CONTACTS: 'SET_CONTACTS',
  // Tasks
  ADD_TASK: 'ADD_TASK',
  UPDATE_TASK: 'UPDATE_TASK',
  DELETE_TASK: 'DELETE_TASK',
  TOGGLE_TASK: 'TOGGLE_TASK',
  SET_TASKS: 'SET_TASKS',
  CLEAR_COMPLETED_TASKS: 'CLEAR_COMPLETED_TASKS',
  // Settings
  UPDATE_SETTINGS: 'UPDATE_SETTINGS',
  // Bulk
  LOAD_DATA: 'LOAD_DATA',
  CLEAR_ALL: 'CLEAR_ALL',
};

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    // Contacts
    case ACTIONS.ADD_CONTACT:
      return {
        ...state,
        contacts: [...state.contacts, { ...action.payload, id: generateId(), createdAt: Date.now() }],
      };
    case ACTIONS.UPDATE_CONTACT:
      return {
        ...state,
        contacts: state.contacts.map((c) =>
          c.id === action.payload.id ? { ...c, ...action.payload, updatedAt: Date.now() } : c
        ),
      };
    case ACTIONS.DELETE_CONTACT:
      return {
        ...state,
        contacts: state.contacts.filter((c) => c.id !== action.payload),
        // Also remove contact reference from tasks
        tasks: state.tasks.map((t) =>
          t.contactId === action.payload ? { ...t, contactId: null } : t
        ),
      };
    case ACTIONS.SET_CONTACTS:
      return { ...state, contacts: action.payload };

    // Tasks
    case ACTIONS.ADD_TASK:
      return {
        ...state,
        tasks: [...state.tasks, { ...action.payload, id: generateId(), createdAt: Date.now(), completed: false }],
      };
    case ACTIONS.UPDATE_TASK:
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload, updatedAt: Date.now() } : t
        ),
      };
    case ACTIONS.DELETE_TASK:
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
      };
    case ACTIONS.TOGGLE_TASK:
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload ? { ...t, completed: !t.completed, updatedAt: Date.now() } : t
        ),
      };
    case ACTIONS.SET_TASKS:
      return { ...state, tasks: action.payload };
    case ACTIONS.CLEAR_COMPLETED_TASKS:
      return {
        ...state,
        tasks: state.tasks.filter((t) => !t.completed),
      };

    // Settings
    case ACTIONS.UPDATE_SETTINGS:
      return {
        ...state,
        settings: { ...state.settings, ...action.payload },
      };

    // Bulk operations
    case ACTIONS.LOAD_DATA:
      return { ...state, ...action.payload };
    case ACTIONS.CLEAR_ALL:
      return { ...initialState, settings: state.settings };

    default:
      return state;
  }
}

// Context
const AppContext = createContext(null);

// Provider
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedContacts = localStorage.getItem('crm-contacts');
    const savedTasks = localStorage.getItem('crm-tasks');
    const savedSettings = localStorage.getItem('crm-settings');
    
    // Also migrate old todo data if exists
    const oldTodos = localStorage.getItem('todos-ascii');

    const loadedData = {};
    
    if (savedContacts) {
      loadedData.contacts = JSON.parse(savedContacts);
    }
    
    if (savedTasks) {
      loadedData.tasks = JSON.parse(savedTasks);
    } else if (oldTodos) {
      // Migrate old todos to new format
      const oldTasks = JSON.parse(oldTodos);
      loadedData.tasks = oldTasks.map((t) => ({
        ...t,
        priority: 'normal',
        contactId: null,
      }));
    }
    
    if (savedSettings) {
      loadedData.settings = { ...initialState.settings, ...JSON.parse(savedSettings) };
    }

    if (Object.keys(loadedData).length > 0) {
      dispatch({ type: ACTIONS.LOAD_DATA, payload: loadedData });
    }
  }, []);

  // Save to localStorage on state changes
  useEffect(() => {
    localStorage.setItem('crm-contacts', JSON.stringify(state.contacts));
  }, [state.contacts]);

  useEffect(() => {
    localStorage.setItem('crm-tasks', JSON.stringify(state.tasks));
  }, [state.tasks]);

  useEffect(() => {
    localStorage.setItem('crm-settings', JSON.stringify(state.settings));
  }, [state.settings]);

  // Action creators
  const actions = {
    // Contacts
    addContact: (contact) => dispatch({ type: ACTIONS.ADD_CONTACT, payload: contact }),
    updateContact: (contact) => dispatch({ type: ACTIONS.UPDATE_CONTACT, payload: contact }),
    deleteContact: (id) => dispatch({ type: ACTIONS.DELETE_CONTACT, payload: id }),
    
    // Tasks
    addTask: (task) => dispatch({ type: ACTIONS.ADD_TASK, payload: task }),
    updateTask: (task) => dispatch({ type: ACTIONS.UPDATE_TASK, payload: task }),
    deleteTask: (id) => dispatch({ type: ACTIONS.DELETE_TASK, payload: id }),
    toggleTask: (id) => dispatch({ type: ACTIONS.TOGGLE_TASK, payload: id }),
    clearCompletedTasks: () => dispatch({ type: ACTIONS.CLEAR_COMPLETED_TASKS }),
    
    // Settings
    updateSettings: (settings) => dispatch({ type: ACTIONS.UPDATE_SETTINGS, payload: settings }),
    
    // Bulk
    clearAll: () => dispatch({ type: ACTIONS.CLEAR_ALL }),
  };

  return (
    <AppContext.Provider value={{ state, ...actions }}>
      {children}
    </AppContext.Provider>
  );
}

// Hook
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

export default AppContext;
