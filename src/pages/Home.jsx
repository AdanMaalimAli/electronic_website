import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { ChevronRight, ShieldCheck, Truck, Headphones, Zap, Star, Settings, CheckCircle2, Factory, Cpu } from 'lucide-react';

export default function Home({ onAddToCart }) {
  const featured = products.slice(0, 3);
  const stats = [
    { label: "In-Stock SKU's", value: "1,200+" },
    { label: "Technical Support", value: "24/7" },
    { label: "Daily Shipments", value: "150+" }
  ];

  const valueProps = [
    "Industrial Grade Components",
    "Certified Laboratory Tools",
    "OEM Hardware Supplies",
    "Rapid Prototyping Gear"
  ];

  return (
    <div className="bg-white">
      {/* High-Content Hero Section */}
      <header className="relative bg-slate-900 pt-20 pb-40 overflow-hidden">
        {/* Animated Background Grids */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "linear-gradient(#3b82f6 1px, transparent 1px), linear-gradient(90deg, #3b82f6 1px, transparent 1px)", backgroundSize: "60px 60px" }}></div>
        <div className="absolute -top-24 -right-24 w-full h-full bg-blue-600/5 rounded-full blur-[150px] z-0"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Content (7 Columns) */}
            <div className="lg:col-span-7 text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-500/20 border border-blue-500/30 text-blue-400 text-xs font-black uppercase tracking-[0.25em] mb-8">
                <Factory size={14} /> 
                <span>Adan's Engineering Hub • Bulla Madina</span>
              </div>
              
              <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[0.95] tracking-tight">
                Precision <span className="text-blue-500">Hardware</span> & Logic.
              </h1>
              
              <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl font-medium">
                We bridge the gap between concept and creation. Supplying high-performance microcontrollers, 
                heavy-duty industrial tools, and lab-grade measurement equipment to East Africa's top engineers.
              </p>

              {/* Value Proposition List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                {valueProps.map((prop, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-400 font-bold text-sm uppercase tracking-wider">
                    <CheckCircle2 size={18} className="text-blue-500 shrink-0" />
                    <span>{prop}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-5">
                <Link to="/shop" className="group bg-blue-600 hover:bg-blue-700 text-white px-12 py-6 rounded-2xl font-black text-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3 shadow-2xl shadow-blue-900/60">
                  Browse Catalog
                  <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="bg-white/5 hover:bg-white/10 text-white backdrop-blur-md border border-white/10 px-12 py-6 rounded-2xl font-black text-xl transition-all">
                  Request Quote
                </button>
              </div>
            </div>

            {/* Right Interactive Card (5 Columns) */}
            <div className="lg:col-span-5 relative mt-12 lg:mt-0">
              <div className="bg-slate-800/50 backdrop-blur-2xl border border-slate-700 p-8 rounded-[2.5rem] shadow-3xl">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <span className="text-xs font-black text-slate-500 uppercase tracking-widest">System Status: Active</span>
                </div>

                <div className="space-y-6">
                  {stats.map((stat, i) => (
                    <div key={i} className="flex items-center justify-between p-6 bg-slate-900/50 rounded-2xl border border-slate-700/50 group hover:border-blue-500/50 transition-all cursor-default">
                      <div className="text-slate-400 font-bold uppercase tracking-widest text-xs">{stat.label}</div>
                      <div className="text-3xl font-black text-white group-hover:text-blue-400 transition-colors">{stat.value}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-blue-600 rounded-2xl">
                  <div className="flex items-center gap-4 text-white">
                    <Cpu size={32} className="shrink-0" />
                    <div>
                      <div className="font-black text-lg">Next-Gen Inventory</div>
                      <div className="text-xs text-blue-100 font-bold opacity-80 uppercase tracking-wider">Updated 14 mins ago</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Background Glow */}
              <div className="absolute -z-10 -bottom-10 -left-10 w-40 h-40 bg-blue-500 rounded-full blur-[80px] opacity-20"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Trust Features Strip */}
      <section className="relative z-20 -mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-900/10 border border-slate-100 p-10 md:p-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {[
              { icon: <Zap className="text-blue-600" />, title: "Rapid Delivery", desc: "Same-day courier services across Garissa & Bulla Madina." },
              { icon: <ShieldCheck className="text-blue-600" />, title: "Authenticity", desc: "All electronic components sourced directly from verified manufacturers." },
              { icon: <Headphones className="text-blue-600" />, title: "Tech Consult", desc: "Speak with Adan directly for technical advice on your hardware builds." },
              { icon: <Truck className="text-blue-600" />, title: "Bulk Supply", desc: "Optimized pricing for manufacturing and repair shop bulk orders." },
            ].map((feature, i) => (
              <div key={i} className="flex flex-col items-start text-left group">
                <div className="mb-6 p-4 bg-blue-50 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-black text-slate-900 mb-3 text-sm uppercase tracking-widest">{feature.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <div className="text-blue-600 font-black uppercase tracking-[0.3em] text-[10px] mb-3">Professional Selection</div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">Industrial Grade Inventory</h2>
            </div>
            <Link to="/shop" className="mt-8 md:mt-0 group bg-white border border-slate-200 px-8 py-4 rounded-2xl font-bold text-slate-900 hover:bg-slate-900 hover:text-white transition-all flex items-center gap-3">
              Explore Full Catalog <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto bg-slate-900 rounded-[3rem] overflow-hidden relative shadow-2xl">
          <div className="py-24 px-8 md:px-20 text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">Need a Custom <br/> Hardware Solution?</h2>
            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">Don't see what you're looking for? Adan's workshop specializes in sourcing rare components and providing custom engineering services.</p>
            <Link to="/shop" className="inline-block bg-white text-slate-900 px-12 py-6 rounded-2xl font-black text-xl hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1 shadow-xl">
              Get Started Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
