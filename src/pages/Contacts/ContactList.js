import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { AsciiHeader } from '../../components/Terminal';
import { Button } from '../../components/Forms';
import { getInitials, statusColors, CONTACT_STATUSES } from '../../utils/helpers';

function ContactRow({ contact, onDelete }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (window.confirm(`> DELETE "${contact.name}"? [Y/N]`)) {
      setIsDeleting(true);
      setTimeout(() => onDelete(contact.id), 300);
    }
  };

  const statusColor = statusColors[contact.status] || statusColors.lead;

  return (
    <Link
      to={`/contacts/${contact.id}`}
      className={`grid grid-cols-12 gap-4 px-4 py-3 border-b border-gray-800 
                  hover:bg-gray-900/50 transition-all duration-300 group items-center
                  ${isDeleting ? 'animate-glitchOut' : ''}`}
    >
      {/* Avatar */}
      <div className="col-span-1">
        <div className="w-8 h-8 border border-gray-700 flex items-center justify-center 
                        font-mono text-xs text-gray-500 group-hover:border-white group-hover:text-white
                        transition-all duration-300">
          {getInitials(contact.name)}
        </div>
      </div>

      {/* Name */}
      <div className="col-span-3 font-mono text-sm text-white truncate">
        {contact.name}
      </div>

      {/* Email */}
      <div className="col-span-3 font-mono text-xs text-gray-500 truncate">
        {contact.email || '---'}
      </div>

      {/* Company */}
      <div className="col-span-2 font-mono text-xs text-gray-600 truncate">
        {contact.company || '---'}
      </div>

      {/* Status */}
      <div className="col-span-2">
        <span className={`font-mono text-xs px-2 py-1 border uppercase tracking-wider ${statusColor}`}>
          {contact.status || 'LEAD'}
        </span>
      </div>

      {/* Actions */}
      <div className="col-span-1 flex justify-end">
        <button
          onClick={handleDelete}
          className="opacity-0 group-hover:opacity-100 px-2 py-1 text-gray-600 
                     hover:text-red-500 border border-transparent hover:border-red-800
                     transition-all duration-300 font-mono text-xs"
        >
          [DEL]
        </button>
      </div>
    </Link>
  );
}

export function ContactList() {
  const { state, deleteContact } = useApp();
  const { contacts } = state;

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Filter contacts
  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      const matchesSearch = 
        contact.name?.toLowerCase().includes(search.toLowerCase()) ||
        contact.email?.toLowerCase().includes(search.toLowerCase()) ||
        contact.company?.toLowerCase().includes(search.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || contact.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [contacts, search, statusFilter]);

  // Sort by most recent
  const sortedContacts = useMemo(() => {
    return [...filteredContacts].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  }, [filteredContacts]);

  return (
    <div className="space-y-6">
      <AsciiHeader type="contacts" subtitle="CONTACT DATABASE" />

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Search */}
        <div className="flex-1 max-w-md">
          <div className="relative border border-gray-700 hover:border-gray-600 transition-colors">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600 font-mono text-sm">
              {'>'}
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="SEARCH_CONTACTS..."
              className="w-full pl-8 pr-4 py-2 bg-transparent font-mono text-sm text-white 
                         placeholder:text-gray-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-black border border-gray-700 text-white font-mono text-xs px-3 py-2
                       focus:border-white focus:outline-none cursor-pointer"
          >
            <option value="all">[ALL_STATUS]</option>
            {CONTACT_STATUSES.map((s) => (
              <option key={s.value} value={s.value}>[{s.label}]</option>
            ))}
          </select>

          <Link to="/contacts/new">
            <Button variant="primary" size="sm">
              [+ NEW]
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="font-mono text-xs text-gray-600 flex gap-4">
        <span>SHOWING: <span className="text-white">{sortedContacts.length}</span></span>
        <span>│</span>
        <span>TOTAL: <span className="text-cyan-500">{contacts.length}</span></span>
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-12 gap-4 px-4 py-2 border-b border-gray-700 font-mono text-xs text-gray-600 uppercase tracking-wider">
        <div className="col-span-1"></div>
        <div className="col-span-3">NAME</div>
        <div className="col-span-3">EMAIL</div>
        <div className="col-span-2">COMPANY</div>
        <div className="col-span-2">STATUS</div>
        <div className="col-span-1"></div>
      </div>

      {/* Contact List */}
      <div className="border border-gray-800">
        {sortedContacts.length === 0 ? (
          <div className="p-12 text-center font-mono">
            <pre className="text-gray-700 text-xs mb-4">
{`
    ┌─────────────────────────┐
    │                         │
    │   NO CONTACTS FOUND     │
    │                         │
    └─────────────────────────┘
`}
            </pre>
            <p className="text-gray-600 text-sm mb-4">
              {search || statusFilter !== 'all' 
                ? '> No matches for current filters_' 
                : '> Add your first contact to begin_'}
            </p>
            {!search && statusFilter === 'all' && (
              <Link to="/contacts/new">
                <Button variant="primary">[+ ADD_CONTACT]</Button>
              </Link>
            )}
          </div>
        ) : (
          sortedContacts.map((contact) => (
            <ContactRow 
              key={contact.id} 
              contact={contact} 
              onDelete={deleteContact}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default ContactList;
