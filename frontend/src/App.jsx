import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import './App.css';
import Navbar from './components/Navbar';

function App() {
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <Router>
      <Navbar openModal={() => setIsModalOpen(true)} />
      <Routes>
        <Route path="/" element={<Home isModalOpen={isModalOpen} closeModal={() => setIsModalOpen(false)} />} />
        {/* <Route path="/add" element={<AddProductPage />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
