import { Phone, Star, ShieldCheck } from 'lucide-react';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 group relative">
      {/* Product Image */}
      <div className="h-64 overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black text-slate-900 uppercase tracking-widest shadow-sm">
            {product.category}
          </span>
        </div>
        {product.price > 300 && (
          <div className="absolute top-4 right-4 animate-pulse">
            <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
              Premium
            </span>
          </div>
        )}
      </div>
      
      <div className="p-6">
        {/* Rating and Reviews */}
        <div className="flex items-center gap-1 mb-2">
           {[...Array(5)].map((_, i) => <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />)}
           <span className="text-[10px] font-bold text-slate-400 ml-1">(4.9/5)</span>
        </div>

        {/* Product Title */}
        <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>

        {/* Product Description */}
        <p className="text-slate-500 text-sm mb-6 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        
        {/* Pricing and CTA */}
        <div className="flex items-center justify-between border-t border-slate-50 pt-5">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Price</span>
            <span className="text-2xl font-black text-slate-900 tracking-tight">
              ${product.price.toFixed(2)}
            </span>
          </div>
          <button 
            onClick={() => onAddToCart(product)}
            className="bg-slate-900 hover:bg-blue-600 text-white px-6 py-4 rounded-2xl transition-all active:scale-95 shadow-xl shadow-slate-900/10 flex items-center gap-2 group-hover:shadow-blue-200"
          >
            <Phone size={18} className="text-blue-400 group-hover:text-white" />
            <span className="font-bold text-sm uppercase tracking-widest">Order Now</span>
          </button>
        </div>
        
        {/* Trust Indicator */}
        <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
           <ShieldCheck size={14} className="text-green-500" />
           <span>Genuine Guaranteed</span>
        </div>
      </div>
    </div>
  );
}
