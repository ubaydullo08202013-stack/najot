/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useLocation 
} from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  Menu, 
  X, 
  Instagram, 
  Twitter, 
  Linkedin, 
  Mail,
  ChevronRight,
  Sparkles,
  Zap,
  Globe,
  LayoutGrid,
  Laptop,
  Users,
  Star,
  ExternalLink,
  MessageSquare
} from 'lucide-react';

// --- Shared Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-brand-bg/80 backdrop-blur-xl border-b border-white/10 py-4' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-display font-black tracking-tighter flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-brand-accent to-brand-neon rounded-lg rotate-12 flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm -rotate-12"></div>
          </div>
          IRODA.
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex gap-10 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-semibold uppercase tracking-widest hover:text-brand-accent transition-colors ${location.pathname === link.path ? 'text-brand-accent' : 'text-brand-muted'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" className="px-6 py-2.5 bg-white text-black rounded-full text-xs uppercase tracking-widest font-black hover:bg-brand-accent hover:text-white transition-all">
            Get in touch
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-brand-bg z-40 lg:hidden flex flex-col justify-center items-center gap-8 text-center"
          >
            <button className="absolute top-8 right-6" onClick={() => setMobileMenuOpen(false)}>
              <X size={32} />
            </button>
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-4xl font-display font-black uppercase tracking-tighter ${location.pathname === link.path ? 'gradient-text' : 'text-white'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/contact" 
              onClick={() => setMobileMenuOpen(false)}
              className="mt-4 px-10 py-4 bg-brand-accent text-white rounded-full text-lg uppercase tracking-widest font-black"
            >
              Contact Us
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="py-20 bg-brand-bg border-t border-white/5">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <div className="text-3xl font-display font-black tracking-tighter mb-6">IRODA.</div>
          <p className="text-brand-muted leading-relaxed mb-6">
            Building digital futures through the power of collective will and absolute precision. 
          </p>
          <div className="flex gap-4">
            <Instagram size={20} className="hover:text-brand-accent cursor-pointer" />
            <Twitter size={20} className="hover:text-brand-accent cursor-pointer" />
            <Linkedin size={20} className="hover:text-brand-accent cursor-pointer" />
          </div>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest font-black mb-6 text-white">Navigation</h4>
          <ul className="flex flex-col gap-4 text-brand-muted">
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/services" className="hover:text-white">Services</Link></li>
            <li><Link to="/projects" className="hover:text-white">Our Work</Link></li>
            <li><Link to="/blog" className="hover:text-white">Newsroom</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest font-black mb-6 text-white">Services</h4>
          <ul className="flex flex-col gap-4 text-brand-muted">
            <li>Digital Strategy</li>
            <li>Brand Identity</li>
            <li>Development</li>
            <li>AI Solutions</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest font-black mb-6 text-white">Let's Talk</h4>
          <p className="text-brand-muted mb-6">Ready to start a revolution in your industry?</p>
          <Link to="/contact" className="text-brand-accent font-black underline underline-offset-8">hello@iroda.digital</Link>
        </div>
      </div>
      <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs font-semibold text-brand-muted uppercase tracking-widest">© 2026 IRODA. All Rights Reserved.</p>
        <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-brand-muted">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Use</a>
        </div>
      </div>
    </div>
  </footer>
);

const PageWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5 }}
      className="pt-24 min-h-screen"
    >
      {children}
    </motion.div>
  );
};

// --- Page Components ---

const HomePage = () => {
  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 glass px-6 py-2 rounded-full mb-8"
          >
            <Sparkles className="text-brand-neon" size={16} />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">New: AI Integration Framework</span>
          </motion.div>
          <h1 className="text-6xl md:text-[9rem] font-display font-black leading-[0.85] tracking-tighter mb-10">
            WE CREATE <br /> <span className="gradient-text">LEGACY.</span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg md:text-2xl text-brand-muted font-medium leading-relaxed mb-12">
            Iroda is a global boutique agency crafting iconic digital experiences for the most ambitious brands on the planet.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/projects" className="px-10 py-5 bg-white text-black rounded-full font-black uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-brand-accent hover:text-white transition-all transform hover:scale-105 active:scale-95">
              Explore Our Work <ArrowUpRight size={20} />
            </Link>
            <Link to="/about" className="px-10 py-5 glass text-white rounded-full font-black uppercase tracking-widest hover:border-brand-accent transition-all">
              The Agency
            </Link>
          </div>
        </div>

        {/* Animated Orbs */}
        <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-brand-accent/20 blur-[120px] rounded-full -z-10 animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] bg-brand-neon/20 blur-[100px] rounded-full -z-10 animate-bounce"></div>
      </section>

      {/* Visual Showreel Section - NEW */}
      <section className="py-20 overflow-hidden">
        <div className="flex gap-10 animate-marquee whitespace-nowrap">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="w-[300px] md:w-[500px] aspect-video rounded-3xl overflow-hidden glass flex-shrink-0 group">
              <img src={`https://picsum.photos/seed/iroda_show_${i}/1000/600`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
            </div>
          ))}
          {/* Duplicate for seamless loop */}
          {[...Array(6)].map((_, i) => (
            <div key={i + 6} className="w-[300px] md:w-[500px] aspect-video rounded-3xl overflow-hidden glass flex-shrink-0 group">
              <img src={`https://picsum.photos/seed/iroda_show_${i}/1000/600`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-brand-card">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Founded In', val: '2021' },
              { label: 'Projects Done', val: '150+' },
              { label: 'Global Awards', val: '12' },
              { label: 'Coffee Cups', val: '∞' },
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <div className="text-4xl md:text-6xl font-display font-black mb-2 group-hover:gradient-text transition-all">{stat.val}</div>
                <div className="text-[10px] font-black uppercase tracking-widest text-brand-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Grid Split Section - NEW */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8 aspect-[16/9] glass rounded-[3rem] overflow-hidden">
              <img src="https://picsum.photos/seed/iroda_split1/1200/800" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
            </div>
            <div className="md:col-span-4 aspect-square glass rounded-[3rem] overflow-hidden">
              <img src="https://picsum.photos/seed/iroda_split2/800/800" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
            </div>
            <div className="md:col-span-4 aspect-square glass rounded-[3rem] overflow-hidden">
              <img src="https://picsum.photos/seed/iroda_split3/800/800" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
            </div>
            <div className="md:col-span-8 aspect-[16/9] glass rounded-[3rem] overflow-hidden">
              <img src="https://picsum.photos/seed/iroda_split4/1200/800" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Service */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-xs uppercase tracking-[0.4em] font-black mb-8 text-brand-accent">Excellence by Default</h2>
              <h3 className="text-5xl md:text-7xl font-display font-black mb-10 leading-tight">THE IRÔDA <br /> STANDARD.</h3>
              <p className="text-xl text-brand-muted leading-relaxed mb-10">
                We don't settle for 'good'. We define the next decade of digital interaction through meticulous design and groundbreaking engineering.
              </p>
              <Link to="/services" className="inline-flex items-center gap-4 text-white font-black uppercase tracking-widest group border-b-2 border-white/20 pb-2 hover:border-brand-accent transition-all">
                See our toolkit <ChevronRight className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-video bg-gradient-to-br from-brand-accent/20 to-brand-neon/20 rounded-3xl overflow-hidden glass p-1 translate-y-6">
                <img src="https://picsum.photos/seed/iroda_main/800/450" className="w-full h-full object-cover rounded-2xl grayscale" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute -top-10 -right-10 w-40 h-40 glass rounded-full flex items-center justify-center p-8 bg-brand-accent rotate-12">
                <Zap size={40} className="text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

const AboutPage = () => (
  <PageWrapper>
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl">
          <h2 className="text-xs uppercase tracking-[0.4em] font-black mb-8 text-brand-neon">Our Story</h2>
          <h1 className="text-6xl md:text-8xl font-display font-black mb-12 tracking-tighter">WE BELIEVE IN THE <span className="gradient-text">WILL</span> TO EXCEL.</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-lg text-brand-muted leading-relaxed">
            <p>
              Founded in 2021, Iroda started as a small collective of designers who were tired of the "cookie-cutter" digital agency model. We wanted to build something that mattered, something that could withstand the test of time.
            </p>
            <p>
              Today, we are a global team of 25+ visionaries based in Tashkent, working with clients from New York to Tokyo. Our philosophy is simple: willpower (Iroda) is the only limiting factor between where you are and where you want to be.
            </p>
          </div>
        </div>

        {/* Culture Gallery - NEW */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden glass">
            <img src="https://picsum.photos/seed/culture1/400/533" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
          </div>
          <div className="aspect-[3/4] rounded-2xl overflow-hidden glass translate-y-8">
            <img src="https://picsum.photos/seed/culture2/400/533" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
          </div>
          <div className="aspect-[3/4] rounded-2xl overflow-hidden glass">
            <img src="https://picsum.photos/seed/culture3/400/533" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
          </div>
          <div className="aspect-[3/4] rounded-2xl overflow-hidden glass translate-y-8">
            <img src="https://picsum.photos/seed/culture4/400/533" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
          </div>
        </div>

        <div className="mt-40 border-t border-white/5 pt-20">
          <h3 className="text-xs uppercase tracking-widest font-black mb-16 text-center">Meet the Core Visionaries</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
            {[
              { name: 'Iroda X', role: 'Founder & CEO', img: 'https://picsum.photos/seed/team1/400/500' },
              { name: 'Alex M', role: 'Digital Director', img: 'https://picsum.photos/seed/team2/400/500' },
              { name: 'Sarah L', role: 'Design Lead', img: 'https://picsum.photos/seed/team3/400/500' },
              { name: 'Javokhir B', role: 'CTO', img: 'https://picsum.photos/seed/team4/400/500' },
              { name: 'Elena K', role: 'Creative Director', img: 'https://picsum.photos/seed/team5/400/500' },
              { name: 'Mirjalol S', role: 'Full Stack Dev', img: 'https://picsum.photos/seed/team6/400/500' },
              { name: 'Diana R', role: 'UX Consultant', img: 'https://picsum.photos/seed/team7/400/500' },
              { name: 'Timur T', role: 'Motion Artist', img: 'https://picsum.photos/seed/team8/400/500' },
            ].map((member, i) => (
              <div key={i} className="group">
                <div className="aspect-[4/5] overflow-hidden rounded-3xl mb-6 relative">
                  <img src={member.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-brand-accent/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="flex gap-4">
                      <Linkedin size={24} className="hover:scale-125 transition-transform" />
                      <Instagram size={24} className="hover:scale-125 transition-transform" />
                    </div>
                  </div>
                </div>
                <h4 className="text-xl font-display font-black mb-1">{member.name}</h4>
                <p className="text-[10px] uppercase font-black tracking-widest text-brand-neon">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </PageWrapper>
);

const ServicesPage = () => (
  <PageWrapper>
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-32">
          <h2 className="text-xs uppercase tracking-[0.4em] font-black mb-8 text-brand-accent">Our Capabilities</h2>
          <h1 className="text-6xl md:text-8xl font-display font-black mb-10 tracking-tighter">A FULL-STACK <br /> <span className="gradient-text">REVOLUTION.</span></h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { icon: LayoutGrid, title: 'Strategic Branding', desc: 'We build identities that command respect and foster deep emotional connections with your audience.', tags: ['Naming', 'Visual ID', 'Voice'], img: 'https://picsum.photos/seed/serv1/600/400' },
            { icon: Laptop, title: 'Bespoke Development', desc: 'High-performance, secure, and scalable web applications built with the latest technology stacks.', tags: ['React', 'Next.js', 'Web3'], img: 'https://picsum.photos/seed/serv2/600/400' },
            { icon: Zap, title: 'AI Integration', desc: 'Future-proof your business by integrating cutting-edge AI features directly into your existing ecosystem.', tags: ['LLM', 'Automation', 'Vision'], img: 'https://picsum.photos/seed/serv3/600/400' },
            { icon: Laptop, title: 'UI/UX Design', desc: 'Intuitive user journeys and breathtaking interfaces that convert casual visitors into lifelong advocates.', tags: ['Figma', 'Motion', 'Prototype'], img: 'https://picsum.photos/seed/serv4/600/400' },
          ].map((service, i) => (
            <div key={i} className="glass rounded-[3rem] overflow-hidden hover:border-brand-accent transition-all group flex flex-col">
              <div className="aspect-video relative overflow-hidden">
                <img src={service.img} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-brand-bg/40 backdrop-blur-sm group-hover:backdrop-blur-0 transition-all duration-500"></div>
                <div className="absolute top-10 left-10 w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center text-white">
                  <service.icon size={32} />
                </div>
              </div>
              <div className="p-12">
                <h3 className="text-3xl font-display font-black mb-6">{service.title}</h3>
                <p className="text-brand-muted text-lg leading-relaxed mb-10">{service.desc}</p>
                <div className="flex gap-3 flex-wrap">
                  {service.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase font-black tracking-widest px-4 py-2 border border-white/10 rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-32 p-20 glass rounded-[4rem] text-center bg-gradient-to-br from-brand-accent/10 to-brand-neon/10 border-brand-accent/20 relative overflow-hidden">
          <img src="https://picsum.photos/seed/iroda_cta/1200/400?blur=4" className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-overlay" referrerPolicy="no-referrer" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-display font-black mb-8 tracking-tighter">Ready to see the difference willpower makes?</h2>
            <Link to="/contact" className="inline-flex items-center gap-4 bg-white text-black px-12 py-6 rounded-full font-black uppercase tracking-widest hover:bg-brand-accent hover:text-white transition-all">
              Get a Custom Quote <ChevronRight />
            </Link>
          </div>
        </div>
      </div>
    </section>
  </PageWrapper>
);

const ProjectsPage = () => {
  const categories = ['All', 'Branding', 'Web', 'Apps', 'AI'];
  const [filter, setFilter] = useState('All');

  const allProjects = [
    { title: 'The Quantum Edge', cat: 'AI', img: 'https://picsum.photos/seed/proj1/800/800' },
    { title: 'Velvet Horizon', cat: 'Branding', img: 'https://picsum.photos/seed/proj2/800/800' },
    { title: 'Nebula App', cat: 'Apps', img: 'https://picsum.photos/seed/proj3/800/800' },
    { title: 'Digital Odyssey', cat: 'Web', img: 'https://picsum.photos/seed/proj4/800/800' },
    { title: 'Apex Identity', cat: 'Branding', img: 'https://picsum.photos/seed/proj5/800/800' },
    { title: 'Future Pulse', cat: 'AI', img: 'https://picsum.photos/seed/proj6/800/800' },
    { title: 'Solaris Web', cat: 'Web', img: 'https://picsum.photos/seed/proj7/800/1000' },
    { title: 'Titan Systems', cat: 'AI', img: 'https://picsum.photos/seed/proj8/800/1000' },
    { title: 'Nova Mobile', cat: 'Apps', img: 'https://picsum.photos/seed/proj9/800/800' },
    { title: 'Echo Branding', cat: 'Branding', img: 'https://picsum.photos/seed/proj10/800/800' },
    { title: 'Zenith Portal', cat: 'Web', img: 'https://picsum.photos/seed/proj11/800/800' },
    { title: 'Amnis AI', cat: 'AI', img: 'https://picsum.photos/seed/proj12/800/800' },
  ];

  const filteredProjects = filter === 'All' ? allProjects : allProjects.filter(p => p.cat === filter);

  return (
    <PageWrapper>
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-10">
            <div className="max-w-2xl">
              <h2 className="text-xs uppercase tracking-[0.4em] font-black mb-8 text-brand-accent">Our Work</h2>
              <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter leading-none mb-0">PROOFS OF <br /> <span className="gradient-text">INTENTION.</span></h1>
            </div>
            <div className="flex gap-4 flex-wrap">
              {categories.map(c => (
                <button 
                  key={c}
                  onClick={() => setFilter(c)}
                  className={`px-8 py-3 rounded-full text-xs uppercase font-black tracking-widest transition-all ${filter === c ? 'bg-white text-black' : 'glass text-brand-muted hover:text-white'}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((proj, i) => (
                <motion.div
                  key={proj.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                >
                  <div className="aspect-square overflow-hidden rounded-[3rem] mb-8 relative border border-white/5">
                    <img src={proj.img} className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-brand-accent/20 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center">
                      <div className="w-20 h-20 glass rounded-full flex items-center justify-center -rotate-45 group-hover:rotate-0 transition-transform duration-500">
                        <ArrowUpRight size={40} />
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] uppercase font-black tracking-widest text-brand-neon mb-2">{proj.cat}</p>
                  <h4 className="text-3xl font-display font-black leading-none">{proj.title}</h4>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

const BlogPage = () => (
  <PageWrapper>
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-32">
          <h2 className="text-xs uppercase tracking-[0.4em] font-black mb-8 text-brand-accent">Insights</h2>
          <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter">THE <span className="gradient-text">NEWSROOM.</span></h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {[
            { date: 'Apr 20, 2026', title: 'How Willpower Shapes Digital Architecture in 2026', cat: 'Thought Leadership', img: 'https://picsum.photos/seed/blog1/800/500' },
            { date: 'Apr 15, 2026', title: 'Why Decentralized Branding is the Future of Global Identity', cat: 'Technology', img: 'https://picsum.photos/seed/blog2/800/500' },
            { date: 'Apr 02, 2026', title: 'A New Era: Iroda Launches the Neo-Vision AI Engine', cat: 'Product', img: 'https://picsum.photos/seed/blog3/800/500' },
            { date: 'Mar 28, 2026', title: 'Designing for the 1%: Luxury Digital Trends in Q1', cat: 'Design', img: 'https://picsum.photos/seed/blog4/800/500' },
            { date: 'Mar 15, 2026', title: 'The Silent Revolution of Minimalist UX', cat: 'UX Art', img: 'https://picsum.photos/seed/blog5/800/500' },
            { date: 'Mar 01, 2026', title: 'Tashkent: The Next Emerging Tech Hub of Asia', cat: 'Economy', img: 'https://picsum.photos/seed/blog6/800/500' },
          ].map((post, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-[16/10] overflow-hidden rounded-3xl mb-8 relative">
                <img src={post.img} className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0" referrerPolicy="no-referrer" />
                <div className="absolute top-6 left-6 px-4 py-2 glass rounded-full text-[8px] font-black uppercase tracking-widest">{post.cat}</div>
              </div>
              <div className="p-2">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-muted mb-4">{post.date}</p>
                <h3 className="text-3xl md:text-4xl font-display font-black leading-tight group-hover:text-brand-accent transition-colors">{post.title}</h3>
                <div className="mt-8 flex items-center gap-3 text-xs font-black uppercase tracking-widest text-white border-b-2 border-white/10 pb-2 w-fit group-hover:border-brand-accent transition-all">
                  Read Article <ChevronRight size={14} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </PageWrapper>
);

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageWrapper>
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-xs uppercase tracking-[0.4em] font-black mb-8 text-brand-accent">Start a Project</h2>
              <h1 className="text-6xl md:text-8xl font-display font-black mb-12 tracking-tighter leading-none">LET'S MAKE <br /> IT <span className="gradient-text">REAL.</span></h1>
              <p className="text-xl text-brand-muted leading-relaxed mb-12 max-w-lg">
                We are currently accepting new high-impact partnerships for Q3 2026. Reach out and let's see if we're a match.
              </p>
              
              <div className="flex flex-col gap-10">
                <div className="flex gap-6 items-center">
                  <div className="w-16 h-16 glass rounded-full flex items-center justify-center text-brand-accent">
                    <Mail size={32} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-black tracking-widest opacity-40">Email Us</p>
                    <p className="text-2xl font-display font-black">hello@iroda.digital</p>
                  </div>
                </div>
                <div className="flex gap-6 items-center">
                  <div className="w-16 h-16 glass rounded-full flex items-center justify-center text-brand-neon">
                    <Globe size={32} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-black tracking-widest opacity-40">Visit Us</p>
                    <p className="text-2xl font-display font-black">Tashkent, UZ — Global Station</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass p-12 md:p-20 rounded-[4rem] relative overflow-hidden">
              {submitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-20"
                >
                  <div className="w-24 h-24 bg-brand-accent rounded-full flex items-center justify-center mx-auto mb-10">
                    <Zap size={48} className="text-white" />
                  </div>
                  <h3 className="text-4xl font-display font-black mb-4">MESSAGE RECEIVED.</h3>
                  <p className="text-brand-muted">The will to build is strong. Our team will contact you within 12 hours.</p>
                  <button onClick={() => setSubmitted(false)} className="mt-10 text-xs font-black uppercase tracking-widest underline underline-offset-8">Send another message</button>
                </motion.div>
              ) : (
                <form className="flex flex-col gap-10" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="flex flex-col gap-3">
                      <label className="text-[10px] font-black uppercase tracking-widest opacity-60">Full Name</label>
                      <input type="text" required className="bg-transparent border-b border-white/20 py-4 focus:border-brand-accent outline-none text-xl transition-colors" placeholder="e.g. John Doe" />
                    </div>
                    <div className="flex flex-col gap-3">
                      <label className="text-[10px] font-black uppercase tracking-widest opacity-60">Project Budget</label>
                      <select className="bg-brand-bg md:bg-transparent border-b border-white/20 py-4 focus:border-brand-accent outline-none text-xl transition-colors cursor-pointer">
                        <option>$10k - $25k</option>
                        <option>$25k - $50k</option>
                        <option>$50k - $100k</option>
                        <option>$100k+</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3">
                    <label className="text-[10px] font-black uppercase tracking-widest opacity-60">Professional Email</label>
                    <input type="email" required className="bg-transparent border-b border-white/20 py-4 focus:border-brand-accent outline-none text-xl transition-colors" placeholder="email@company.com" />
                  </div>
                  <div className="flex flex-col gap-3">
                    <label className="text-[10px] font-black uppercase tracking-widest opacity-60">The Vision</label>
                    <textarea required className="bg-transparent border-b border-white/20 py-4 focus:border-brand-accent outline-none text-xl transition-colors min-h-[150px]" placeholder="Tell us about the movement you want to start..." />
                  </div>
                  <button type="submit" className="w-full py-6 bg-white text-black rounded-full font-black uppercase tracking-widest flex items-center justify-center gap-4 hover:bg-brand-accent hover:text-white transition-all transform hover:scale-[1.02]">
                    Ignite Partnership <ChevronRight />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
};

// --- App Shell ---

export default function App() {
  return (
    <Router>
      <div className="bg-brand-bg flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* Fallback to Home */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        
        {/* Cursor Dot - Custom Interactive Element */}
        <div className="hidden lg:block pointer-events-none fixed top-0 left-0 w-8 h-8 rounded-full border border-brand-accent/30 z-[100] transition-transform duration-100 ease-out translate-x-[var(--mouse-x)] translate-y-[var(--mouse-y)] -mt-4 -ml-4" id="custom-cursor"></div>
        {/* Mouse script included in a small useEffect */}
        <MouseTrail />
      </div>
    </Router>
  );
}

function MouseTrail() {
  useEffect(() => {
    const cursor = document.getElementById('custom-cursor');
    const moveCursor = (e: MouseEvent) => {
      document.body.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.body.style.setProperty('--mouse-y', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);
  return null;
}
