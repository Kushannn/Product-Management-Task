import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './AddProductModal.css';

const AddProductModal = ({ isOpen, onClose, onProductAdded }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState(0);
  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [error, setError] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/categories')
      .then(res => setCategories(res.data))
      .catch(console.error);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!isOpen) return null;

  const handleCategoryToggle = (catName) => {
    if (selectedCategories.includes(catName)) {
      setSelectedCategories(selectedCategories.filter(c => c !== catName));
    } else {
      setSelectedCategories([...selectedCategories, catName]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await axios.post('http://localhost:5000/api/products', {
        name,
        description,
        quantity: Number(quantity),
        categories: selectedCategories
      });
      setName('');
      setDescription('');
      setQuantity(0);
      setSelectedCategories([]);
      onProductAdded();
      onClose();
    } catch (err) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Failed to add product. Please try again.');
      }
    }
  };

  return (
    <div className='add-product-main-container'>
      <div className='add-product-low-container'>
        <h2>Add Product</h2>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleSubmit} className='add-product-form'>
          <div className="input-row">
            <input 
              placeholder="Name" 
              value={name} 
              onChange={e => setName(e.target.value)} 
              required 
            />
            <input 
              placeholder="Description" 
              value={description} 
              onChange={e => setDescription(e.target.value)} 
              required 
            />
          </div>

          <div className="input-row">
            <input 
              type="number" 
              placeholder="Quantity" 
              value={quantity} 
              onChange={e => setQuantity(e.target.value)} 
              required 
            />

            <div className="category-dropdown" ref={dropdownRef}>
              <button 
                type="button" 
                className="dropdown-toggle" 
                onClick={() => setDropdownOpen(prev => !prev)}
              >
                {selectedCategories.length > 0 
                  ? selectedCategories.join(', ') 
                  : 'Select Categories'}
              </button>
              {dropdownOpen && (
                <div className="dropdown-menu">
                  {categories.map(cat => (
                    <label key={cat._id} className="dropdown-item">
                      <input
                        style={{flex:'none'}}
                        type="checkbox" 
                        checked={selectedCategories.includes(cat.name)}
                        onChange={() => handleCategoryToggle(cat.name)}
                      />
                      {cat.name}
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="form-buttons">
            <button type="submit">Add</button>
            <button type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProductModal;
