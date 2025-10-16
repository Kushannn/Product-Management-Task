import ProductCard from '../components/ProductCard';
import AddProductModal from '../components/AddProductModal';
import { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import './Home.css';

const Home = ({ isModalOpen, closeModal }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({ search: '', selectedCategories: [] });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/categories')
      .then(res => setCategories(res.data))
      .catch(console.error);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const fetchProducts = () => {
    axios.get('http://localhost:5000/api/products', {
      params: { 
        page,
        search: filters.search, 
        categories: filters.selectedCategories.join(',')
      }
    }).then(res => {
      setProducts(res.data.products);
      setTotalPages(res.data.totalPages);
    }).catch(console.error);
  };

  useEffect(fetchProducts, [filters, page]);

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/products/${id}`);
    fetchProducts();
  };

  return (
    <div className="container">
      <div className="filters">
        <input 
          type="text" 
          placeholder="Search by name" 
          value={filters.search} 
          onChange={e => setFilters({ ...filters, search: e.target.value })} 
        />

        <div className="category-dropdown" ref={dropdownRef}>
          <button 
            className="dropdown-toggle"
            onClick={() => setShowDropdown(prev => !prev)}
          >
            {filters.selectedCategories.length > 0 
              ? `Selected: ${filters.selectedCategories.map(id => {
                  const cat = categories.find(c => c._id === id);
                  return cat ? cat.name : '';
                }).join(', ')}`
              : 'Filter by Categories'}
          </button>
          {showDropdown && (
            <div className="dropdown-menu">
              {categories.map(cat => (
                <label key={cat._id} className="dropdown-item">
                  <input 
                    type="checkbox" 
                    value={cat._id} 
                    checked={filters.selectedCategories.includes(cat._id)}
                    onChange={e => {
                      const selected = [...filters.selectedCategories];
                      if (e.target.checked) {
                        selected.push(cat._id);
                      } else {
                        const index = selected.indexOf(cat._id);
                        if (index > -1) selected.splice(index, 1);
                      }
                      setFilters({ ...filters, selectedCategories: selected });
                    }}
                  />
                  {cat.name}
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="product-list">
        {products.length === 0 ? (
          <p style={{ color: '#fff', fontSize: '16px' }}>No products available.</p>
        ) : (
          products.map(p => (
            <ProductCard key={p._id} product={p} onDelete={handleDelete} />
          ))
        )}
      </div>

      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button 
            key={i} 
            className={page === i + 1 ? 'active' : ''} 
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <AddProductModal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        onProductAdded={fetchProducts} 
      />
    </div>
  );
};

export default Home;
