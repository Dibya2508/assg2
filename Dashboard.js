import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ContactModal from './ContactModal';

const Dashboard = ({ user, onLogout }) => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('/api/contacts', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setContacts(response.data);
      } catch (error) {
        setError('Failed to fetch contacts');
        if (error.response?.status === 401) {
          onLogout();
        }
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAddContact = () => {
    setSelectedContact(null);
    setShowModal(true);
  };

  const handleEditContact = (contact) => {
    setSelectedContact(contact);
    setShowModal(true);
  };

  const handleDeleteContact = async (contactId) => {
    if (!window.confirm('Are you sure you want to delete this contact?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`/api/contacts/${contactId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setContacts(contacts.filter(contact => contact.id !== contactId));
      setSuccessMessage('Contact deleted successfully');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      setError('Failed to delete contact');
    }
  };

  const handleSaveContact = (savedContact) => {
    if (selectedContact) {
      // Update existing contact
      setContacts(contacts.map(contact => 
        contact.id === savedContact.id ? savedContact : contact
      ));
      setSuccessMessage('Contact updated successfully');
    } else {
      // Add new contact
      setContacts([...contacts, savedContact]);
      setSuccessMessage('Contact added successfully');
    }
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    onLogout();
  };

  if (loading) {
    return (
      <div className="container">
        <div style={{ textAlign: 'center', padding: '50px' }}>
          Loading contacts...
        </div>
      </div>
    );
  }

  return (
    <div>
      <header className="header">
        <div className="header-content">
          <div className="logo">Contacts Manager</div>
          <div className="user-info">
            <span>Welcome, {user.name}</span>
            <button className="btn btn-secondary" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="container">
        <div className="contacts-section">
          <div className="section-header">
            <h2>My Contacts ({contacts.length})</h2>
            <button className="btn btn-primary" onClick={handleAddContact}>
              Add New Contact
            </button>
          </div>

          {error && <div className="error">{error}</div>}
          {successMessage && <div className="success">{successMessage}</div>}

          {contacts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '50px', color: '#666' }}>
              <h3>No contacts found</h3>
              <p>Start by adding your first contact!</p>
              <button className="btn btn-primary" onClick={handleAddContact}>
                Add Contact
              </button>
            </div>
          ) : (
            <div className="contacts-grid">
              {contacts.map(contact => (
                <div key={contact.id} className="contact-card">
                  <div className="contact-name">{contact.name}</div>
                  <div className="contact-email">{contact.email}</div>
                  {contact.phone && (
                    <div className="contact-phone">{contact.phone}</div>
                  )}
                  <div className="contact-actions">
                    <button 
                      className="btn btn-primary"
                      onClick={() => handleEditContact(contact)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleDeleteContact(contact.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <ContactModal
          contact={selectedContact}
          onSave={handleSaveContact}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
