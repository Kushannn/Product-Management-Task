import './ProductCard.css';

const categoryColors = {
  books: '#f97316',       
  electronics: '#3b82f6', 
  clothing: '#ec4899',    
  furniture: '#facc15',   
  kitchen: '#10b981'      
};

const ProductCard = ({ product, onDelete }) => {
  return (
    <div className="product-card">
      <h3>{product.name}</h3>

      <div className='container-1'>
        <p>Qty: {product.quantity}</p>
        <div className="tags">
          {product.categories.map((cat, idx) => (
            <span 
              key={idx} 
              className="tag" 
              style={{ backgroundColor: categoryColors[cat.toLowerCase()] || '#9b5de5' }}
            >
              {cat}
            </span>
          ))}
        </div>
      </div>

      <div className='container-2'>
        <p>Added on: {new Date(product.createdAt).toLocaleDateString()}</p>
        <button onClick={() => onDelete(product._id)}>Delete</button>
      </div>
    </div>
  );
};

export default ProductCard;
