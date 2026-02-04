import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/Forms';
import { formatDate, getInitials, statusColors } from '../../utils/helpers';

function DetailRow({ label, value, isLink = false }) {
  return (
    <div className="flex items-start py-3 border-b border-gray-800 last:border-0">
      <span className="w-32 font-mono text-xs text-gray-600 uppercase tracking-wider">
        {label}:
      </span>
      <span className={`flex-1 font-mono text-sm ${value ? 'text-white' : 'text-gray-600'}`}>
        {isLink && value ? (
          <a href={`mailto:${value}`} className="text-cyan-500 hover:text-cyan-400 transition-colors">
            {value}
          </a>
        ) : (
          value || '---'
        )}
      </span>
    </div>
  );
}

export function ContactDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, deleteContact } = useApp();

  const contact = state.contacts.find((c) => c.id === id);

  // Related tasks
  const relatedTasks = state.tasks.filter((t) => t.contactId === id);

  const handleDelete = () => {
    if (window.confirm(`> DELETE "${contact.name}"? This cannot be undone. [Y/N]`)) {
      deleteContact(id);
      navigate('/contacts');
    }
  };

  if (!contact) {
    return (
      <div className="text-center py-16 font-mono">
        <pre className="text-red-700 text-xs mb-4">
{`
    ┌─────────────────────────┐
    │   ERROR: NOT FOUND      │
    └─────────────────────────┘
`}
        </pre>
        <p className="text-gray-600 text-sm mb-4">> Contact ID "{id}" not found_</p>
        <Button onClick={() => navigate('/contacts')} variant="secondary">
          [BACK_TO_CONTACTS]
        </Button>
      </div>
    );
  }

  const statusColor = statusColors[contact.status] || statusColors.lead;

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/contacts')}
        className="font-mono text-sm text-gray-500 hover:text-white transition-colors"
      >
        {'<'} [BACK_TO_CONTACTS]
      </button>

      {/* Header */}
      <div className="border border-gray-800 p-6">
        <div className="flex items-start gap-6">
          {/* Avatar */}
          <div className="w-16 h-16 border-2 border-gray-700 flex items-center justify-center 
                          font-mono text-xl text-gray-500">
            {getInitials(contact.name)}
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-2">
              <h1 className="font-mono text-2xl text-white">{contact.name}</h1>
              <span className={`font-mono text-xs px-2 py-1 border uppercase tracking-wider ${statusColor}`}>
                {contact.status || 'LEAD'}
              </span>
            </div>
            {contact.company && (
              <p className="font-mono text-sm text-gray-500">{contact.company}</p>
            )}
            <p className="font-mono text-xs text-gray-600 mt-2">
              Created: {formatDate(contact.createdAt)}
              {contact.updatedAt && ` │ Updated: ${formatDate(contact.updatedAt)}`}
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Link to={`/contacts/${id}/edit`}>
              <Button variant="secondary" size="sm">[EDIT]</Button>
            </Link>
            <Button variant="danger" size="sm" onClick={handleDelete}>
              [DELETE]
            </Button>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Contact Info */}
        <div className="border border-gray-800">
          <div className="px-4 py-3 border-b border-gray-800 bg-gray-900/30">
            <span className="font-mono text-sm text-white tracking-wider">[CONTACT_INFO]</span>
          </div>
          <div className="p-4">
            <DetailRow label="Email" value={contact.email} isLink />
            <DetailRow label="Phone" value={contact.phone} />
            <DetailRow label="Company" value={contact.company} />
            <DetailRow label="Status" value={contact.status?.toUpperCase()} />
          </div>
        </div>

        {/* Tags & Notes */}
        <div className="border border-gray-800">
          <div className="px-4 py-3 border-b border-gray-800 bg-gray-900/30">
            <span className="font-mono text-sm text-white tracking-wider">[ADDITIONAL_INFO]</span>
          </div>
          <div className="p-4">
            <div className="mb-4">
              <span className="font-mono text-xs text-gray-600 uppercase tracking-wider block mb-2">
                Tags:
              </span>
              <div className="flex flex-wrap gap-2">
                {contact.tags && contact.tags.length > 0 ? (
                  contact.tags.map((tag, i) => (
                    <span 
                      key={i}
                      className="font-mono text-xs px-2 py-1 border border-gray-700 text-gray-400"
                    >
                      #{tag}
                    </span>
                  ))
                ) : (
                  <span className="font-mono text-xs text-gray-600">No tags</span>
                )}
              </div>
            </div>
            <div>
              <span className="font-mono text-xs text-gray-600 uppercase tracking-wider block mb-2">
                Notes:
              </span>
              <p className="font-mono text-sm text-gray-400 whitespace-pre-wrap">
                {contact.notes || 'No notes'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Tasks */}
      <div className="border border-gray-800">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800 bg-gray-900/30">
          <span className="font-mono text-sm text-white tracking-wider">[RELATED_TASKS]</span>
          <span className="font-mono text-xs text-gray-600">{relatedTasks.length} tasks</span>
        </div>
        <div className="p-4">
          {relatedTasks.length === 0 ? (
            <p className="font-mono text-sm text-gray-600 text-center py-4">
              > No tasks linked to this contact_
            </p>
          ) : (
            <div className="space-y-2">
              {relatedTasks.map((task) => (
                <div 
                  key={task.id}
                  className={`flex items-center gap-3 py-2 px-3 border border-gray-800
                              ${task.completed ? 'opacity-50' : ''}`}
                >
                  <span className={`w-4 h-4 border flex items-center justify-center text-xs
                                    ${task.completed ? 'border-green-700 text-green-500' : 'border-gray-700'}`}>
                    {task.completed ? '×' : ''}
                  </span>
                  <span className={`font-mono text-sm ${task.completed ? 'line-through text-gray-600' : 'text-white'}`}>
                    {task.text}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ContactDetail;
