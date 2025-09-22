import React, { useMemo, useState } from 'react';
import { useProducts } from '../context/ProductsContext';

const Admin = () => {
  const baseProducts = useProducts();
  const [products, setProducts] = useState(baseProducts);
  const [form, setForm] = useState({ name: '', price: '', category: 'Electronics', description: '', image: '' });

  const categories = useMemo(() => ['Electronics', 'Fashion', 'Home & Living'], []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const nextId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const newProduct = {
      id: nextId,
      name: form.name || 'Untitled',
      price: Number(form.price) || 0,
      category: form.category,
      description: form.description || 'No description',
      image: form.image || 'https://via.placeholder.com/300x300'
    };
    setProducts((prev) => [newProduct, ...prev]);
    setForm({ name: '', price: '', category: 'Electronics', description: '', image: '' });
  };

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter(p => p.id !== id));
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <h1 className="section-title">Admin Dashboard</h1>

      <form onSubmit={handleAdd} style={{ background: '#fff', padding: '1rem', borderRadius: 8, boxShadow: 'var(--box-shadow)', marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem' }}>Add Product</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required style={{ padding: '0.6rem', border: '1px solid #ddd', borderRadius: 6 }} />
          <input name="price" placeholder="Price" type="number" step="0.01" value={form.price} onChange={handleChange} required style={{ padding: '0.6rem', border: '1px solid #ddd', borderRadius: 6 }} />
          <select name="category" value={form.category} onChange={handleChange} style={{ padding: '0.6rem', border: '1px solid #ddd', borderRadius: 6 }}>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} style={{ padding: '0.6rem', border: '1px solid #ddd', borderRadius: 6 }} />
        </div>
        <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} rows={3} style={{ width: '100%', marginTop: 12, padding: '0.6rem', border: '1px solid #ddd', borderRadius: 6 }} />
        <div style={{ marginTop: 12 }}>
          <button className="btn btn-primary" type="submit">Add Product</button>
        </div>
      </form>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
        {products.map((p) => (
          <div key={p.id} style={{ background: '#fff', borderRadius: 8, boxShadow: 'var(--box-shadow)', overflow: 'hidden' }}>
            <img src={p.image} alt={p.name} style={{ width: '100%', height: 160, objectFit: 'contain', background: '#f7f7f7' }} />
            <div style={{ padding: 12 }}>
              <h4 style={{ margin: '0 0 6px' }}>{p.name}</h4>
              <div style={{ color: 'var(--medium-gray)', fontSize: 14 }}>{p.category}</div>
              <div style={{ fontWeight: 700, color: 'var(--accent-color)', margin: '6px 0' }}>${p.price.toFixed(2)}</div>
              <p style={{ fontSize: 14, color: 'var(--dark-gray)' }}>{p.description}</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <button className="btn btn-outline" onClick={() => alert('Edit stub - implement as needed')}>Edit</button>
                <button className="btn btn-primary" onClick={() => handleDelete(p.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;
