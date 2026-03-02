import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ContactModal from './components/ContactModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalMode, setModalMode] = useState('order'); // 'order' or 'contact'

  const handleAddToCart = (product) => {
    setSelectedProduct(product);
    setModalMode('order');
    setIsModalOpen(true);
  };

  const handleContactSales = () => {
    setSelectedProduct(null);
    setModalMode('contact');
    setIsModalOpen(true);
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen font-inter bg-slate-50">
        <Navbar onCartClick={handleContactSales} />
        
        <ContactModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          product={selectedProduct}
          mode={modalMode}
        />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home onAddToCart={handleAddToCart} />} />
            <Route path="/shop" element={<Shop onAddToCart={handleAddToCart} />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;
