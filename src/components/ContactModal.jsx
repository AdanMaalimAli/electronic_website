import { X, Phone, MessageSquare, Mail, MapPin, ExternalLink, User, ShoppingBag } from 'lucide-react';

export default function ContactModal({ isOpen, onClose, product, mode }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden transform transition-all animate-in zoom-in duration-300">
        <button 
          onClick={onClose} 
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-all"
        >
          <X size={24} />
        </button>

        <div className="p-8 md:p-12">
          {/* Header Section based on Mode */}
          <div className="flex flex-col items-center text-center mb-10">
            <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-4 shadow-inner ${mode === 'contact' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'}`}>
              {mode === 'contact' ? <User size={40} /> : <ShoppingBag size={40} />}
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              {mode === 'contact' ? 'Contact Sales' : 'Order Now'}
            </h2>
            
            {mode === 'contact' ? (
              /* Personal Introduction for Contact Sales mode */
              <div className="mt-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-slate-700 leading-relaxed font-medium">
                  "Hello! My name is <span className="text-blue-600 font-bold">Adan Maalim</span>, I am the owner of this workshop. 
                  Please reach out to me directly to confirm availability or place an order."
                </p>
              </div>
            ) : (
              /* Simple Message for Order Now mode */
              <p className="text-slate-500 mt-2 font-medium">To purchase this item, please contact our sales team directly.</p>
            )}
          </div>

          {/* Contact Methods Grid */}
          <div className="grid grid-cols-1 gap-4 mb-8">
            <a 
              href={`https://wa.me/254757711206?text=${product ? `Hi Adan, is ${product.name} available?` : 'Hi Adan, I have an inquiry.'}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-4 w-full bg-green-600 hover:bg-green-700 text-white p-4 rounded-2xl font-bold transition-all shadow-lg shadow-green-200"
            >
              <div className="bg-white/20 p-2 rounded-lg"><MessageSquare size={20} /></div>
              <div className="flex flex-col items-start">
                <span className="text-xs opacity-80 uppercase tracking-widest">WhatsApp Me</span>
                <span>+254 757 711 206</span>
              </div>
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a 
                href="mailto:adanmaalim2025@gmail.com" 
                className="flex items-center gap-3 bg-slate-100 hover:bg-slate-200 text-slate-700 p-4 rounded-2xl font-bold transition-all"
              >
                <Mail size={20} className="text-blue-600" />
                <span className="text-sm truncate">adanmaalim2025@gmail.com</span>
              </a>
              <div className="flex items-center gap-3 bg-slate-100 p-4 rounded-2xl font-bold text-slate-700">
                <MapPin size={20} className="text-red-500" />
                <span className="text-sm">Bulla Madina</span>
              </div>
            </div>
          </div>

          {/* Product Info (Only if ordering a product) */}
          {product && (
            <div className="border-t border-slate-100 pt-6 mt-6">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-3 text-center">Inquiring about</span>
              <div className="bg-slate-50 p-3 rounded-xl flex items-center gap-4">
                <img src={product.image} className="w-12 h-12 rounded-lg object-cover" alt="" />
                <div className="flex-grow">
                  <h4 className="font-bold text-slate-900 text-sm leading-tight">{product.name}</h4>
                  <span className="text-blue-600 font-bold text-sm">${product.price.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}

          <p className="text-center text-[10px] text-slate-400 mt-8 uppercase tracking-[0.2em] font-bold">
            SupaDuka Hardware & Workshop
          </p>
        </div>
      </div>
    </div>
  );
}
