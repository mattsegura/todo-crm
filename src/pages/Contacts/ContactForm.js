import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { AsciiHeader } from '../../components/Terminal';
import { Input, Select, TextArea, Button } from '../../components/Forms';
import { CONTACT_STATUSES } from '../../utils/helpers';

export function ContactForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state, addContact, updateContact } = useApp();
  
  const isEditing = Boolean(id);
  const existingContact = isEditing 
    ? state.contacts.find((c) => c.id === id) 
    : null;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    status: 'lead',
    notes: '',
    tags: '',
  });

  const [errors, setErrors] = useState({});

  // Load existing contact data
  useEffect(() => {
    if (existingContact) {
      setFormData({
        name: existingContact.name || '',
        email: existingContact.email || '',
        phone: existingContact.phone || '',
        company: existingContact.company || '',
        status: existingContact.status || 'lead',
        notes: existingContact.notes || '',
        tags: existingContact.tags?.join(', ') || '',
      });
    }
  }, [existingContact]);

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when field is updated
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validate()) return;

    const contactData = {
      ...formData,
      tags: formData.tags 
        ? formData.tags.split(',').map((t) => t.trim()).filter(Boolean)
        : [],
    };

    if (isEditing) {
      updateContact({ ...contactData, id });
    } else {
      addContact(contactData);
    }

    navigate('/contacts');
  };

  const handleCancel = () => {
    navigate(isEditing ? `/contacts/${id}` : '/contacts');
  };

  // If editing but contact not found
  if (isEditing && !existingContact) {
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

  return (
    <div className="space-y-6">
      <AsciiHeader 
        type="contacts" 
        subtitle={isEditing ? 'EDIT CONTACT' : 'NEW CONTACT'} 
      />

      {/* Back Button */}
      <button
        onClick={handleCancel}
        className="font-mono text-sm text-gray-500 hover:text-white transition-colors"
      >
        {'<'} [BACK]
      </button>

      {/* Form */}
      <form onSubmit={handleSubmit} className="max-w-2xl">
        <div className="border border-gray-800 p-6 space-y-4">
          {/* Section: Basic Info */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-gray-600 font-mono">[01]</span>
            <h2 className="text-white font-mono tracking-widest">BASIC_INFO</h2>
            <div className="flex-1 border-t border-gray-800" />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <Input
              label="NAME"
              value={formData.name}
              onChange={(v) => updateField('name', v)}
              placeholder="John Doe"
              required
              error={errors.name}
            />
            <Input
              label="EMAIL"
              type="email"
              value={formData.email}
              onChange={(v) => updateField('email', v)}
              placeholder="john@example.com"
              error={errors.email}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <Input
              label="PHONE"
              value={formData.phone}
              onChange={(v) => updateField('phone', v)}
              placeholder="+1 (555) 123-4567"
            />
            <Input
              label="COMPANY"
              value={formData.company}
              onChange={(v) => updateField('company', v)}
              placeholder="Acme Corp"
            />
          </div>

          {/* Section: Status */}
          <div className="flex items-center gap-3 mb-6 mt-8">
            <span className="text-gray-600 font-mono">[02]</span>
            <h2 className="text-white font-mono tracking-widest">STATUS</h2>
            <div className="flex-1 border-t border-gray-800" />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <Select
              label="STATUS"
              value={formData.status}
              onChange={(v) => updateField('status', v)}
              options={CONTACT_STATUSES}
            />
            <Input
              label="TAGS"
              value={formData.tags}
              onChange={(v) => updateField('tags', v)}
              placeholder="vip, priority, tech (comma separated)"
            />
          </div>

          {/* Section: Notes */}
          <div className="flex items-center gap-3 mb-6 mt-8">
            <span className="text-gray-600 font-mono">[03]</span>
            <h2 className="text-white font-mono tracking-widest">NOTES</h2>
            <div className="flex-1 border-t border-gray-800" />
          </div>

          <TextArea
            label="NOTES"
            value={formData.notes}
            onChange={(v) => updateField('notes', v)}
            placeholder="Additional notes about this contact..."
            rows={4}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between mt-6">
          <Button type="button" variant="secondary" onClick={handleCancel}>
            [CANCEL]
          </Button>
          <Button type="submit" variant="primary">
            {isEditing ? '[SAVE_CHANGES]' : '[CREATE_CONTACT]'}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default ContactForm;
