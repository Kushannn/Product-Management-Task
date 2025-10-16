import { Link } from 'react-router-dom';
import "./navbar.css";

const Navbar = ({ openModal }) => {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-title">
        <h2>Product Inventory</h2>
      </Link>
      <div>
        <Link to="/">Home</Link>
        <button onClick={openModal}>Add Product</button>
      </div>
    </nav>
  );
}

export default Navbar;
