import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  ExternalLink, 
  Code2, 
  Terminal, 
  Database, 
  Cpu, 
  Briefcase, 
  GraduationCap, 
  Award,
  ChevronRight
} from 'lucide-react';

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const App = () => {
  const [activeSection, setActiveSection] = useState('home');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="min-h-screen bg-[#030712] text-slate-200 selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Scroll Progress Bar */}
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-indigo-500 origin-left z-50" style={{ scaleX }} />

      {/* Floating Navbar */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-4xl">
        <motion.div 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-full px-6 py-3 flex justify-between items-center shadow-2xl"
        >
          <div className="text-xl font-bold bg-linear-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            GP.
          </div>
          <ul className="hidden md:flex space-x-8 text-sm font-medium">
            {['About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="hover:text-indigo-400 transition-colors uppercase tracking-widest">
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" title="Available for hire" />
        </motion.div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated Background Blobs */}
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-indigo-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 mb-6 rounded-full border border-slate-800 bg-slate-900/50 text-indigo-400 text-xs font-bold tracking-[0.2em] uppercase"
          >
            Junior Web Developer
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black mb-6 tracking-tighter"
          >
            Gokul <span className="text-slate-500">P</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Crafting digital experiences in Thanjavur. Specialized in building 
            <span className="text-white"> robust web applications</span> with the MERN stack and modern UI/UX principles.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <a href="mailto:gokul042000@gmail.com" className="group flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 shadow-xl shadow-indigo-500/20">
              <Mail size={18} />
              Hire Me
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <div className="flex gap-2">
              <a href="https://linkedin.com/in/gokul-p-5454461a2" target="_blank" className="p-4 rounded-2xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="https://github.com/Gokul488" className="p-4 rounded-2xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800 transition-colors">
                <Github size={20} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About / Profile */}
      <section id="about" className="py-24 relative bg-slate-950/50">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div 
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="p-8 md:p-12 rounded-4xl border border-slate-800 bg-linear-to-b from-slate-900/50 to-transparent"
          >
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <span className="h-8 w-1 bg-indigo-500 rounded-full" />
              Profile
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed italic">
              "Enthusiastic and detail-oriented Web Developer skilled in HTML, CSS, JavaScript, React, Node.js, and MySQL,
              with hands-on experience in designing and developing responsive, user-friendly websites and web applications. Adept at building interactive UIs,
              implementing secure back-end services, and integrating databases for efficient data management. Passionate about delivering clean, maintainable code
              and continuously learning emerging web technologies. Seeking to contribute technical expertise and creativity
              to dynamic roles in web development, where I can build impactful digital solutions and grow as a professional."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Skills Section - Bento Grid Style */}
      <section id="skills" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-16 text-center italic">Technical <span className="text-indigo-500">Stack</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: 'React', icon: <Code2 className="text-cyan-400" />, desc: 'Frontend Framework' },
              { name: 'Node.js', icon: <Terminal className="text-green-400" />, desc: 'Backend Logic' },
              { name: 'MySQL', icon: <Database className="text-blue-400" />, desc: 'Data Management' },
              { name: 'Tailwind', icon: <Cpu className="text-indigo-400" />, desc: 'Modern Styling' },
              { name: 'JavaScript', icon: <Code2 className="text-yellow-400" />, desc: 'Core Language' },
              { name: 'Express.js', icon: <Terminal className="text-slate-300" />, desc: 'API Design' },
              { name: 'Git & Github', icon: <Github className="text-purple-400" />, desc: 'Version Control' },
              { name: 'HTML/CSS', icon: <Code2 className="text-orange-400" />, desc: 'Web Foundations' },
            ].map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -5, backgroundColor: 'rgba(30, 41, 59, 0.8)' }}
                className="p-6 rounded-3xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm"
              >
                <div className="mb-4">{skill.icon}</div>
                <h3 className="font-bold text-lg mb-1">{skill.name}</h3>
                <p className="text-xs text-slate-500 uppercase tracking-tighter">{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-slate-950/50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-16 flex items-center gap-4">
            <Briefcase className="text-indigo-500" />
            Experience
          </h2>
          <div className="space-y-12">
            {[
              {
                title: 'Junior Web Developer',
                company: 'BrainBox Innovations Pte Ltd',
                date: '05/2024 – Present',
                desc: 'Specialized in MERN stack development, focusing on high-performance React applications and robust Node.js backends.'
              },
              {
                title: 'Junior Processor',
                company: 'SourceHOV India Private Limited',
                date: '11/2023 – 04/2024',
                desc: 'Managed HIPAA-compliant data processing with 100% accuracy in a fast-paced environment.'
              },
              {
                title: 'Internship Trainee',
                company: 'Mindtree',
                date: '03/2022 – 06/2022',
                desc: 'Gained foundational enterprise experience in .NET development and C#.'
              }
            ].map((exp, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative pl-8 border-l-2 border-slate-800"
              >
                <div className="absolute w-4 h-4 bg-indigo-500 rounded-full -left-2.25 top-1 shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
                <span className="text-sm font-bold text-indigo-400 uppercase tracking-widest">{exp.date}</span>
                <h3 className="text-2xl font-bold mt-1">{exp.title}</h3>
                <p className="text-slate-400 font-medium mb-4">{exp.company}</p>
                <p className="text-slate-500 leading-relaxed max-w-2xl">{exp.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-4xl font-bold italic underline decoration-indigo-500 underline-offset-8">Featured Projects</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'NativeNest',
                tag: 'Real Estate SaaS',
                desc: 'NativeNest is a full-stack real estate web application built using React.js, Node.js, Express.js, and MySQL. It supports role-based authentication, enabling property listing management and event creation. Buyers can explore properties and register for real estate events. The application is deployed on Render, with the MySQL database hosted on Aiven.',
                tech: ['React', 'TailwindCSS', 'Node.js', 'MySQL', 'Render', 'Aiven']
              },
              {
                title: 'Uyir Organics',
                tag: 'E-Commerce',
                desc: 'Developed an e-commerce website for Uyir Organics with product listing, cart, and secure payment integration, built using HTML, CSS, JavaScript,Node.js, and MySQL for smooth online shopping. Implemented multiple login roles including store admin, warehouse admin, and user accounts, each with role-specific pages and functionalities for efficient management and personalized user experience.',
                tech: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'Node.js']
              },
              {
                title: 'Annai Printers',
                tag: 'Freelance Service',
                desc: 'Developed and deployed a customized print-ordering website for a Xerox shop as a freelance project, featuring OTP verification (Twilio), secure payment integration, and a seamless ordering system. Built using HTML, CSS, JavaScript, Node.js, and MySQL, and hosted on Hostinger.',
                tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Hostinger', 'MySQL']
              }
            ].map((project, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="group relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-900/40 p-1"
              >
                <div className="aspect-video bg-slate-800 rounded-2xl mb-6 overflow-hidden relative">
                   <div className="absolute inset-0 bg-linear-to-br from-indigo-500/20 to-cyan-500/20 group-hover:opacity-100 transition-opacity" />
                   <div className="flex items-center justify-center h-full text-slate-700 font-black text-4xl italic">0{i+1}</div>
                </div>
                <div className="p-4 pt-0">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400">{project.tag}</span>
                  <h3 className="text-xl font-bold mt-1 mb-3">{project.title}</h3>
                  <p className="text-slate-500 text-sm mb-6 leading-relaxed">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] px-2 py-1 rounded-md bg-slate-800 text-slate-300 font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto rounded-[3rem] bg-indigo-600 p-12 md:p-20 overflow-hidden relative shadow-2xl shadow-indigo-500/20">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
          
          <div className="relative z-10 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tighter italic">Let's build something <br/>extraordinary.</h2>
            <p className="text-indigo-100 text-lg mb-10 max-w-md">Currently looking for new opportunities in Tamil Nadu or remote roles.</p>
            
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <a href="mailto:gokul042000@gmail.com" className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-bold shadow-xl flex items-center gap-2 hover:scale-105 transition-transform">
                <Mail size={18} /> gokul042000@gmail.com
              </a>
              <div className="flex gap-6">
                <a href="tel:9442714693" className="text-white/80 hover:text-white flex items-center gap-2 font-medium">
                  <Phone size={18} /> +91 9442714693
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-900 text-center text-slate-600 text-sm">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-bold text-slate-400 italic">GOKUL P / 2026</div>
          <div className="flex gap-8 uppercase tracking-widest text-[10px] font-bold">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#skills" className="hover:text-white transition-colors">Stack</a>
          </div>
          <p>© Built with React & Framer Motion.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;