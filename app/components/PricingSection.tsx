'use client';

import { useState, useEffect } from 'react';
import { Loader2, CheckCircle2, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PricingItem {
  id: string;
  service: string;
  price: string;
  category: string;
}

export function PricingSection() {
  const [pricing, setPricing] = useState<PricingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('All');

  useEffect(() => {
    fetch('/api/pricing')
      .then(res => res.json())
      .then(data => {
        setPricing(data);
        setLoading(false);
      })
      .catch(e => {
        console.error(e);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <Loader2 className="w-8 h-8 animate-spin text-yellow-500" />
      </div>
    );
  }

  const categories = ['All', ...Array.from(new Set(pricing.map(item => item.category)))];
  const filteredPricing = filter === 'All' ? pricing : pricing.filter(p => p.category === filter);

  return (
    <section id="pricing" className="max-w-6xl mx-auto px-6 relative z-10 w-full mt-24 pt-24 border-t border-green-800">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-yellow-500 font-display font-bold tracking-widest uppercase text-sm mb-4 block">Investment</span>
        <h2 className="text-4xl md:text-5xl font-display font-semibold text-white mb-6">Our Pricing</h2>
        <p className="text-white/70 max-w-2xl mx-auto">
          Transparent pricing for your most important moments and projects.
        </p>
      </motion.div>

      <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full font-semibold transition-all font-display text-sm ${
              filter === cat
                ? 'bg-yellow-500 text-white shadow-lg shadow-yellow-500/20'
                : 'bg-green-900/10 text-white/70 hover:bg-green-900/30 hover:text-white border border-green-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredPricing.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              transition={{ duration: 0.4 }}
              className="bg-gradient-to-b from-green-900 to-green-950/90 rounded-2xl p-8 border border-green-800/80 hover:border-yellow-500/50 transition-all flex flex-col group relative overflow-hidden shadow-xl"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 rounded-full blur-2xl group-hover:bg-yellow-500/10 transition-colors" />
              <div className="relative z-10 flex-1">
                <span className="text-xs font-mono font-bold text-yellow-500 uppercase tracking-widest mb-2 block">{item.category}</span>
                <h3 className="text-2xl font-display font-semibold text-white mb-2">{item.service}</h3>
                <div className="text-3xl font-mono text-yellow-400 font-bold mb-6 mt-4">
                  {item.price}
                </div>
                <div className="h-px w-full bg-green-800/60 mb-6" />
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3 text-white/80 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-yellow-500 shrink-0" />
                    High-quality delivery
                  </li>
                  <li className="flex items-center gap-3 text-white/80 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-yellow-500 shrink-0" />
                    Professional editing
                  </li>
                </ul>
              </div>
              <a 
                href={`https://wa.me/265993555131?text=${encodeURIComponent(`Hi Rock Visuals, I would like to book the ${item.service} package for ${item.price}!`)}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="relative z-10 w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-green-950/80 hover:bg-yellow-500 hover:text-white text-white font-display font-bold transition-all border border-green-800 group-hover:border-transparent"
              >
                <MessageCircle className="w-5 h-5" /> Book on WhatsApp
              </a>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredPricing.length === 0 && (
          <div className="col-span-full py-12 text-center text-white/50">
            No pricing plans available in this category.
          </div>
        )}
      </div>
    </section>
  );
}
