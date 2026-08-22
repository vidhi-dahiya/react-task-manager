import React, { useState } from 'react';
import axios from 'axios';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const { name, email, password } = formData;

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', { name, email, password });
      localStorage.setItem('token', res.data.token); // Saves your security token in the browser!
      alert('Account created successfully! Token saved.');
    } catch (err) {
      alert(err.response?.data?.msg || 'Registration failed');
    }
  };

  return (
    <div style={{ maxWidth: '300px', margin: '20px 0', padding: '15px', border: '1px solid #ccc', borderRadius: '5px' }}>
      <h3>User Registration</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input type="text" placeholder="Full Name" name="name" value={name} onChange={handleChange} required style={{ padding: '8px' }} />
        <input type="email" placeholder="Email Address" name="email" value={email} onChange={handleChange} required style={{ padding: '8px' }} />
        <input type="password" placeholder="Password" name="password" value={password} onChange={handleChange} required style={{ padding: '8px' }} />
        <button type="submit" style={{ padding: '8px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Sign Up</button>
      </form>
    </div>
  );
};

export default Register;
