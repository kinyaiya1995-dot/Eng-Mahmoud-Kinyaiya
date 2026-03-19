/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { 
  Phone, 
  Linkedin, 
  ChevronRight, 
  Menu, 
  X, 
  CheckCircle2, 
  HardHat, 
  FileText, 
  Layers, 
  Settings, 
  BarChart3,
  ArrowRight,
  Briefcase,
  GraduationCap,
  Award,
  Filter,
  Mail,
  Send
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS, SKILLS, SOFTWARE, CERTIFICATIONS, CONTACT_INFO } from './constants';
import { Project } from './types';

const WhatsAppIcon = ({ size = 20 }: { size?: number }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const VisitorCounter = () => {
  const [count, setCount] = useState(0);
  const [realTimeCount, setRealTimeCount] = useState(113);
  
  useEffect(() => {
    let start = 0;
    const target = 113;
    const duration = 2500;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function: easeOutQuart
      const easedProgress = 1 - Math.pow(1 - progress, 4);
      
      const currentCount = Math.floor(start + target * easedProgress);
      setCount(currentCount);
      setRealTimeCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);

    // Simulate real-time updates after initial count
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setRealTimeCount(prev => prev + 1);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-16 bg-white relative overflow-hidden">
      <div className="absolute inset-0 blueprint-grid opacity-5" />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative z-10 text-center"
      >
        <p className="text-[10px] font-mono text-steel uppercase tracking-[0.4em] mb-4 flex items-center justify-center">
          <span className="relative flex h-2 w-2 mr-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Live Website Visitors
        </p>
        <div className="flex items-baseline justify-center">
          <motion.span 
            key={realTimeCount}
            initial={{ opacity: 0.8, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-7xl md:text-8xl font-display font-black text-navy tracking-tighter tabular-nums"
          >
            {realTimeCount.toLocaleString()}
          </motion.span>
          <span className="ml-3 text-accent font-bold text-2xl">+</span>
        </div>
        <p className="text-slate-400 text-xs mt-4 font-medium">Trusted by engineering professionals across East Africa</p>
      </motion.div>
    </div>
  );
};

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-navy font-display font-extrabold text-xl tracking-tighter">
              ENG. MAHMOUD <span className="text-accent">KINYAIYA</span>
            </span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-slate-600 hover:text-navy font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-600 hover:text-navy p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-3 text-base font-medium text-slate-600 hover:text-navy hover:bg-slate-50 rounded-md"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  const getDisciplineImage = (project: Project) => {
    // Specific project images
    if (project.id === 'shumba-port') return 'https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/40cdc800-74a4-4d22-a55d-435c488c48bb.jpg';
    if (project.id === 'viuatilifu-road') return 'https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/09265c3f-cff3-46ea-81d4-f274dd79e590.jpg';
    if (project.id === 'tata-warehouse') return 'https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/36c2a399-e38b-4321-b97f-da969fab5320.jpeg';
    if (project.id === 'natural-gas-supply') return 'https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/411115da-6db0-40f7-b714-f8c423ebc6e5.jpg';
    
    // Highway project pool
    if (project.discipline === 'Highway') {
      const highwayImages = [
        'https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/c65c939b-144f-4df2-9529-96a30938542e.jpg',
        'https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/dd233f7f-8cf5-4fc6-bc49-388c2edf7bb3.jpg',
        'https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/52118dee-f14b-4258-9d9d-aff59204ce38.jpg'
      ];
      const index = Math.abs(project.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)) % highwayImages.length;
      return highwayImages[index];
    }

    const seeds: Record<string, string> = {
      'Highway': 'highway,road,africa,tanzania',
      'Bridges/Drainage': 'bridge,construction,africa',
      'Buildings/Industrial': 'warehouse,factory,industrial,africa',
      'Ports': 'port,harbor,shipping,africa',
      'Utilities': 'pipeline,gas,energy,africa'
    };
    return `https://picsum.photos/seed/${project.id}/${800}/${600}?${seeds[project.discipline] || 'engineering,africa'}`;
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="card group cursor-pointer"
      onClick={onClick}
    >
      <div className="relative h-48 bg-slate-100 overflow-hidden">
        <img 
          src={getDisciplineImage(project)} 
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-navy/30 group-hover:bg-navy/10 transition-colors" />
        <div className="absolute top-4 left-4">
          <span className="bg-navy/90 text-white text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded">
            {project.discipline}
          </span>
        </div>
        {project.status === 'Ongoing' && (
          <div className="absolute top-4 right-4">
            <span className="bg-accent text-white text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded">
              Ongoing
            </span>
          </div>
        )}
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <span className="text-steel text-xs font-mono">{project.year}</span>
          <span className="text-steel text-xs font-mono">{project.location}</span>
        </div>
        <h3 className="text-lg mb-2 group-hover:text-navy transition-colors line-clamp-2">
          {project.title}
        </h3>
        <p className="text-slate-500 text-sm line-clamp-2 mb-4">
          {project.summary}
        </p>
        <div className="flex items-center text-navy font-bold text-xs uppercase tracking-wider">
          View Details <ChevronRight size={14} className="ml-1 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
};

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const getDisciplineImage = (project: Project) => {
    // Specific project images
    if (project.id === 'shumba-port') return 'https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/40cdc800-74a4-4d22-a55d-435c488c48bb.jpg';
    if (project.id === 'viuatilifu-road') return 'https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/09265c3f-cff3-46ea-81d4-f274dd79e590.jpg';
    if (project.id === 'tata-warehouse') return 'https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/36c2a399-e38b-4321-b97f-da969fab5320.jpeg';
    if (project.id === 'natural-gas-supply') return 'https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/411115da-6db0-40f7-b714-f8c423ebc6e5.jpg';
    
    // Highway project pool
    if (project.discipline === 'Highway') {
      const highwayImages = [
        'https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/c65c939b-144f-4df2-9529-96a30938542e.jpg',
        'https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/dd233f7f-8cf5-4fc6-bc49-388c2edf7bb3.jpg',
        'https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/52118dee-f14b-4258-9d9d-aff59204ce38.jpg'
      ];
      const index = Math.abs(project.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)) % highwayImages.length;
      return highwayImages[index];
    }

    const seeds: Record<string, string> = {
      'Highway': 'highway,road,africa,tanzania',
      'Bridges/Drainage': 'bridge,construction,africa',
      'Buildings/Industrial': 'warehouse,factory,industrial,africa',
      'Ports': 'port,harbor,shipping,africa',
      'Utilities': 'pipeline,gas,energy,africa'
    };
    return `https://picsum.photos/seed/${project.id}/${1200}/${800}?${seeds[project.discipline] || 'engineering,africa'}`;
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-navy/40 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative"
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-white/80 hover:bg-white rounded-full transition-colors z-10 shadow-sm"
        >
          <X size={20} />
        </button>

        <div className="h-64 md:h-80 w-full overflow-hidden">
          <img 
            src={getDisciplineImage(project)} 
            alt={project.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="p-8 md:p-12">
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="bg-navy text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {project.discipline}
            </span>
            <span className="bg-slate-100 text-slate-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {project.status}
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl mb-6 leading-tight">
            {project.title}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-mono text-steel uppercase tracking-widest mb-1">Location</p>
                <p className="font-semibold">{project.location}</p>
              </div>
              <div>
                <p className="text-xs font-mono text-steel uppercase tracking-widest mb-1">Year</p>
                <p className="font-semibold">{project.year}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-mono text-steel uppercase tracking-widest mb-1">Client</p>
                <p className="font-semibold">{project.client}</p>
              </div>
              <div>
                <p className="text-xs font-mono text-steel uppercase tracking-widest mb-1">Role</p>
                <p className="font-semibold">{project.role}</p>
              </div>
            </div>
            <div className="space-y-4">
              {project.metrics && (
                <div>
                  <p className="text-xs font-mono text-steel uppercase tracking-widest mb-1">Key Metrics</p>
                  <p className="font-semibold">{project.metrics}</p>
                </div>
              )}
              {project.software && (
                <div>
                  <p className="text-xs font-mono text-steel uppercase tracking-widest mb-1">Software Used</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {project.software.map(s => (
                      <span key={s} className="text-[10px] bg-slate-50 border border-slate-200 px-2 py-0.5 rounded text-slate-600">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="prose prose-slate max-w-none">
            <h4 className="text-navy uppercase tracking-widest text-sm mb-4">Project Overview</h4>
            <p className="text-slate-600 leading-relaxed mb-8">
              {project.summary}
            </p>
            
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
              <h4 className="text-navy uppercase tracking-widest text-sm mb-4">Standards & Software</h4>
              <p className="text-sm text-slate-600">
                Utilized industry-standard software including Civil 3D for geometric design and AutoCAD for detailed drafting. All designs comply with Tanzanian road standards and international best practices for structural integrity and safety.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [filter, setFilter] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return PROJECTS;
    return PROJECTS.filter(p => p.discipline === filter);
  }, [filter]);

  const disciplines = ['All', ...Array.from(new Set(PROJECTS.map(p => p.discipline)))];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-white pt-20">
          <div className="absolute inset-0 blueprint-grid opacity-5" />
          
          {/* Animated Background Elements */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-navy/5 -skew-x-12 translate-x-1/4" />
          <motion.div 
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl" 
          />
          <motion.div 
            animate={{ 
              y: [0, 20, 0],
              rotate: [0, -5, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-navy/5 rounded-full blur-3xl" 
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="inline-flex items-center space-x-2 py-1 px-3 rounded-full bg-navy/5 text-navy text-[10px] font-bold uppercase tracking-[0.2em] mb-8"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                  </span>
                  <span>Professional Registered Civil Engineer (ERB)</span>
                </motion.div>
                
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                  className="text-6xl md:text-8xl mb-8 leading-[0.9] text-navy font-black tracking-tighter"
                >
                  MAHMOUD <br />
                  <span className="text-accent">KINYAIYA</span>
                </motion.h1>
                
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                  className="text-xl text-steel mb-12 leading-relaxed max-w-xl"
                >
                  Designing the backbone of Tanzania. Specialized in Highway & Infrastructure delivery with a focus on safety and sustainability.
                </motion.p>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="flex flex-wrap gap-6 items-center"
                >
                  <a href="#projects" className="btn-primary px-8 py-4 rounded-full text-lg group">
                    View Portfolio 
                    <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a href="#about" className="text-navy font-bold hover:underline underline-offset-8 transition-all">
                    Learn more about me
                  </a>
                </motion.div>

                {/* Quick Stats */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                  className="mt-20 grid grid-cols-3 gap-8"
                >
                  {[
                    { label: 'Experience', value: '5+' },
                    { label: 'Projects', value: '10+' },
                    { label: 'Regions', value: '20+' },
                  ].map((stat, idx) => (
                    <div key={stat.label}>
                      <p className="text-2xl font-black text-navy">{stat.value}</p>
                      <p className="text-[10px] text-steel uppercase tracking-widest font-bold">{stat.label}</p>
                    </div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Right Side - Animated Graphic */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
                className="relative hidden lg:block"
              >
                <div className="relative z-10 aspect-square bg-slate-100 rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
                  <img 
                    src="https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/284cfd2a-d593-43ba-802d-8847d2cf3941.jpeg" 
                    alt="Eng. Mahmoud Kinyaiya" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = "https://picsum.photos/seed/engineer/1000/1000";
                    }}
                  />
                  <div className="absolute inset-0 bg-navy/10 mix-blend-multiply" />
                </div>
                
                {/* Floating Badges */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 z-20"
                >
                  <Award className="text-accent mb-2" size={32} />
                  <p className="text-xs font-bold text-navy uppercase tracking-widest">ERB Registered</p>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute -bottom-10 -left-10 bg-navy text-white p-8 rounded-2xl shadow-xl z-20 max-w-[200px]"
                >
                  <p className="text-3xl font-black mb-1">20+</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">Regions Covered in Tanzania</p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
        
        <VisitorCounter />

        {/* About Section */}
        <section id="about" className="section-padding bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl md:text-4xl mb-8">About Me</h2>
                <div className="space-y-6 text-slate-600 leading-relaxed">
                  <p>
                    I am a Professional Registered Civil Engineer (ERB) with over 5 years of experience specializing in Highway and Transportation Engineering. My expertise spans road and bridge design, feasibility studies, ESIA coordination, and detailed engineering design for major infrastructure projects across Tanzania.
                  </p>
                  <p>
                    Throughout my career, I have successfully managed and supervised diverse projects, from rural feeder roads to complex viaducts and industrial facilities. I am proficient in modern engineering tools like Civil 3D and AutoCAD, ensuring precision in geometric design and structural analysis.
                  </p>
                  <p>
                    My approach combines technical excellence with robust project management, focusing on safety, compliance, and sustainable development. I am an active member of the Project Management Institute (PMI) and the Institution of Engineers Tanzania (IET).
                  </p>
                </div>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="flex items-start"
                  >
                    <div className="bg-navy/10 p-2 rounded mr-4">
                      <GraduationCap className="text-navy" size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-sm">B.Sc. Civil Engineering</p>
                      <p className="text-xs text-slate-500">University of Dar es Salaam</p>
                    </div>
                  </motion.div>
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="flex items-start"
                  >
                    <div className="bg-navy/10 p-2 rounded mr-4">
                      <Award className="text-navy" size={20} />
                    </div>
                    <div>
                      <p className="font-bold text-sm">ERB Registered</p>
                      <p className="text-xs text-slate-500">Professional Civil Engineer</p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="aspect-[4/5] bg-slate-200 rounded-2xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://pub-1407f82391df4ab1951418d04be76914.r2.dev/uploads/284cfd2a-d593-43ba-802d-8847d2cf3941.jpeg" 
                    alt="Eng. Mahmoud Kinyaiya" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = "https://picsum.photos/seed/engineer/800/1000";
                    }}
                  />
                </div>
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="absolute -bottom-6 -right-6 bg-navy text-white p-8 rounded-2xl shadow-xl hidden md:block max-w-[240px]"
                >
                  <p className="text-accent font-mono text-xs uppercase tracking-widest mb-2">Current Status</p>
                  <p className="font-display font-bold text-lg leading-tight">Available for freelance & contract work</p>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl mb-4">Core Expertise</h2>
              <p className="text-steel max-w-2xl mx-auto">Specialized skills and software proficiency acquired through years of field and design experience.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-xl mb-8 flex items-center">
                  <Settings className="text-accent mr-3" size={24} /> Engineering Skills
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {SKILLS.map((skill, idx) => (
                    <motion.div 
                      key={skill} 
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex items-center p-4 bg-slate-50 rounded-lg border border-slate-100"
                    >
                      <CheckCircle2 className="text-navy mr-3 flex-shrink-0" size={18} />
                      <span className="text-slate-700 font-medium">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h3 className="text-xl mb-8 flex items-center">
                  <Layers className="text-accent mr-3" size={24} /> Software Proficiency
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {SOFTWARE.map((sw, idx) => (
                    <motion.div 
                      key={sw} 
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.05 }}
                      whileHover={{ y: -3, borderColor: '#0B3D91' }}
                      className="p-4 bg-white border border-slate-200 rounded-lg text-center transition-colors"
                    >
                      <span className="text-slate-700 text-sm font-bold">{sw}</span>
                    </motion.div>
                  ))}
                </div>

                <h3 className="text-xl mt-12 mb-8 flex items-center">
                  <Award className="text-accent mr-3" size={24} /> Certifications
                </h3>
                <div className="space-y-4">
                  {CERTIFICATIONS.slice(0, 4).map((cert, idx) => (
                    <motion.div 
                      key={cert.name} 
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex justify-between items-center p-4 border-b border-slate-100"
                    >
                      <div>
                        <p className="text-sm font-bold text-navy">{cert.name}</p>
                        <p className="text-xs text-slate-500">{cert.issuer}</p>
                      </div>
                      <ChevronRight size={16} className="text-slate-300" />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section-padding bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-3xl md:text-4xl mb-4">Featured Projects</h2>
                <p className="text-steel max-w-xl">A selection of major highway, bridge, and industrial projects delivered across Tanzania.</p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {disciplines.map((d) => (
                  <button
                    key={d}
                    onClick={() => setFilter(d)}
                    className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                      filter === d 
                        ? 'bg-navy text-white shadow-md' 
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-navy'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project) => (
                  <ProjectCard 
                    key={project.id} 
                    project={project} 
                    onClick={() => setSelectedProject(project)} 
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="section-padding bg-navy text-white relative overflow-hidden">
          <div className="absolute inset-0 blueprint-grid opacity-5" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl mb-4">Professional Services</h2>
              <p className="text-slate-400 max-w-2xl mx-auto">Comprehensive engineering solutions from feasibility to final site supervision.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: 'Highway & Pavement Design', desc: 'Geometric design, horizontal/vertical alignment, and structural pavement design.', icon: <ArrowRight /> },
                { title: 'Bridge & Drainage', desc: 'Design of major bridges, culverts, and comprehensive drainage systems.', icon: <Layers /> },
                { title: 'Feasibility & ESIA', desc: 'Technical feasibility studies and Environmental & Social Impact Assessment coordination.', icon: <BarChart3 /> },
                { title: 'Tender Documents', desc: 'Preparation of detailed engineering designs, BOQs, and tender packages.', icon: <FileText /> },
                { title: 'Site Supervision', desc: 'Resident engineering, QA/QC, and construction site management.', icon: <HardHat /> },
                { title: 'Contract Management', desc: 'Managing contracts, reporting, and project planning using MS Project.', icon: <Briefcase /> },
              ].map((s, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                  className="p-8 bg-white/5 border border-white/10 rounded-2xl transition-colors"
                >
                  <div className="text-accent mb-6">
                    {React.cloneElement(s.icon as React.ReactElement, { size: 32 })}
                  </div>
                  <h3 className="text-xl mb-4">{s.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section-padding bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h2 className="text-3xl md:text-4xl mb-8">Get in Touch</h2>
                <p className="text-steel mb-12 mx-auto max-w-lg">
                  Whether you have a project inquiry or just want to connect, feel free to reach out through any of the channels below.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
                  <div className="flex items-start">
                    <div className="bg-navy/5 p-4 rounded-xl mr-6">
                      <Mail className="text-navy" size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-mono text-steel uppercase tracking-widest mb-1">Email Address</p>
                      <a href={`mailto:${CONTACT_INFO.email}`} className="text-lg font-bold text-navy hover:text-accent transition-colors">
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-navy/5 p-4 rounded-xl mr-6">
                      <Phone className="text-navy" size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-mono text-steel uppercase tracking-widest mb-1">Phone Number</p>
                      <a href={`tel:${CONTACT_INFO.phone}`} className="text-lg font-bold text-navy hover:text-accent transition-colors">
                        {CONTACT_INFO.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-navy/5 p-4 rounded-xl mr-6">
                      <Linkedin className="text-navy" size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-mono text-steel uppercase tracking-widest mb-1">LinkedIn Profile</p>
                      <a href={CONTACT_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-navy hover:text-accent transition-colors">
                        Mahmoud Kinyaiya
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-navy/5 p-4 rounded-xl mr-6">
                      <WhatsAppIcon size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-mono text-steel uppercase tracking-widest mb-1">WhatsApp</p>
                      <a href={CONTACT_INFO.whatsapp} target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-navy hover:text-accent transition-colors">
                        Connect on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <span className="text-white font-display font-extrabold text-xl tracking-tighter">
                ENG. MAHMOUD <span className="text-accent">KINYAIYA</span>
              </span>
              <p className="text-slate-500 text-sm mt-2">Professional Registered Civil Engineer (ERB)</p>
            </div>
            
            <div className="flex space-x-8 text-sm font-medium text-slate-400">
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#projects" className="hover:text-white transition-colors">Projects</a>
              <a href="#services" className="hover:text-white transition-colors">Services</a>
              <a href="#contact" className="hover:text-white transition-colors">Contact</a>
            </div>

            <div className="text-slate-500 text-xs">
              © 2026 Eng. Mahmoud R. Kinyaiya. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
