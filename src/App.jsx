import React, { useState, useEffect } from 'react';
import { Mail, Phone, Github, Linkedin, Code, Briefcase, GraduationCap, Award, Menu, X, ExternalLink, Download, ChevronDown, Sparkles } from 'lucide-react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['about', 'skills', 'experience', 'projects', 'education'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg shadow-blue-500/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">RP</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Rahul Panchal</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-1">
              {['about', 'skills', 'experience', 'projects', 'education'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`px-4 py-2 rounded-lg capitalize transition-all duration-300 ${
                    activeSection === section
                      ? 'bg-blue-500/20 text-blue-400'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {section}
                </button>
              ))}
              <a href="/Rahul_Panchal_Resume.jpg" download="Rahul_Panchal_Resume.jpg" className="ml-4 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 flex items-center gap-2">
                <Download size={18} />
                Resume
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900/98 backdrop-blur-md border-t border-white/10">
            <div className="px-4 py-4 space-y-2">
              {['about', 'skills', 'experience', 'projects', 'education'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`block w-full text-left px-4 py-3 rounded-lg capitalize transition ${
                    activeSection === section
                      ? 'bg-blue-500/20 text-blue-400'
                      : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  {section}
                </button>
              ))}
              <a href="/Rahul_Panchal_Resume.jpg" download="Rahul_Panchal_Resume.jpg" className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300">
                <Download size={18} />
                Download Resume
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-8 animate-fade-in">
            <Sparkles size={16} className="text-blue-400" />
            <span className="text-blue-400 text-sm">Available for opportunities</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in-up">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Rahul Panchal
            </span>
          </h1>
          
          <p className="text-2xl md:text-3xl text-slate-300 mb-4 animate-fade-in-up animation-delay-200">
            Full Stack Developer
          </p>
          
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-12 animate-fade-in-up animation-delay-400">
            Crafting elegant solutions with React, Node.js, and modern web technologies
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16 animate-fade-in-up animation-delay-600">
            <a href="tel:+919266124745" className="group flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-slate-300 hover:text-white transition-all duration-300">
              <Phone size={20} className="group-hover:scale-110 transition-transform" />
              <span>+91-9266124745</span>
            </a>
            <a href="mailto:rahulpanchal2807@gmail.com" className="group flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-slate-300 hover:text-white transition-all duration-300">
              <Mail size={20} className="group-hover:scale-110 transition-transform" />
              <span>rahulpanchal2807@gmail.com</span>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-slate-300 hover:text-white transition-all duration-300">
              <Linkedin size={20} className="group-hover:scale-110 transition-transform" />
              <span>LinkedIn</span>
              <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-slate-300 hover:text-white transition-all duration-300">
              <Github size={20} className="group-hover:scale-110 transition-transform" />
              <span>GitHub</span>
              <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>

          <div className="flex justify-center gap-4 animate-fade-in-up animation-delay-800">
            <button onClick={() => scrollToSection('projects')} className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-blue-500/50 hover:scale-105 transition-all duration-300">
              View My Work
            </button>
            <button onClick={() => scrollToSection('about')} className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-lg font-semibold hover:scale-105 transition-all duration-300">
              About Me
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-slate-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative py-32 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Main Description */}
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <Code size={24} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white">Professional Profile</h3>
              </div>
              
              <p className="text-lg text-slate-300 leading-relaxed mb-6">
                Results-driven Full Stack Developer with a proven track record in building scalable web applications 
                using modern technologies. Specialized in React.js, Node.js, and MongoDB with hands-on experience 
                in microfinance and e-commerce solutions.
              </p>
              
              <p className="text-base text-slate-400 leading-relaxed mb-6">
                Currently contributing to innovative fintech solutions at Shadval Pay, where I architect and develop 
                high-performance portals that streamline business operations and enhance user engagement.
              </p>

              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg text-sm font-medium">
                  Problem Solver
                </span>
                <span className="px-4 py-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-lg text-sm font-medium">
                  Team Player
                </span>
                <span className="px-4 py-2 bg-pink-500/10 border border-pink-500/20 text-pink-400 rounded-lg text-sm font-medium">
                  Fast Learner
                </span>
              </div>
            </div>

            {/* What I Do */}
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-blue-500/30 transition-all duration-300 group">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <span className="text-2xl">💻</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">Full Stack Development</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Building end-to-end web applications with React, Node.js, Express, and MongoDB. 
                      Focus on clean architecture and scalable solutions.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-300 group">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <span className="text-2xl">🎨</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">UI/UX Implementation</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Creating responsive, user-friendly interfaces with modern design principles. 
                      Expertise in Tailwind CSS and component-based architecture.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-green-500/30 transition-all duration-300 group">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <span className="text-2xl">⚡</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-white mb-2">API Development & Integration</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Designing and implementing RESTful APIs with optimal performance. 
                      Experience with Supabase, database management, and third-party integrations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="group text-center p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-white/10 rounded-2xl hover:border-blue-500/30 transition-all duration-300 hover:scale-105">
              <div className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">3+</div>
              <div className="text-slate-400 text-sm font-medium">Years Experience</div>
            </div>
            <div className="group text-center p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-white/10 rounded-2xl hover:border-purple-500/30 transition-all duration-300 hover:scale-105">
              <div className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">10+</div>
              <div className="text-slate-400 text-sm font-medium">Projects Completed</div>
            </div>
            <div className="group text-center p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-white/10 rounded-2xl hover:border-pink-500/30 transition-all duration-300 hover:scale-105">
              <div className="text-5xl font-bold bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent mb-2">4</div>
              <div className="text-slate-400 text-sm font-medium">Certifications</div>
            </div>
            <div className="group text-center p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-white/10 rounded-2xl hover:border-green-500/30 transition-all duration-300 hover:scale-105">
              <div className="text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">30%</div>
              <div className="text-slate-400 text-sm font-medium">Performance Boost</div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative py-32 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Code className="text-blue-400" size={40} />
              <h2 className="text-5xl font-bold">
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Skills & Technologies
                </span>
              </h2>
            </div>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { category: 'Languages', skills: ['JavaScript', 'Python'], icon: '💻', color: 'from-blue-500 to-cyan-500' },
              { category: 'Frontend', skills: ['React.js', 'Tailwind CSS', 'HTML & CSS'], icon: '🎨', color: 'from-purple-500 to-pink-500' },
              { category: 'Backend', skills: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs'], icon: '⚙️', color: 'from-green-500 to-emerald-500' },
              { category: 'Tools', skills: ['Git & GitHub', 'Postman', 'VS Code', 'Google Analytics'], icon: '🛠️', color: 'from-orange-500 to-red-500' }
            ].map((group, idx) => (
              <div key={idx} className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:border-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className={`text-4xl p-3 bg-gradient-to-br ${group.color} rounded-xl`}>
                    {group.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill, i) => (
                    <span key={i} className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-110 hover:text-white">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="relative py-32 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Briefcase className="text-blue-400" size={40} />
              <h2 className="text-5xl font-bold">
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Work Experience
                </span>
              </h2>
            </div>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
              Building innovative solutions and delivering impactful results across fintech and enterprise applications
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line with Glow Effect */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 rounded-full shadow-[0_0_20px] shadow-blue-500/50"></div>
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-blue-400 via-purple-400 to-pink-400 rounded-full animate-pulse"></div>

            <div className="space-y-12">
              <ExperienceCard
                title="Web Developer"
                company="Shadval Pay"
                period="09/2025 - Present"
                location="Remote"
                type="Full-time"
                color="from-blue-500 to-cyan-500"
                position="right"
                points={[
                  {
                    text: 'Architected and developed a comprehensive microfinance associate portal using React, Node.js, and Express, enabling 500+ associates to efficiently manage customer data and loan records',
                    icon: '🚀'
                  },
                  {
                    text: 'Integrated Supabase for real-time data synchronization, achieving seamless data flow and 40% improvement in system interoperability',
                    icon: '⚡'
                  },
                  {
                    text: 'Collaborated with cross-functional teams of 8+ members to deliver a responsive, user-friendly interface that reduced processing time by 35%',
                    icon: '👥'
                  },
                  {
                    text: 'Implemented robust authentication and authorization systems ensuring data security and compliance with financial regulations',
                    icon: '🔒'
                  }
                ]}
                technologies={['React.js', 'Node.js', 'Express', 'Supabase', 'REST APIs']}
              />

              <ExperienceCard
                title="Full Stack Developer Intern"
                company="Cognify"
                period="01/2025 - 04/2025"
                location="Remote"
                type="Internship"
                color="from-purple-500 to-pink-500"
                position="left"
                points={[
                  {
                    text: 'Designed and implemented responsive user interfaces using React, enhancing overall functionality and improving user engagement by 25%',
                    icon: '🎨'
                  },
                  {
                    text: 'Developed scalable backend systems in Node.js with Express framework, supporting 1000+ concurrent users with 99.9% uptime',
                    icon: '⚙️'
                  },
                  {
                    text: 'Conducted comprehensive API testing using Postman, ensuring 100% reliability and optimal responsiveness of services',
                    icon: '✅'
                  },
                  {
                    text: 'Optimized database queries and implemented caching strategies, reducing API response time by 45%',
                    icon: '📊'
                  }
                ]}
                technologies={['React.js', 'Node.js', 'MongoDB', 'Postman', 'Git']}
              />

              <ExperienceCard
                title="Full Stack Intern"
                company="People IT Services"
                period="09/2024 - 10/2024"
                location="Remote"
                type="Internship"
                color="from-pink-500 to-rose-500"
                position="right"
                points={[
                  {
                    text: 'Supported React and Node.js projects through efficient debugging, resolving 50+ critical bugs and improving code quality',
                    icon: '🐛'
                  },
                  {
                    text: 'Managed NoSQL databases (MongoDB), optimizing data structures and queries for better performance',
                    icon: '💾'
                  },
                  {
                    text: 'Collaborated with senior developers to implement best practices in code review and version control',
                    icon: '📝'
                  },
                  {
                    text: 'Contributed to documentation and knowledge base, improving team onboarding efficiency by 30%',
                    icon: '📚'
                  }
                ]}
                technologies={['React.js', 'Node.js', 'MongoDB', 'NoSQL', 'Debugging']}
              />
            </div>
          </div>

          {/* Key Achievements Summary with Premium Design */}
          <div className="mt-20 grid md:grid-cols-3 gap-8">
            <div className="group relative bg-gradient-to-br from-slate-800/70 to-slate-900/70 backdrop-blur-xl border border-blue-500/30 rounded-3xl p-8 text-center hover:border-blue-500/60 transition-all duration-500 hover:scale-105 hover:shadow-[0_20px_60px_-15px] hover:shadow-blue-500/50 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
              <div className="relative z-10">
                <div className="text-6xl mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">🎯</div>
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform duration-300">500+</div>
                <div className="text-slate-300 text-sm font-semibold uppercase tracking-wider">Users Impacted</div>
              </div>
            </div>
            
            <div className="group relative bg-gradient-to-br from-slate-800/70 to-slate-900/70 backdrop-blur-xl border border-purple-500/30 rounded-3xl p-8 text-center hover:border-purple-500/60 transition-all duration-500 hover:scale-105 hover:shadow-[0_20px_60px_-15px] hover:shadow-purple-500/50 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
              <div className="relative z-10">
                <div className="text-6xl mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">⚡</div>
                <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform duration-300">45%</div>
                <div className="text-slate-300 text-sm font-semibold uppercase tracking-wider">Performance Boost</div>
              </div>
            </div>
            
            <div className="group relative bg-gradient-to-br from-slate-800/70 to-slate-900/70 backdrop-blur-xl border border-pink-500/30 rounded-3xl p-8 text-center hover:border-pink-500/60 transition-all duration-500 hover:scale-105 hover:shadow-[0_20px_60px_-15px] hover:shadow-pink-500/50 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-rose-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
              <div className="relative z-10">
                <div className="text-6xl mb-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-500">🚀</div>
                <div className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform duration-300">99.9%</div>
                <div className="text-slate-300 text-sm font-semibold uppercase tracking-wider">System Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-32 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Featured Projects
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <ProjectCard
              title="Book Store Application"
              description="Full CRUD functionality with authentication, REST API integration improving response time by 30%"
              tech={['React', 'Node.js', 'MongoDB', 'REST APIs']}
            />
            <ProjectCard
              title="Product Store Application"
              description="Complete e-commerce solution with GitHub version control and Node.js/React deployment"
              tech={['React', 'Node.js', 'Express', 'GitHub']}
            />
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="relative py-32 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <GraduationCap className="text-blue-400" size={40} />
              <h2 className="text-5xl font-bold">
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Education
                </span>
              </h2>
            </div>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          </div>
          <div className="space-y-6">
            <EducationCard
              degree="Master of Computer Applications"
              institution="IGNOU | Noida"
              period="Expected in 12/2026"
            />
            <EducationCard
              degree="Bachelor of Computer Applications"
              institution="Guru Gobind Singh Indraprastha University | Janakpuri"
              period="2021-2024"
            />
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="relative py-32 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Award className="text-blue-400" size={40} />
              <h2 className="text-5xl font-bold">
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Certifications
                </span>
              </h2>
            </div>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto rounded-full"></div>
          </div>
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-white/10 p-8 md:p-12 rounded-2xl shadow-2xl">
            <div className="grid md:grid-cols-2 gap-4">
              {[
                'Web Development Training - Internshala',
                'Google Analytics Individual Qualification - Great Learning',
                'Step into RPA - UiPath',
                'SQL - Simplilearn'
              ].map((cert, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 transition-all duration-300 hover:scale-105">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">✓</span>
                  </div>
                  <span className="text-slate-300">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-slate-950 border-t border-white/10 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            {/* Brand Section */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-2xl">RP</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Rahul Panchal</h3>
                  <p className="text-slate-400 text-sm">Full Stack Developer</p>
                </div>
              </div>
              <p className="text-slate-400 leading-relaxed mb-6 max-w-md">
                Passionate about creating elegant solutions with modern web technologies. 
                Let's build something amazing together.
              </p>
              <div className="flex gap-3">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="group w-11 h-11 bg-white/5 hover:bg-gradient-to-br hover:from-blue-500 hover:to-purple-600 border border-white/10 hover:border-transparent rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 hover:scale-110">
                  <Github size={20} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="group w-11 h-11 bg-white/5 hover:bg-gradient-to-br hover:from-blue-500 hover:to-purple-600 border border-white/10 hover:border-transparent rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 hover:scale-110">
                  <Linkedin size={20} />
                </a>
                <a href="mailto:rahulpanchal2807@gmail.com" className="group w-11 h-11 bg-white/5 hover:bg-gradient-to-br hover:from-blue-500 hover:to-purple-600 border border-white/10 hover:border-transparent rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 hover:scale-110">
                  <Mail size={20} />
                </a>
                <a href="tel:+919266124745" className="group w-11 h-11 bg-white/5 hover:bg-gradient-to-br hover:from-blue-500 hover:to-purple-600 border border-white/10 hover:border-transparent rounded-lg flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 hover:scale-110">
                  <Phone size={20} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-white font-semibold mb-4 text-lg">Quick Links</h4>
              <ul className="space-y-3">
                {['about', 'skills', 'experience', 'projects', 'education'].map((section) => (
                  <li key={section}>
                    <button
                      onClick={() => scrollToSection(section)}
                      className="text-slate-400 hover:text-blue-400 transition-colors capitalize text-sm hover:translate-x-1 inline-block duration-300"
                    >
                      {section}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-white font-semibold mb-4 text-lg">Get In Touch</h4>
              <ul className="space-y-3">
                <li>
                  <a href="mailto:rahulpanchal2807@gmail.com" className="text-slate-400 hover:text-blue-400 transition-colors text-sm flex items-start gap-2 group">
                    <Mail size={16} className="mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <span className="break-all">rahulpanchal2807@gmail.com</span>
                  </a>
                </li>
                <li>
                  <a href="tel:+919266124745" className="text-slate-400 hover:text-blue-400 transition-colors text-sm flex items-center gap-2 group">
                    <Phone size={16} className="flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <span>+91-9266124745</span>
                  </a>
                </li>
                <li className="pt-2">
                  <a href="/Rahul_Panchal_Resume.jpg" download="Rahul_Panchal_Resume.jpg" className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105 flex items-center gap-2">
                    <Download size={16} />
                    Download CV
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-slate-400 text-sm text-center md:text-left">
                &copy; 2026 Rahul Panchal. All rights reserved. Built with React & Tailwind CSS
              </p>
              <div className="flex gap-6 text-sm">
                <button className="text-slate-400 hover:text-blue-400 transition-colors">
                  Privacy Policy
                </button>
                <button className="text-slate-400 hover:text-blue-400 transition-colors">
                  Terms of Service
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"></div>
      </footer>
    </div>
  );
}

function ExperienceCard({ title, company, period, location, type, color, position, points, technologies }) {
  return (
    <div className={`relative ${position === 'left' ? 'md:pr-1/2' : 'md:pl-1/2'}`}>
      <div className={`md:w-1/2 ${position === 'right' ? 'md:ml-auto' : ''}`}>
        <div className="group relative bg-gradient-to-br from-slate-800/70 to-slate-900/70 backdrop-blur-xl border border-white/20 rounded-3xl p-8 hover:border-white/40 transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_20px_80px_-15px] hover:shadow-blue-500/30 overflow-hidden">
          {/* Animated Background Gradient */}
          <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`}></div>
          
          {/* Animated Corner Accent */}
          <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${color} opacity-20 blur-3xl group-hover:scale-150 group-hover:opacity-30 transition-all duration-700 rounded-full`}></div>
          
          {/* Gradient Accent Bar with Glow */}
          <div className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${color} rounded-l-3xl shadow-[0_0_20px] shadow-blue-500/50 group-hover:w-3 transition-all duration-300`}></div>
          
          {/* Timeline Dot with Pulse Effect */}
          <div className="hidden md:block absolute top-8 -translate-y-1/2" style={{ [position === 'right' ? 'left' : 'right']: '-3.5rem' }}>
            <div className="relative">
              <div className={`absolute inset-0 w-6 h-6 bg-gradient-to-br ${color} rounded-full animate-ping opacity-75`}></div>
              <div className={`relative w-6 h-6 bg-gradient-to-br ${color} rounded-full border-4 border-slate-900 shadow-lg shadow-blue-500/50 group-hover:scale-150 group-hover:rotate-180 transition-all duration-500`}></div>
            </div>
          </div>

          {/* Content Container */}
          <div className="relative z-10">
            {/* Header */}
            <div className="mb-6">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-blue-200 group-hover:bg-clip-text transition-all duration-300">
                    {title}
                  </h3>
                  <p className={`text-lg md:text-xl font-bold bg-gradient-to-r ${color} bg-clip-text text-transparent group-hover:scale-105 inline-block transition-transform duration-300`}>
                    {company}
                  </p>
                </div>
                <div className="text-right">
                  <div className={`text-slate-300 text-sm px-4 py-2 bg-gradient-to-r ${color} bg-opacity-20 rounded-xl border border-white/20 inline-block font-semibold shadow-lg group-hover:shadow-xl group-hover:scale-105 transition-all duration-300`}>
                    {period}
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3 mb-4">
                <span className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 text-slate-300 rounded-xl text-xs font-medium flex items-center gap-2 hover:bg-white/20 transition-all duration-300 hover:scale-105 shadow-lg">
                  <span className="text-base">📍</span>
                  {location}
                </span>
                <span className={`px-4 py-2 bg-gradient-to-r ${color} border border-white/30 text-white rounded-xl text-xs font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300`}>
                  {type}
                </span>
              </div>
            </div>

            {/* Responsibilities with Enhanced Styling */}
            <div className="space-y-4 mb-6">
              {points.map((point, idx) => (
                <div key={idx} className="flex items-start gap-4 group/item p-3 rounded-xl hover:bg-white/5 transition-all duration-300">
                  <div className={`w-10 h-10 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center flex-shrink-0 text-xl shadow-lg group-hover/item:scale-125 group-hover/item:rotate-12 transition-all duration-300`}>
                    {point.icon}
                  </div>
                  <p className="text-slate-300 leading-relaxed text-sm md:text-base pt-1.5 group-hover/item:text-white transition-colors duration-300">
                    {point.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Technologies with Premium Styling */}
            <div className="pt-6 border-t border-white/20">
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-1 h-4 bg-gradient-to-b ${color} rounded-full`}></div>
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Tech Stack</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {technologies.map((tech, idx) => (
                  <span key={idx} className={`px-4 py-2 bg-white/5 hover:bg-gradient-to-r hover:${color} border border-white/20 hover:border-white/40 text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition-all duration-300 hover:scale-110 hover:shadow-lg cursor-pointer backdrop-blur-sm`}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ title, description, tech }) {
  return (
    <div className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:border-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-2xl font-bold text-white">{title}</h3>
          <ExternalLink size={20} className="text-slate-400 group-hover:text-blue-400 transition-colors" />
        </div>
        
        <p className="text-slate-300 mb-6 leading-relaxed">{description}</p>
        
        <div className="flex flex-wrap gap-2">
          {tech.map((t, idx) => (
            <span key={idx} className="px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 rounded-lg text-sm font-medium transition-all duration-300">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function EducationCard({ degree, institution, period }) {
  return (
    <div className="group bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:border-white/20 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
          <GraduationCap size={24} className="text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-white mb-2">{degree}</h3>
          <p className="text-blue-400 font-semibold mb-2">{institution}</p>
          <p className="text-slate-400 text-sm px-3 py-1 bg-white/5 rounded-lg border border-white/10 inline-block">{period}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
