'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Video, PenTool, Printer, MapPin, Phone, Mail, Menu, X, Instagram, Facebook, MonitorPlay, CheckCircle2, ChevronRight } from 'lucide-react';
import { WhatsAppIcon, FacebookIcon, InstagramIcon, YouTubeIcon, GoogleMapsIcon, GmailIcon } from './components/ColoredIcons';
import { PricingSection } from './components/PricingSection';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Graduation', href: '#graduation' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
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
    <div className="min-h-screen bg-green-950 text-white font-sans selection:bg-yellow-500 selection:text-white overflow-x-hidden">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-green-950/95 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#home" className="text-2xl font-serif font-bold text-white tracking-widest flex items-center gap-3 group">
            <Image 
              src="https://i.ibb.co/S7N3ybCh/rockvisuals.jpg" 
              alt="Rock Visuals Logo" 
              width={64} 
              height={64} 
              className="rounded-full object-cover shadow-sm group-hover:scale-105 transition-transform"
              referrerPolicy="no-referrer"
            />
            <span className="hidden sm:inline-block">ROCK VISUALS</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-white/80 hover:text-yellow-500 text-sm tracking-wide uppercase transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-yellow-500 hover:bg-yellow-400 text-white px-6 py-2 rounded-full font-semibold transition-all hover:scale-105"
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
            className="fixed inset-0 z-40 bg-green-950 flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-serif text-white hover:text-yellow-500 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-green-950 via-green-900 to-green-950">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.06)_0%,transparent_70%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-green-950/45 via-transparent to-green-950" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-20">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-yellow-550 font-display font-semibold tracking-[0.25em] uppercase text-sm mb-6 block"
          >
            Mulanje, Malawi
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-8 leading-tight tracking-tight"
          >
            We Capture Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 font-serif italic font-medium">Best Moments</span>
          </motion.h1>
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.6, delay: 0.4 }}
             className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a href="#portfolio" className="border-2 border-white/80 text-white px-8 py-4 rounded-full font-display font-semibold hover:bg-yellow-500 hover:border-transparent hover:text-white transition-all w-full sm:w-auto">
              View Our Work
            </a>
            <a href="#contact" className="bg-yellow-500 text-white px-8 py-4 rounded-full font-display font-semibold hover:bg-yellow-400 transition-all w-full sm:w-auto flex items-center justify-center gap-2 shadow-lg shadow-yellow-500/30">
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
            <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-bounce" />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-green-900">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             className="relative aspect-square md:aspect-[4/5] rounded-2xl overflow-hidden group shadow-2xl bg-green-800 flex items-center justify-center border border-green-800/40"
          >
            <Camera className="w-32 h-32 text-green-950/50" />
            <div className="absolute inset-0 bg-green-950/20 group-hover:bg-transparent transition-colors duration-500" />
            <div className="absolute bottom-6 left-6 right-6 bg-green-900/90 backdrop-blur pb-6 pt-6 px-6 rounded-xl shadow-xl border-l-4 border-yellow-500 translate-y-2 opacity-90 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <h3 className="text-xl font-display font-bold text-white">Peter Kalipinde</h3>
              <p className="text-sm text-white/85 font-medium font-display">Lead Visual Artist & Founder</p>
            </div>
          </motion.div>
          
          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true, margin: "-100px" }}
          >
            <span className="text-yellow-500 font-display font-semibold tracking-wider uppercase text-sm mb-4 block">About Rock Visuals</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8 leading-tight">
              Crafting visual legacies in the heart of Mulanje.
            </h2>
            <p className="text-lg text-white/80 mb-6 leading-relaxed">
              Based in Chinakanaka Trading Centre along the scenic M2 Road in Mulanje, Malawi, Rock Visuals is a premier creative studio dedicated to telling your unique story through the lens.
            </p>
            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              Founded by Peter Kalipinde, our passion lies in freezing moments that matter. Whether it&apos;s the proud smile of a graduation, a cinematic brand video, or bespoke graphic design work, we bring a golden touch to every project.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
               <div className="flex items-center gap-3">
                 <div className="w-12 h-12 rounded-full bg-green-800 flex items-center justify-center">
                   <MapPin className="text-yellow-500 w-6 h-6" />
                 </div>
                 <div>
                   <p className="text-sm text-white/70 uppercase tracking-wide">Location</p>
                   <p className="font-semibold text-white">Chinakanaka, Mulanje</p>
                 </div>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-12 h-12 rounded-full bg-green-800 flex items-center justify-center">
                   <Phone className="text-yellow-500 w-6 h-6" />
                 </div>
                 <div>
                   <p className="text-sm text-white/70 uppercase tracking-wide">Direct Line</p>
                   <p className="font-semibold text-white">0993 555 131</p>
                 </div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-green-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-green-900/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-yellow-500 font-display font-semibold tracking-wider uppercase text-sm mb-4 block">Our Expertise</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Services We Offer</h2>
            <p className="text-white/80 text-lg">Comprehensive creative solutions tailored to elevate your personal brand or business identity.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Camera className="w-8 h-8" />,
                title: "Photography",
                desc: "Events, portraits, graduations, and commercial shoots with professional lighting and editing.",
              },
              {
                icon: <Video className="w-8 h-8" />,
                title: "Videography",
                desc: "Cinematic recording for weddings, music videos, documentaries, and corporate coverage.",
              },
              {
                icon: <PenTool className="w-8 h-8" />,
                title: "Graphic Design",
                desc: "Logos, flyers, branding, and digital assets crafted to communicate your message effectively.",
              },
              {
                icon: <Printer className="w-8 h-8" />,
                title: "Printing Services",
                desc: "High-quality bulk printing, banners, t-shirts, and photo framing right in our Mulanje studio.",
              }
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1 }}
                className="bg-green-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="h-48 relative overflow-hidden bg-green-800 flex items-center justify-center">
                  <div className="w-16 h-16 bg-green-900/50 rounded-full flex items-center justify-center text-yellow-500">
                    {s.icon}
                  </div>
                  <div className="absolute inset-0 bg-green-950/40 group-hover:bg-green-950/20 transition-colors duration-300" />
                  <div className="absolute top-4 right-4 w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center text-white shadow-lg transform group-hover:rotate-12 transition-transform">
                    {s.icon}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold font-display text-white mb-3">{s.title}</h3>
                  <p className="text-white/80 leading-relaxed text-sm">{s.desc}</p>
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

      {/* Pricing Section */}
      <PricingSection />

      {/* CTA / Contact Section */}
      <section id="contact" className="relative py-24 bg-green-950 overflow-hidden border-t border-green-900/40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(234,179,8,0.03)_0%,transparent_50%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 font-sans">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="space-y-8 text-white"
            >
              <h2 className="text-4xl md:text-5xl font-display font-bold leading-tight">
                Ready to create <br/><span className="text-yellow-550">something beautiful?</span>
              </h2>
              <p className="text-white/70 text-lg max-w-md">
                Whether you&rsquo;re planning a wedding, a graduation, or need professional branding materials, we are here to help. Reach out to Peter and the team today.
              </p>
              
              <div className="space-y-6 pt-6">
                <a href="tel:0993555131" className="flex items-center gap-4 group">
                  <div className="w-14 h-14 rounded-full bg-green-900/10 group-hover:bg-green-800 flex items-center justify-center transition-all duration-300">
                    <WhatsAppIcon className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-sm font-display font-semibold tracking-widest text-yellow-500 uppercase">Call or WhatsApp</p>
                    <p className="text-2xl font-mono font-bold tracking-wider">0993 555 131</p>
                  </div>
                </a>
                
                <div className="flex items-center gap-4 group">
                  <div className="w-14 h-14 rounded-full bg-green-900/10 group-hover:bg-green-800 flex items-center justify-center transition-all duration-300">
                    <GoogleMapsIcon className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-sm font-display font-semibold tracking-widest text-yellow-500 uppercase">Our Studio</p>
                    <p className="text-xl font-display text-white">Chinakanaka Trading Centre,<br/>M2 Road, Mulanje.</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 group">
                  <div className="w-14 h-14 rounded-full bg-green-900/10 group-hover:bg-green-800 flex items-center justify-center transition-all duration-300">
                    <GmailIcon className="w-7 h-7" />
                  </div>
                  <div>
                    <p className="text-sm font-display font-semibold tracking-widest text-yellow-500 uppercase">Email</p>
                    <p className="text-xl font-display text-white">rockvisualsstudio@gmail.com</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <a href="https://www.facebook.com/RockVisuals26" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/20 hover:border-yellow-500/50 hover:bg-green-800 flex items-center justify-center transition-all text-white/80 hover:text-yellow-500">
                  <FacebookIcon className="w-6 h-6" />
                </a>
                <a href="#" className="w-12 h-12 rounded-full border border-white/20 hover:border-yellow-500/50 hover:bg-green-800 flex items-center justify-center transition-all text-white/80 hover:text-yellow-500">
                  <InstagramIcon className="w-6 h-6" />
                </a>
                <a href="http://youtube.com/@rockvisuals?si=i4c3kcg-60yfSwA4" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/20 hover:border-yellow-500/50 hover:bg-green-800 flex items-center justify-center transition-all text-white/80 hover:text-yellow-500">
                  <YouTubeIcon className="w-6 h-6" />
                </a>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-b from-green-900 to-green-950 border border-green-800/80 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden backdrop-blur-sm"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 rounded-full blur-2xl pointer-events-none" />
              <h3 className="text-2xl font-display font-semibold text-white mb-6">Send us a message</h3>
              <form className="space-y-6" onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const body = `Name: ${fd.get('name')}%0D%0AEmail: ${fd.get('email')}%0D%0AMessage:%0D%0A${fd.get('message')}`;
                window.open(`mailto:rockvisualsstudio@gmail.com?subject=${encodeURIComponent(fd.get('subject') as string)}&body=${body}`);
              }}>
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-white/90">Full Name</label>
                  <input type="text" id="name" name="name" required className="w-full bg-green-950 border border-green-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all" placeholder="John Doe" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-white/90">Email Address</label>
                    <input type="email" id="email" name="email" required className="w-full bg-green-950 border border-green-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all" placeholder="you@example.com" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-semibold text-white/90">Subject</label>
                    <select id="subject" name="subject" required className="w-full bg-green-950 border border-green-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all text-white/80">
                      <option>Photography</option>
                      <option>Graduation Shoot</option>
                      <option>Videography</option>
                      <option>Graphic Design & Print</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-white/90">Message</label>
                  <textarea id="message" name="message" rows={4} required className="w-full bg-green-950 border border-green-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all" placeholder="Tell us about your project..."></textarea>
                </div>
                <button type="submit" className="w-full bg-yellow-500 text-white font-bold font-display text-lg rounded-xl py-4 hover:bg-yellow-400 focus:ring-4 focus:ring-yellow-500/30 transition-all shadow-lg shadow-yellow-500/20 cursor-pointer">
                  Send Request
                </button>
              </form>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-950 border-t border-white/10 py-12 text-center">
        <div className="max-w-7xl mx-auto px-6">
          <a href="#home" className="text-2xl font-serif font-bold text-white tracking-widest inline-flex items-center gap-3 mb-6 group">
            <Image 
              src="https://i.ibb.co/S7N3ybCh/rockvisuals.jpg" 
              alt="Rock Visuals Logo" 
              width={56} 
              height={56} 
              className="rounded-full object-cover shadow-sm group-hover:scale-105 transition-transform"
              referrerPolicy="no-referrer"
            />
            ROCK VISUALS
          </a>
          <p className="text-white/60 max-w-md mx-auto mb-8">
            Professional photography, video, design, and printing services in Mulanje, Malawi. Capturing the moments that define you.
          </p>
          <div className="flex justify-center gap-8 text-sm text-white/40 mb-8">
            <a href="#about" className="hover:text-yellow-500 transition-colors">About Us</a>
            <a href="#services" className="hover:text-yellow-500 transition-colors">Services</a>
            <a href="#portfolio" className="hover:text-yellow-500 transition-colors">Portfolio</a>
            <a href="#pricing" className="hover:text-yellow-500 transition-colors">Pricing</a>
          </div>
          <p className="text-white/30 text-sm mb-8">
            &copy; {new Date().getFullYear()} Rock Visuals. By Peter Kalipinde. All rights reserved.
          </p>
          <div className="border-t border-white/5 pt-8 flex flex-col items-center justify-center gap-4">
            <p className="text-sm text-white/50 tracking-wide">Developed by <strong className="text-white/70">Peter Damiano</strong></p>
            <a href="https://peterdamiano.vercel.app" target="_blank" rel="noopener noreferrer" className="px-6 py-2 rounded-full border border-white/20 hover:border-yellow-500 hover:text-yellow-500 transition-colors text-white/70 text-sm font-semibold">
              Visit Developer Site
            </a>
          </div>
        </div>
      </footer>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-green-950/95 flex items-center justify-center p-4 md:p-12 cursor-pointer backdrop-blur-sm"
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
            category: (r.tags || []).find((t: string) => t !== 'graduation') || 'Other',
            img: r.secure_url
          })));
        } else {
          setPortfolio([]);
        }
      })
      .catch(e => console.error(e));
  }, []);

  const filtered = filter === 'All' ? portfolio : portfolio.filter(p => p.category === filter);

  return (
    <section id="graduation" className="py-24 bg-green-950 text-white border-t border-green-900/60">
      <div className="max-w-7xl mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 text-yellow-500 font-display font-semibold text-sm mb-6 border border-yellow-500/20">
            <CheckCircle2 className="w-4 h-4" /> Most Requested Service
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Graduation Portfolio</h2>
          <p className="text-white/70 text-lg">
            Celebrate your academic achievements with our premium graduation packages. We craft memorable portraits that honor your hard work.
          </p>
        </motion.div>

        {/* Filter Badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 font-display ${
                filter === f 
                  ? 'bg-yellow-500 text-white shadow-lg shadow-yellow-500/20' 
                  : 'bg-green-900/10 text-white/70 hover:bg-green-900/30 hover:text-white border border-green-800'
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
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="relative rounded-xl overflow-hidden group cursor-pointer mb-4 break-inside-avoid shadow-lg shadow-black/20 border border-green-900"
                onClick={() => onImageClick(item.img)}
              >
                <div className="relative w-full h-full">
                  {/* Using regular img for masonry due to next/image fill constraints with break-inside */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.img} alt={item.category} loading="lazy" className="w-full h-auto transform group-hover:scale-105 transition-transform duration-700 block" />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-green-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 font-display">
                    <p className="text-yellow-550 font-bold text-xs uppercase tracking-wider mb-1 font-mono">{item.category}</p>
                    <div className="w-8 h-8 rounded-full bg-green-900/20 backdrop-blur-md flex items-center justify-center mt-2">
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
            category: (r.tags || []).find((t: string) => t !== 'portfolio') || 'Photography',
            img: r.secure_url
          })));
        } else {
          setPortfolio([]);
        }
      })
      .catch(e => console.error(e));
  }, []);

  return (
    <section id="portfolio" className="py-24 bg-green-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
        >
          <div className="max-w-2xl">
            <span className="text-yellow-500 font-display font-semibold tracking-wider uppercase text-sm mb-4 block">Visual Tales</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white">Recent Experiences</h2>
          </div>
          <a href="#contact" className="inline-flex items-center gap-2 text-yellow-500 font-display font-semibold hover:text-yellow-400 transition-colors group">
            Start a project <span className="w-8 h-8 rounded-full bg-green-800 group-hover:bg-yellow-950 flex items-center justify-center transition-colors"><ChevronRight className="w-4 h-4" /></span>
          </a>
        </motion.div>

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
                  <div className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-green-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                    <span className="bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-3 inline-block self-start">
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
