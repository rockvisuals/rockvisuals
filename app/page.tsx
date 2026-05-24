'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Video, PenTool, Printer, MapPin, Phone, Mail, Menu, X, Instagram, Facebook, MonitorPlay, CheckCircle2, ChevronRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Graduation', href: '#graduation' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export default function RockVisuals() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans selection:bg-amber-500 selection:text-white overflow-x-hidden">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-emerald-950/95 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#home" className="text-2xl font-serif font-bold text-white tracking-widest flex items-center gap-2 group">
            <Camera className="w-8 h-8 text-amber-500 group-hover:rotate-12 transition-transform" />
            ROCK VISUALS
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white/80 hover:text-amber-500 text-sm tracking-wide uppercase transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-amber-500 hover:bg-amber-400 text-emerald-950 px-6 py-2 rounded-full font-semibold transition-all hover:scale-105"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-emerald-950 flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-serif text-white hover:text-amber-500 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://picsum.photos/seed/rockhero/1920/1080"
            alt="Rock Visuals Hero Photography"
            fill
            className="object-cover brightness-[0.4]"
            referrerPolicy="no-referrer"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/60 to-emerald-950/10 mix-blend-multiply" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-amber-500 font-semibold tracking-[0.2em] uppercase text-sm mb-6 block"
          >
            Mulanje, Malawi
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white mb-8 leading-tight"
          >
            We Capture Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">Best Moments</span>
          </motion.h1>
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.4 }}
             className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="#portfolio" className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-emerald-950 transition-all w-full sm:w-auto">
              View Our Work
            </a>
            <a href="#contact" className="bg-amber-500 text-emerald-950 px-8 py-4 rounded-full font-semibold hover:bg-amber-400 transition-all w-full sm:w-auto flex items-center justify-center gap-2 shadow-lg shadow-amber-500/30">
              <Phone className="w-5 h-5" /> Let&apos;s Talk
            </a>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center py-2">
            <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce" />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             className="relative aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden group shadow-2xl"
          >
            <Image
              src="https://picsum.photos/seed/kalipinde/800/1000"
              alt="Peter Kalipinde at work"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-emerald-950/20 group-hover:bg-transparent transition-colors duration-500" />
            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur pb-6 pt-6 px-6 rounded-xl shadow-xl border-l-4 border-amber-500 translate-y-2 opacity-90 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <h3 className="text-xl font-serif font-bold text-emerald-950">Peter Kalipinde</h3>
              <p className="text-sm text-neutral-600 font-medium">Lead Visual Artist & Founder</p>
            </div>
          </motion.div>
          
          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true, margin: "-100px" }}
          >
            <span className="text-amber-500 font-semibold tracking-wider uppercase text-sm mb-4 block">About Rock Visuals</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-950 mb-8 leading-tight">
              Crafting visual legacies in the heart of Mulanje.
            </h2>
            <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
              Based in Chinakanaka Trading Centre along the scenic M2 Road in Mulanje, Malawi, Rock Visuals is a premier creative studio dedicated to telling your unique story through the lens.
            </p>
            <p className="text-lg text-neutral-600 mb-8 leading-relaxed">
              Founded by Peter Kalipinde, our passion lies in freezing moments that matter. Whether it&apos;s the proud smile of a graduation, a cinematic brand video, or bespoke graphic design work, we bring a golden touch to every project.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
               <div className="flex items-center gap-3">
                 <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center">
                   <MapPin className="text-emerald-600 w-6 h-6" />
                 </div>
                 <div>
                   <p className="text-sm text-neutral-500 uppercase tracking-wide">Location</p>
                   <p className="font-semibold text-emerald-950">Chinakanaka, Mulanje</p>
                 </div>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center">
                   <Phone className="text-emerald-600 w-6 h-6" />
                 </div>
                 <div>
                   <p className="text-sm text-neutral-500 uppercase tracking-wide">Direct Line</p>
                   <p className="font-semibold text-emerald-950">0993 555 131</p>
                 </div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-neutral-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-900/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-amber-500 font-semibold tracking-wider uppercase text-sm mb-4 block">Our Expertise</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-950 mb-6">Services We Offer</h2>
            <p className="text-neutral-600 text-lg">Comprehensive creative solutions tailored to elevate your personal brand or business identity.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Camera className="w-8 h-8" />,
                title: "Photography",
                desc: "Events, portraits, graduations, and commercial shoots with professional lighting and editing.",
                img: "https://picsum.photos/seed/photo1/600/400"
              },
              {
                icon: <Video className="w-8 h-8" />,
                title: "Videography",
                desc: "Cinematic recording for weddings, music videos, documentaries, and corporate coverage.",
                img: "https://picsum.photos/seed/photo2/600/400"
              },
              {
                icon: <PenTool className="w-8 h-8" />,
                title: "Graphic Design",
                desc: "Logos, flyers, branding, and digital assets crafted to communicate your message effectively.",
                img: "https://picsum.photos/seed/photo3/600/400"
              },
              {
                icon: <Printer className="w-8 h-8" />,
                title: "Printing Services",
                desc: "High-quality bulk printing, banners, t-shirts, and photo framing right in our Mulanje studio.",
                img: "https://picsum.photos/seed/photo4/600/400"
              }
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="h-48 relative overflow-hidden">
                  <Image src={s.img} alt={s.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-emerald-950/40 group-hover:bg-emerald-950/20 transition-colors duration-300" />
                  <div className="absolute top-4 right-4 w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-emerald-950 shadow-lg transform group-hover:rotate-12 transition-transform">
                    {s.icon}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold font-serif text-emerald-950 mb-3">{s.title}</h3>
                  <p className="text-neutral-600 leading-relaxed text-sm">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Graduation Portfolio */}
      <GraduationSection onImageClick={setSelectedImage} />

      {/* General Work Showcase */}
      <GeneralPortfolioSection onImageClick={setSelectedImage} />

      {/* CTA / Contact Section */}
      <section id="contact" className="relative py-24 bg-emerald-950 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/texture_dark/1920/1080')] opacity-5 mix-blend-overlay" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-8 text-white">
              <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
                Ready to create <br/><span className="text-amber-500">something beautiful?</span>
              </h2>
              <p className="text-emerald-100/70 text-lg max-w-md">
                Whether you&rsquo;re planning a wedding, a graduation, or need professional branding materials, we are here to help. Reach out to Peter and the team today.
              </p>
              
              <div className="space-y-6 pt-6">
                <a href="tel:0993555131" className="flex items-center gap-4 group">
                  <div className="w-14 h-14 rounded-full bg-white/10 group-hover:bg-amber-500 flex items-center justify-center transition-all duration-300">
                    <Phone className="text-amber-500 group-hover:text-emerald-950 w-6 h-6 transition-colors" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold tracking-widest text-emerald-400 uppercase">Call or WhatsApp</p>
                    <p className="text-2xl font-serif font-bold tracking-wider">0993 555 131</p>
                  </div>
                </a>
                
                <div className="flex items-center gap-4 group">
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center">
                    <MapPin className="text-amber-500 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold tracking-widest text-emerald-400 uppercase">Our Studio</p>
                    <p className="text-xl font-serif text-white">Chinakanaka Trading Centre,<br/>M2 Road, Mulanje.</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center">
                    <Mail className="text-amber-500 w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold tracking-widest text-emerald-400 uppercase">Email</p>
                    <p className="text-xl font-serif text-white">rockvisualsstudio@gmail.com</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <a href="#" className="w-12 h-12 rounded-full border border-white/20 hover:border-amber-500 hover:bg-amber-500 hover:text-emerald-950 flex items-center justify-center transition-all">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-12 h-12 rounded-full border border-white/20 hover:border-amber-500 hover:bg-amber-500 hover:text-emerald-950 flex items-center justify-center transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl">
              <h3 className="text-2xl font-serif font-bold text-emerald-950 mb-6">Send us a message</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-emerald-950">Full Name</label>
                  <input type="text" className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all" placeholder="John Doe" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-emerald-950">Phone</label>
                    <input type="tel" className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all" placeholder="099X XXX XXX" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-emerald-950">Subject</label>
                    <select className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all text-neutral-600">
                      <option>Photography</option>
                      <option>Graduation Shoot</option>
                      <option>Videography</option>
                      <option>Graphic Design & Print</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-emerald-950">Message</label>
                  <textarea rows={4} className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all" placeholder="Tell us about your project..."></textarea>
                </div>
                <button type="submit" className="w-full bg-amber-500 text-emerald-950 font-bold text-lg rounded-xl py-4 hover:bg-amber-400 focus:ring-4 focus:ring-amber-500/30 transition-all shadow-lg shadow-amber-500/20">
                  Send Request
                </button>
              </form>
            </div>
            
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-emerald-950 border-t border-white/10 py-12 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <a href="#home" className="text-2xl font-serif font-bold text-white tracking-widest inline-flex items-center gap-2 mb-6">
            <Camera className="w-6 h-6 text-amber-500" />
            ROCK VISUALS
          </a>
          <p className="text-emerald-100/60 max-w-md mx-auto mb-8">
            Professional photography, video, design, and printing services in Mulanje, Malawi. Capturing the moments that define you.
          </p>
          <div className="flex justify-center gap-8 text-sm text-emerald-100/40 mb-8">
            <a href="#about" className="hover:text-amber-500 transition-colors">About Us</a>
            <a href="#services" className="hover:text-amber-500 transition-colors">Services</a>
            <a href="#portfolio" className="hover:text-amber-500 transition-colors">Portfolio</a>
          </div>
          <p className="text-white/30 text-sm">
            &copy; {new Date().getFullYear()} Rock Visuals. By Peter Kalipinde. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12 cursor-pointer backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors">
              <X className="w-10 h-10" />
            </button>
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-5xl aspect-auto max-h-full rounded-lg overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={selectedImage} alt="Expanded portfolio" className="w-full h-full object-contain max-h-[85vh] rounded-lg" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Sub-component for Graduation Section to manage its own state cleanly
function GraduationSection({ onImageClick }: { onImageClick: (url: string) => void }) {
  const [filter, setFilter] = useState('All');
  const [portfolio, setPortfolio] = useState<{id: string, category: string, img: string}[]>([]);
  
  const filters = ['All', 'Individual Portraits', 'Cap & Gown', 'Group Photos', 'Class of 2026'];
  
  useEffect(() => {
    fetch('/api/cloudinary/images?folder=rock_visuals/graduation')
      .then(res => res.json())
      .then(data => {
        if (data.resources && data.resources.length > 0) {
          setPortfolio(data.resources.map((r: any) => ({
            id: r.public_id,
            category: r.tags.find((t: string) => t !== 'graduation') || 'Other',
            img: r.secure_url
          })));
        } else {
          setPortfolio([
            { id: '1', category: 'Individual Portraits', img: 'https://picsum.photos/seed/grad1/600/800' },
            { id: '2', category: 'Cap & Gown', img: 'https://picsum.photos/seed/grad2/800/600' },
            { id: '3', category: 'Group Photos', img: 'https://picsum.photos/seed/grad3/600/900' },
            { id: '4', category: 'Class of 2026', img: 'https://picsum.photos/seed/grad4/800/800' },
            { id: '5', category: 'Individual Portraits', img: 'https://picsum.photos/seed/grad5/600/700' },
            { id: '6', category: 'Cap & Gown', img: 'https://picsum.photos/seed/grad6/1000/700' },
            { id: '7', category: 'Group Photos', img: 'https://picsum.photos/seed/grad7/600/600' },
            { id: '8', category: 'Class of 2026', img: 'https://picsum.photos/seed/grad8/800/1000' },
          ]);
        }
      })
      .catch(e => console.error(e));
  }, []);

  const filtered = filter === 'All' ? portfolio : portfolio.filter(p => p.category === filter);

  return (
    <section id="graduation" className="py-24 bg-emerald-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 text-amber-400 font-semibold text-sm mb-6 border border-amber-500/20">
            <CheckCircle2 className="w-4 h-4" /> Most Requested Service
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Graduation Portfolio</h2>
          <p className="text-emerald-100/70 text-lg">
            Celebrate your academic achievements with our premium graduation packages. We craft memorable portraits that honor your hard work.
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                filter === f 
                  ? 'bg-amber-500 text-emerald-950 shadow-lg shadow-amber-500/20' 
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-4 gap-4 space-y-4">
          <AnimatePresence>
            {filtered.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="relative rounded-xl overflow-hidden group cursor-pointer mb-4 break-inside-avoid shadow-lg shadow-black/20"
                onClick={() => onImageClick(item.img)}
              >
                <div className="relative w-full h-full">
                  {/* Using regular img for masonry due to next/image fill constraints with break-inside */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.img} alt={item.category} loading="lazy" className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700 block" />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <p className="text-amber-500 font-bold text-xs uppercase tracking-wider mb-1">{item.category}</p>
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mt-2">
                       <Camera className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}

function GeneralPortfolioSection({ onImageClick }: { onImageClick: (url: string) => void }) {
  const [portfolio, setPortfolio] = useState<{id: string, category: string, img: string}[]>([]);
  
  useEffect(() => {
    fetch('/api/cloudinary/images?folder=rock_visuals/portfolio')
      .then(res => res.json())
      .then(data => {
        if (data.resources && data.resources.length > 0) {
          setPortfolio(data.resources.map((r: any) => ({
            id: r.public_id,
            category: r.tags.find((t: string) => t !== 'portfolio') || 'Photography',
            img: r.secure_url
          })));
        } else {
          setPortfolio([
            { id: 'p1', category: 'Videography', img: 'https://picsum.photos/seed/cinematic1/1200/800' },
            { id: 'p2', category: 'Photography', img: 'https://picsum.photos/seed/port2/800/800' },
            { id: 'p3', category: 'Photography', img: 'https://picsum.photos/seed/port3/800/800' },
            { id: 'p4', category: 'Portrait', img: 'https://picsum.photos/seed/port4/800/1000' },
            { id: 'p5', category: 'Photography', img: 'https://picsum.photos/seed/port5/800/1000' },
            { id: 'p6', category: 'Photography', img: 'https://picsum.photos/seed/port6/800/1000' },
          ]);
        }
      })
      .catch(e => console.error(e));
  }, []);

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <span className="text-amber-500 font-semibold tracking-wider uppercase text-sm mb-4 block">Visual Tales</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-950">Recent Experiences</h2>
          </div>
          <a href="#contact" className="inline-flex items-center gap-2 text-emerald-700 font-semibold hover:text-amber-500 transition-colors group">
            Start a project <span className="w-8 h-8 rounded-full bg-emerald-50 group-hover:bg-amber-100 flex items-center justify-center transition-colors"><ChevronRight className="w-4 h-4" /></span>
          </a>
        </div>

        <motion.div layout className="columns-1 sm:columns-2 gap-6 space-y-6">
          <AnimatePresence>
            {portfolio.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="relative rounded-2xl overflow-hidden group cursor-pointer break-inside-avoid shadow-sm hover:shadow-2xl transition-shadow"
                onClick={() => onImageClick(item.img)}
              >
                <div className="relative w-full h-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.img} alt={item.category} loading="lazy" className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700 block" />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                    <span className="bg-amber-500 text-emerald-950 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-3 inline-block self-start">
                      {item.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
