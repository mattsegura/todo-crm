// Generate unique ID
export const generateId = () => Math.random().toString(36).substr(2, 9);

// Format date for display
export const formatDate = (date) => {
  if (!date) return '---';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
};

// Format time
export const formatTime = (date) => {
  return new Date(date).toLocaleTimeString('en-US', { hour12: false });
};

// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(amount);
};

// Truncate text
export const truncate = (str, length = 30) => {
  if (!str) return '';
  return str.length > length ? str.substring(0, length) + '...' : str;
};

// Get initials from name
export const getInitials = (name) => {
  if (!name) return '??';
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

// Status colors for terminal theme
export const statusColors = {
  active: 'text-green-500 border-green-800',
  inactive: 'text-gray-500 border-gray-700',
  lead: 'text-yellow-500 border-yellow-800',
  customer: 'text-cyan-500 border-cyan-800',
  prospect: 'text-purple-500 border-purple-800',
};

// Contact statuses
export const CONTACT_STATUSES = [
  { value: 'lead', label: 'LEAD' },
  { value: 'prospect', label: 'PROSPECT' },
  { value: 'customer', label: 'CUSTOMER' },
  { value: 'inactive', label: 'INACTIVE' },
];

// Task priorities
export const TASK_PRIORITIES = [
  { value: 'critical', label: 'CRITICAL', color: 'text-red-500' },
  { value: 'high', label: 'HIGH', color: 'text-orange-500' },
  { value: 'normal', label: 'NORMAL', color: 'text-yellow-500' },
  { value: 'low', label: 'LOW', color: 'text-gray-500' },
];
