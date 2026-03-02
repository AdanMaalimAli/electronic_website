import { Link } from 'react-router-dom';
import { Cpu, Menu, Phone } from 'lucide-react';

export default function Navbar({ onCartClick }) {
  return (
    <nav className="bg-slate-900 text-white shadow-xl sticky top-0 z-50 py-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-blue-600 p-2.5 rounded-xl group-hover:scale-110 transition-transform shadow-lg shadow-blue-900/40">
              <Cpu className="text-white h-6 w-6" />
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="font-extrabold text-2xl tracking-tight text-white">SupaDuka</span>
              <span className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em]">Hardware</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            <Link to="/" className="text-slate-400 hover:text-white font-bold text-sm uppercase tracking-[0.15em] transition-colors">
              Home
            </Link>
            <Link to="/shop" className="text-slate-400 hover:text-white font-bold text-sm uppercase tracking-[0.15em] transition-colors">
              Products
            </Link>
          </div>

          {/* Action Button */}
          <div className="flex items-center gap-4">
            <button 
              onClick={onCartClick}
              className="hidden sm:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-black text-sm uppercase tracking-widest transition-all active:scale-95 shadow-xl shadow-blue-900/20"
            >
              <Phone size={18} />
              <span>Contact Sales</span>
            </button>
            <button className="md:hidden p-2 text-slate-400 hover:text-white transition-colors">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
