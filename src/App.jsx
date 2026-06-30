import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from './data/portfolioData';
import {
  FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaPaperPlane,
  FaBars, FaTimes, FaBriefcase, FaCode, FaExternalLinkAlt,
  FaArrowRight, FaCheck
} from 'react-icons/fa';

// Mapping project titles to the generated images in the public/images folder
const projectImages = {
  "Hospital Management System": "/images/hospital_management.jpg",
  "School Portal": "/images/school_portal.jpg",
  "Car Rental System": "/images/car_rental.jpg",
  "Course Catalogue": "/images/course_catalogue.jpg",
  "SafePay Community": "/images/safepay_wallet.jpg"
};

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [projectFilter, setProjectFilter] = useState("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  // Contact form state
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formLoading, setFormLoading] = useState(false);
  const [formStatus, setFormStatus] = useState(null); // 'success' | 'error' | null

  const { personalInfo, statistics, skills, projects, experience, workflow, whyHireMe } = portfolioData;

  // Extract all unique technologies from project stacks to create filter buttons
  const allProjectTechs = ["All", ...new Set(projects.flatMap(p => p.stack))];

  // Filter projects based on selected filter
  const filteredProjects = projectFilter === "All"
    ? projects
    : projects.filter(p => p.stack.includes(projectFilter));

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setFormStatus('error');
      return;
    }
    setFormLoading(true);
    setFormStatus(null);

    // Simulate API submission
    setTimeout(() => {
      setFormLoading(false);
      setFormStatus('success');
      setFormState({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-blue-600 selection:text-white relative overflow-x-hidden">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-[1200px] right-1/4 w-[400px] h-[400px] bg-teal-50/70 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-[800px] left-10 w-[600px] h-[600px] bg-blue-50/60 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 transition-premium">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#hero" className="flex items-center space-x-2 text-2xl font-display font-extrabold tracking-tight text-blue-600">
            <span className="text-xl"> Olayiwola Mujeeb.</span>
          </a>

          {/* Desktop Nav links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-premium">Why Me</a>
            <a href="#skills" className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-premium">Skills</a>
            <a href="#projects" className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-premium">Projects</a>
            <a href="#experience" className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-premium">Experience</a>
            <a href="#workflow" className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-premium">Workflow</a>
            <a href="#contact" className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-premium">Contact</a>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <a
              href={personalInfo.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center px-5 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 shadow-md shadow-blue-600/10 hover:shadow-lg hover:shadow-blue-600/20 transition-premium"
            >
              <FaWhatsapp className="mr-2 text-lg" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded-lg transition-premium"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-gray-100 bg-white overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col space-y-4">
                <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-gray-600 hover:text-blue-600">Why Me</a>
                <a href="#skills" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-gray-600 hover:text-blue-600">Skills</a>
                <a href="#projects" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-gray-600 hover:text-blue-600">Projects</a>
                <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-gray-600 hover:text-blue-600">Experience</a>
                <a href="#workflow" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-gray-600 hover:text-blue-600">Workflow</a>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-base font-semibold text-gray-600 hover:text-blue-600">Contact</a>
                <a
                  href={personalInfo.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center py-3 bg-blue-600 text-white text-base font-bold rounded-xl shadow-md hover:bg-blue-700 transition-premium"
                >
                  <FaWhatsapp className="mr-2 text-lg" />
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative pt-12 pb-24 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Hero Left */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-blue-50 border border-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-xs font-bold w-fit"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span>Available for Freelance & Remote Work</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4"
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-gray-900 leading-none">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-500">{personalInfo.name}</span>
              </h1>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-gray-700">
                {personalInfo.title}
              </h2>
              <p className="text-lg md:text-xl text-gray-600 max-w-xl leading-relaxed font-sans font-light">
                {personalInfo.subtitle}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-8 py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 shadow-lg shadow-gray-900/10 hover:shadow-xl transition-premium"
              >
                View My Projects
                <FaArrowRight className="ml-2 text-sm" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-700 font-bold rounded-xl hover:bg-gray-50 border border-gray-200 shadow-sm transition-premium"
              >
                Let's Talk
              </a>
            </motion.div>

            {/* Quick Contact Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex items-center space-x-6 pt-4 text-gray-500"
            >
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-premium" aria-label="GitHub">
                <FaGithub className="text-2xl" />
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-premium" aria-label="LinkedIn">
                <FaLinkedin className="text-2xl" />
              </a>
              <a href={`mailto:${personalInfo.email}`} className="hover:text-blue-600 transition-premium" aria-label="Email">
                <FaEnvelope className="text-2xl" />
              </a>
              <a href={personalInfo.whatsappLink} target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-premium" aria-label="WhatsApp">
                <FaWhatsapp className="text-2xl" />
              </a>
            </motion.div>
          </div>

          {/* Hero Right: Floating Tech Logos Graphics */}
          <div className="lg:col-span-5 relative h-[360px] md:h-[450px] flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, type: 'spring' }}
              className="relative w-72 h-72 md:w-80 md:h-80 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-3xl shadow-2xl flex items-center justify-center overflow-hidden border-4 border-white"
            >
              {/* Inner animated decorative rings */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15)_0%,transparent_70%)] animate-pulse" />
              <div className="text-center text-white px-6">
                <span className="font-display text-7xl font-black block leading-none">3+</span>
                <span className="text-sm font-bold uppercase tracking-wider text-blue-100">Years Experience</span>
                <p className="text-xs text-blue-100/80 mt-2 font-light">Building production-ready software solutions</p>
              </div>
            </motion.div>

            {/* Floating Badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute top-8 left-0 md:left-4 bg-white shadow-xl rounded-2xl p-4 border border-gray-50 flex items-center space-x-3"
            >
              <div className="bg-blue-50 text-blue-600 p-2.5 rounded-xl">
                <FaCode className="text-xl" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-gray-500">Frontend</h4>
                <p className="text-sm font-extrabold text-gray-800">React & Tailwind</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 1 }}
              className="absolute bottom-8 right-0 md:right-4 bg-white shadow-xl rounded-2xl p-4 border border-gray-50 flex items-center space-x-3"
            >
              <div className="bg-emerald-50 text-emerald-600 p-2.5 rounded-xl">
                <FaBriefcase className="text-xl" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-gray-500">Backend</h4>
                <p className="text-sm font-extrabold text-gray-800">Laravel & Node</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Stats Ribbon */}
        <div className="max-w-7xl mx-auto px-6 mt-16 md:mt-24">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-white border border-gray-100 rounded-3xl p-8 shadow-xl shadow-gray-100/50">
            {statistics.map((stat, idx) => (
              <div key={idx} className="text-center space-y-2 border-r last:border-0 border-gray-100">
                <span className="text-4xl md:text-5xl font-display font-extrabold text-blue-600 block">
                  {stat.value}{stat.suffix}
                </span>
                <span className="text-sm font-medium text-gray-500 block">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Hire Me (About) Section */}
      <section id="about" className="py-24 bg-gray-50/50 border-y border-gray-100 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs font-extrabold text-blue-600 uppercase tracking-widest">Why Hire Me</h2>
            <h3 className="text-3xl md:text-5xl font-display font-extrabold text-gray-900 leading-tight">
              An Engineer Committed to Visual & Technical Excellence
            </h3>
            <p className="text-base text-gray-600">
              I bridges the gap between premium interface aesthetics and highly secure, scalable server architecture. Here's what I bring to the table.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyHireMe.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -6 }}
                  className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-premium flex flex-col justify-between"
                >
                  <div className="space-y-6">
                    <div className="bg-blue-50 text-blue-600 w-12 h-12 rounded-xl flex items-center justify-center">
                      <Icon className="text-xl" />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-xl font-display font-bold text-gray-950">{item.title}</h4>
                      <p className="text-sm text-gray-600 leading-relaxed font-light">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8"
          >
            <div className="space-y-4 max-w-2xl">
              <h2 className="text-xs font-extrabold text-blue-600 uppercase tracking-widest animate-pulse">Skills & Tooling</h2>
              <h3 className="text-3xl md:text-5xl font-display font-extrabold text-gray-900 leading-tight">
                My Professional Tech Stack
              </h3>
              <p className="text-base text-gray-600">
                A carefully selected range of modern web tools, frameworks, and databases designed to deliver speed, scalability, and pixel-perfect UIs.
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap gap-1.5 bg-gray-50/80 p-1.5 rounded-2xl border border-gray-100/80 backdrop-blur-sm self-start lg:self-end">
              <button
                onClick={() => setActiveCategory("All")}
                className={`relative px-5 py-2.5 rounded-xl text-sm font-bold transition-colors duration-300 focus:outline-none ${activeCategory === "All"
                    ? "text-white"
                    : "text-gray-600 hover:text-gray-900"
                  }`}
              >
                {activeCategory === "All" && (
                  <motion.span
                    layoutId="activeSkillCategory"
                    className="absolute inset-0 bg-blue-600 rounded-xl shadow-lg shadow-blue-600/20"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">All Tools</span>
              </button>
              {skills.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveCategory(cat.category)}
                  className={`relative px-5 py-2.5 rounded-xl text-sm font-bold transition-colors duration-300 focus:outline-none ${activeCategory === cat.category
                      ? "text-white"
                      : "text-gray-600 hover:text-gray-900"
                    }`}
                >
                  {activeCategory === cat.category && (
                    <motion.span
                      layoutId="activeSkillCategory"
                      className="absolute inset-0 bg-blue-600 rounded-xl shadow-lg shadow-blue-600/20"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{cat.category}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Skills Grid */}
          <motion.div layout className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            <AnimatePresence mode="popLayout">
              {skills
                .filter(cat => activeCategory === "All" || cat.category === activeCategory)
                .flatMap(cat => cat.items)
                .map((skill) => {
                  const SkillIcon = skill.icon;
                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 15, scale: 0.92 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 15, scale: 0.92 }}
                      whileHover="hover"
                      whileTap="tap"
                      variants={{
                        hover: {
                          y: -6,
                          borderColor: "rgb(219 234 254)", // hover:border-blue-200
                          boxShadow: "0 20px 25px -5px rgba(59, 130, 246, 0.05), 0 8px 10px -6px rgba(59, 130, 246, 0.05)",
                        },
                        tap: {
                          scale: 0.96
                        }
                      }}
                      transition={{ 
                        layout: { type: "spring", stiffness: 350, damping: 28 },
                        opacity: { duration: 0.2 },
                        scale: { duration: 0.2 },
                        y: { type: "spring", stiffness: 450, damping: 25 }
                      }}
                      key={skill.name}
                      className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-4 shadow-sm cursor-pointer select-none"
                    >
                      <motion.div 
                        variants={{
                          hover: { 
                            scale: 1.15, 
                            rotate: 6,
                            backgroundColor: "rgb(239 246 255)", // bg-blue-50
                            transition: { type: "spring", stiffness: 300, damping: 15 }
                          }
                        }}
                        className="p-3 bg-gray-50 rounded-xl transition-colors duration-200"
                      >
                        <SkillIcon className={`text-3xl ${skill.color}`} />
                      </motion.div>
                      <span className="text-sm font-bold text-gray-800">{skill.name}</span>
                    </motion.div>
                  );
                })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-gray-50/50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
            <div className="space-y-4 max-w-2xl">
              <h2 className="text-xs font-extrabold text-blue-600 uppercase tracking-widest">Recent Works</h2>
              <h3 className="text-3xl md:text-5xl font-display font-extrabold text-gray-900 leading-tight">
                Case Studies & Portfolios
              </h3>
              <p className="text-base text-gray-600">
                A selection of full-stack projects designed and built to address complex administrative and operational challenges.
              </p>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2">
              {allProjectTechs.map((tech, idx) => (
                <button
                  key={idx}
                  onClick={() => setProjectFilter(tech)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-premium ${projectFilter === tech
                      ? "bg-blue-600 text-white"
                      : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"
                    }`}
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => {
              const imagePath = projectImages[project.title] || "/images/placeholder.jpg";
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -8 }}
                  className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-premium flex flex-col h-full"
                >
                  <div className="relative aspect-video overflow-hidden group bg-gray-100">
                    <img
                      src={imagePath}
                      alt={project.title}
                      className="object-cover w-full h-full group-hover:scale-105 transition-premium duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-premium flex items-end p-6">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="bg-white text-gray-900 px-4 py-2 rounded-xl text-xs font-bold shadow-lg flex items-center space-x-1.5 hover:bg-blue-600 hover:text-white transition-premium cursor-pointer"
                      >
                        <span>View Details</span>
                        <FaExternalLinkAlt className="text-[10px]" />
                      </button>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col justify-between flex-grow space-y-6">
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech, idx) => (
                          <span key={idx} className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <h4 className="text-xl font-display font-bold text-gray-950">{project.title}</h4>
                      <p className="text-sm text-gray-600 leading-relaxed font-light line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center space-x-1 transition-premium cursor-pointer"
                      >
                        <span>Analyze Features</span>
                        <FaArrowRight className="text-[9px]" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center max-w-3xl mx-auto space-y-4 mb-20"
          >
            <h2 className="text-xs font-extrabold text-blue-600 uppercase tracking-widest animate-pulse">My Journey</h2>
            <h3 className="text-3xl md:text-5xl font-display font-extrabold text-gray-900 leading-tight">
              Skill Timeline & Focus
            </h3>
            <p className="text-base text-gray-600">
              A historical overview of my architectural and engineering focal points over my developer career.
            </p>
          </motion.div>

          {/* Experience Cards Grid */}
          <div className="max-w-4xl mx-auto relative pl-8 space-y-12">
            {/* Timeline vertical line that draws itself on scroll */}
            <motion.div 
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute left-0 top-2 bottom-2 w-[2px] bg-gray-100 origin-top"
            />

            {experience.map((exp, idx) => (
              <div key={idx} className="relative">
                {/* Timeline node dot */}
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 300, damping: 15, delay: idx * 0.08 }}
                  className="absolute -left-[43px] top-1.5 w-6 h-6 rounded-full bg-white border-4 border-blue-600 z-10 shadow-sm"
                />

                <motion.div 
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ type: "spring", stiffness: 100, damping: 20 }}
                  whileHover={{ 
                    y: -4,
                    borderColor: "rgba(59, 130, 246, 0.15)",
                    boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.03), 0 8px 10px -6px rgba(59, 130, 246, 0.03)"
                  }}
                  className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm transition-all duration-300 space-y-4 cursor-default"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div>
                      <h4 className="text-xl font-display font-bold text-gray-900">{exp.title}</h4>
                      <p className="text-sm font-medium text-blue-600">{exp.role}</p>
                    </div>
                    <span className="px-3.5 py-1 bg-gray-50 border border-gray-200 rounded-full text-xs font-bold text-gray-500 w-fit">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed font-light">
                    {exp.description}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow" className="py-24 bg-gray-50/50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
            <h2 className="text-xs font-extrabold text-blue-600 uppercase tracking-widest">My Workflow</h2>
            <h3 className="text-3xl md:text-5xl font-display font-extrabold text-gray-900 leading-tight">
              From Initial Concept to Production
            </h3>
            <p className="text-base text-gray-600">
              I follow a systematic, seven-step engineering workflow to ensure quality, security, and scalability.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {workflow.map((step, idx) => (
              <div key={idx} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition-premium relative flex flex-col justify-between h-48">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-display font-black text-blue-100">0{idx + 1}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  </div>
                  <h4 className="text-lg font-display font-bold text-gray-900">{step.name}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-light">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

            {/* Contact Details */}
            <div className="lg:col-span-5 flex flex-col justify-center space-y-8">
              <div className="space-y-4">
                <h2 className="text-xs font-extrabold text-blue-600 uppercase tracking-widest">Let's Connect</h2>
                <h3 className="text-3xl md:text-5xl font-display font-extrabold text-gray-900 leading-tight">
                  Start a Project
                </h3>
                <p className="text-base text-gray-600">
                  Have an application idea, SaaS business, or need a developer in your team? Drop a line or send a message directly on WhatsApp.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-50 text-blue-600 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                    <FaEnvelope className="text-lg" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase">Email Me</h4>
                    <a href={`mailto:${personalInfo.email}`} className="text-base font-bold text-gray-800 hover:text-blue-600 transition-premium">
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-green-50 text-green-600 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                    <FaWhatsapp className="text-lg" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase">WhatsApp</h4>
                    <a href={personalInfo.whatsappLink} target="_blank" rel="noreferrer" className="text-base font-bold text-gray-800 hover:text-green-600 transition-premium">
                      {personalInfo.whatsapp}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-blue-50 text-blue-600 w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
                    <FaMapMarkerAlt className="text-lg" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-gray-400 uppercase">Location</h4>
                    <span className="text-base font-bold text-gray-800">
                      {personalInfo.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-gray-100 p-8 md:p-10 rounded-3xl shadow-xl shadow-gray-100/50">
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-xs font-bold text-gray-500 uppercase">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="e.g. John Doe"
                        className="w-full bg-gray-50 border border-gray-100 focus:border-blue-500 focus:bg-white rounded-xl px-4 py-3.5 text-sm font-semibold outline-none transition-premium"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-xs font-bold text-gray-500 uppercase">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="e.g. john@example.com"
                        className="w-full bg-gray-50 border border-gray-100 focus:border-blue-500 focus:bg-white rounded-xl px-4 py-3.5 text-sm font-semibold outline-none transition-premium"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-xs font-bold text-gray-500 uppercase">Message</label>
                    <textarea
                      id="message"
                      rows="5"
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Hi, Olayiwola, I would like to build..."
                      className="w-full bg-gray-50 border border-gray-100 focus:border-blue-500 focus:bg-white rounded-xl px-4 py-3.5 text-sm font-semibold outline-none resize-none transition-premium"
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={formLoading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/10 hover:shadow-xl transition-premium inline-flex items-center justify-center cursor-pointer disabled:opacity-50"
                  >
                    {formLoading ? (
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <FaPaperPlane className="mr-2 text-sm" />
                        Send Message
                      </>
                    )}
                  </button>

                  {/* Feedback Messages */}
                  <AnimatePresence>
                    {formStatus === 'success' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="bg-emerald-50 border border-emerald-100 text-emerald-800 p-4 rounded-xl text-sm font-bold flex items-center space-x-2"
                      >
                        <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                        <span>Thank you! Your message has been sent successfully. Olayiwola will contact you soon.</span>
                      </motion.div>
                    )}
                    {formStatus === 'error' && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="bg-red-50 border border-red-100 text-red-800 p-4 rounded-xl text-sm font-bold flex items-center space-x-2"
                      >
                        <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                        <span>Please fill in all the required fields before submitting.</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xl font-display font-extrabold tracking-tight text-blue-400">Olayiwola Mujeeb.</span>
            <p className="text-xs text-gray-500 font-light">© {new Date().getFullYear()} Olayiwola Mujeeb. All rights reserved.</p>
          </div>

          <div className="flex items-center space-x-6 text-gray-400">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:text-white transition-premium" aria-label="GitHub">
              <FaGithub className="text-xl" />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition-premium" aria-label="LinkedIn">
              <FaLinkedin className="text-xl" />
            </a>
            <a href={`mailto:${personalInfo.email}`} className="hover:text-white transition-premium" aria-label="Email">
              <FaEnvelope className="text-xl" />
            </a>
            <a href={personalInfo.whatsappLink} target="_blank" rel="noreferrer" className="hover:text-white transition-premium" aria-label="WhatsApp">
              <FaWhatsapp className="text-xl" />
            </a>
          </div>
        </div>
      </footer>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="bg-white max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2.5 bg-gray-950/70 hover:bg-gray-950 text-white rounded-full transition-premium cursor-pointer"
                aria-label="Close details modal"
              >
                <FaTimes />
              </button>

              <div className="overflow-y-auto">
                <div className="relative aspect-video w-full bg-gray-100">
                  <img
                    src={projectImages[selectedProject.title] || "/images/placeholder.jpg"}
                    alt={selectedProject.title}
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute bottom-4 left-4 bg-gray-950/70 backdrop-blur-md px-3 py-1 rounded-lg">
                    <span className="text-[10px] font-bold text-gray-300">IMAGE PROMPT</span>
                  </div>
                </div>

                <div className="p-8 space-y-6">
                  {/* Title and stack */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.stack.map((tech, idx) => (
                        <span key={idx} className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-2xl font-display font-extrabold text-gray-900">{selectedProject.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed font-light">{selectedProject.description}</p>
                  </div>

                  {/* Features */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-gray-800 uppercase tracking-wide">Key Features Implemented</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedProject.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center space-x-2 text-sm text-gray-700 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5">
                          <FaCheck className="text-emerald-500 text-xs shrink-0" />
                          <span className="font-semibold">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Image Prompt Quote */}
                  <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-4 space-y-1.5">
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider block">Generated Image Concept</span>
                    <p className="text-xs text-blue-800 leading-relaxed font-light italic">
                      "{selectedProject.imagePrompt}"
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-gray-200">
                    <a
                      href={personalInfo.whatsappLink}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 inline-flex items-center justify-center py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-md transition-premium"
                    >
                      <FaWhatsapp className="mr-2 text-base" />
                      Inquire About Similar SaaS
                    </a>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-bold rounded-xl transition-premium cursor-pointer"
                    >
                      Close Details
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
