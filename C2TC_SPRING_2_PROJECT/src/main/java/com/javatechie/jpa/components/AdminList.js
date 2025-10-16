import React, { useState, useEffect } from 'react';
import './AdminForm.css';

const AdminForm = ({ fetchAdmins, editingAdmin, setEditingAdmin }) => {
  const [id, setId] = useState('');
  const [username, setUsername] = useState('');
  const [pass, setPass] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('USER');
  const [address, setAddress] = useState('');

  useEffect(() => {
    if (editingAdmin) {
      setId(editingAdmin.id);
      setUsername(editingAdmin.username);
      setPass(editingAdmin.pass);
      setEmail(editingAdmin.email);
      setRole(editingAdmin.role);
      setAddress(editingAdmin.address);
    } else {
      setId('');
      setUsername('');
      setPass('');
      setEmail('');
      setRole('USER');
      setAddress('');
    }
  }, [editingAdmin]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const admin = { id, username, pass, email, role, address };

    try {
      if (editingAdmin) {
        await fetch(`http://localhost:8080/adminservice/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(admin),
        });
      } else {
        await fetch('http://localhost:8080/adminservice', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(admin),
        });
      }

      fetchAdmins();
      setEditingAdmin(null);
      setId('');
      setUsername('');
      setPass('');
      setEmail('');
      setRole('USER');
      setAddress('');
    } catch (error) {
      console.error('Error saving admin:', error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingAdmin ? 'Edit Admin' : 'Add Admin'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="Admin ID"
          required
          disabled={!!editingAdmin}
        />
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          required
        />
        <input
          type="password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          placeholder="Password"
          required
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
          <option value="SUPERADMIN">SUPERADMIN</option>
        </select>
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Address"
          required
        />
        <button type="submit">
          {editingAdmin ? 'Update Admin' : 'Add Admin'}
        </button>
      </form>
    </div>
  );
};

export default AdminForm;