import { X, ShoppingCart, Minus, Plus, Trash2 } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, cart, updateQuantity, removeFromCart }) {
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl flex flex-col">
        <div className="p-6 border-b flex items-center justify-between bg-slate-50">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ShoppingCart size={24} /> Your Cart ({cart.length})
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 rounded-full transition">
            <X size={24} />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <ShoppingCart size={64} className="text-slate-200 mb-4" />
              <p className="text-slate-500 font-medium">Your cart is empty.</p>
              <button onClick={onClose} className="mt-4 text-blue-600 font-bold hover:underline">Start Shopping</button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4">
                <img src={item.image} className="w-20 h-20 rounded-lg object-cover bg-slate-100" />
                <div className="flex-grow">
                  <h3 className="font-bold text-slate-900 leading-tight">{item.name}</h3>
                  <p className="text-sm text-slate-500 mb-2">${item.price.toFixed(2)}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border rounded-lg p-1 bg-slate-50">
                      <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-white rounded transition"><Minus size={14} /></button>
                      <span className="w-8 text-center font-bold text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-white rounded transition"><Plus size={14} /></button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-700 p-2"><Trash2 size={18} /></button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 bg-slate-50 border-t">
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-500 font-medium">Subtotal</span>
              <span className="text-2xl font-black text-slate-900">${total.toFixed(2)}</span>
            </div>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-black text-lg transition-all shadow-xl shadow-blue-900/10">
              Proceed to Checkout
            </button>
            <p className="text-center text-xs text-slate-400 mt-4 italic">Secure checkout powered by SupaDuka Payments</p>
          </div>
        )}
      </div>
    </div>
  );
}
