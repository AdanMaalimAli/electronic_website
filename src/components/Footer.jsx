export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white text-lg font-bold mb-4">SupaDuka</h3>
          <p className="text-sm leading-relaxed text-slate-400">
            Professional electronics and high-performance hardware for engineers, makers, and tradespeople.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-blue-400">Home</a></li>
            <li><a href="#" className="hover:text-blue-400">Shop All</a></li>
            <li><a href="#" className="hover:text-blue-400">Bulk Orders</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-blue-400">Shipping Info</a></li>
            <li><a href="#" className="hover:text-blue-400">Returns & Warranty</a></li>
            <li><a href="#" className="hover:text-blue-400">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Newsletter</h4>
          <p className="text-sm text-slate-400 mb-4">Get updates on new inventory and tech specs.</p>
          <div className="flex gap-2">
            <input type="email" placeholder="Email address" className="bg-slate-800 border-none rounded px-3 py-2 w-full text-sm focus:ring-2 focus:ring-blue-500" />
            <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-bold hover:bg-blue-700 transition">Join</button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
        © 2026 SupaDuka Hardware Inc. All rights reserved.
      </div>
    </footer>
  );
}
