import React, { useState, useEffect } from 'react';
import './AdminForm.css';

const AdminForm = ({ fetchAdmins, editingAdmin, setEditingAdmin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [shopName, setShopName] = useState('');

  useEffect(() => {
    if (editingAdmin) {
      setName(editingAdmin.name);
      setEmail(editingAdmin.email);
      setPhone(editingAdmin.phone);
      setShopName(editingAdmin.shopName);
    } else {
      setName('');
      setEmail('');
      setPhone('');
      setShopName('');
    }
  }, [editingAdmin]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const admin = { name, email, phone, shopName };

    try {
      if (editingAdmin) {
        await fetch(http://localhost:8080/shopowners/${editingAdmin.id}, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(admin),
        });
      } else {
        await fetch('http://localhost:8080/shopowners', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(admin),
        });
      }

      fetchAdmins();
      setEditingAdmin(null);
      setName('');
      setEmail('');
      setPhone('');
      setShopName('');
    } catch (error) {
      console.error('Error saving admin:', error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingAdmin ? 'Edit Admin' : 'Add Admin'}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Admin Name"
          required
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Admin Email"
          required
        />
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Admin Phone"
          required
        />
        <input
          type="text"
          value={shopName}
          onChange={(e) => setShopName(e.target.value)}
          placeholder="Shop Name"
          required
        />
        <button type="submit">{editingAdmin ? 'Update Admin' : 'Add Admin'}</button>
      </form>
    </div>
  );
};

export default AdminForm;