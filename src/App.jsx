import React, { useState } from 'react';
import { Menu, X, Github, Linkedin, Mail, ExternalLink, Code, Briefcase, User, MessageSquare } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');

  const projects = [
    {
      title: " gestion projet/membre",
      description: "Plateforme complète pour gestion de membre , suivr et gestion des projet",
      tech: ["React", "SpringBoot", "Mysql"],
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=300&fit=crop",
      github: "https://github.com/farahsaadi/projet_soa",
      demo: ""
    },
    {
      title: "Platforme-EduNO",
      description: "Site E-commerce pour changer , don , vent de produit scolaire ",
      tech: ["Angular", "Node-js", "Mysql"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop",
      github: "https://github.com/farahsaadi/platforme-EduNo",
      demo: ""
    },
    
    {
      title: "Site  gestion de formation",
      description: "Site web  pir reseve un formation et publie un formation",
      tech: ["Samfuny", "boostrap", "Mysql"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
      github: "https://github.com/farahsaadi/gestion_formation.git",
      demo: ""
    },
    
  ];

  const experiences = [
    {
      title: "Stage societe lumiére logistique ",
      company: "Stage",
      period: "2024 - Présent",
      description: "Développement un site web complètes pour gestion de stock"
    },
    {
      title: " Poste Tunisienne ",
      company: "Employe",
      period: "2024/2025 - Présent",
      description: " Gestion du service client et des tâches sous pression, avec un fort accent sur la gestion du stress et du temps.."
    },

    
  ];

  const education = [
    {
      degree: "Licence en Développement Web",
      school: "ISET SOUSSE,ISET Nabeul",
      period: "2023 - 2024/2024----2026",
      description: "Formation spécialisée en développement web et multimedia"
    }
  ];

  const skills = [
    { category: "Frontend", items: ["React", "JavaScript", "TypeScript", "angular", "HTML5/CSS3"] },
    { category: "Backend", items: ["Node.js", "Express", "samfuny", "API REST"] },
     { category: "Base de donner", items: ["SQL", "MySql", "oracl"] },
    { category: "Outils", items: ["Git", "photoshop/ illustrator", "Figma",""] }
  ];

  const scrollToSection = (section) => {
    setActiveSection(section);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-purple-500/20">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Farah - Portfolio
            </h1>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8">
              {['accueil', 'à propos', 'projets', 'compétences', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize hover:text-purple-400 transition-colors ${
                    activeSection === item ? 'text-purple-400' : ''
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 flex flex-col gap-4">
              {['accueil', 'à propos', 'projets', 'compétences', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="capitalize text-left hover:text-purple-400 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-6xl">
            👩‍💻
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            Bonjour, je suis <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Farah</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Développeuse Full Stack passionnée par la création d'expériences web modernes et performantes. Spécialisée en développement avec React, Node.js et technologies modernes.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="bg-purple-600 hover:bg-purple-700 px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105">
              Voir mes projets
            </button>
            <button className="border border-purple-400 hover:bg-purple-400/10 px-8 py-3 rounded-lg font-semibold transition-all">
              Me contacter
            </button>
          </div>
          <div className="flex gap-6 justify-center mt-8">
            <a href="https://github.com/farahsaadi" className="hover:text-purple-400 transition-colors">
              <Github size={28} />
            </a>
            <a href="" className="hover:text-purple-400 transition-colors">
              <Linkedin size={28} />
            </a>
           
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold mb-12 text-center">
            À <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Propos</span>
          </h3>
          
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="bg-slate-800/50 rounded-xl p-8 border border-purple-500/20">
              <div className="flex items-center gap-3 mb-6">
                <User className="text-purple-400" size={32} />
                <h4 className="text-2xl font-bold">Qui suis-je ?</h4>
              </div>
              <p className="text-gray-300 leading-relaxed mb-4">
                Développeuse Full Stack passionnée par les technologies web modernes. J'aime créer des applications performantes et intuitives qui résolvent des problèmes réels.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Mon approche combine créativité, rigueur technique et souci du détail pour livrer des solutions de qualité.
              </p>
            </div>

            <div className="bg-slate-800/50 rounded-xl p-8 border border-purple-500/20">
              <div className="flex items-center gap-3 mb-6">
                <Mail className="text-purple-400" size={32} />
                <h4 className="text-2xl font-bold">Contact</h4>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                    <Mail className="text-purple-400" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="text-white">farahsaadi758@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                    <MessageSquare className="text-purple-400" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Téléphone</p>
                    <p className="text-white">+216 27 843 930</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                    <User className="text-purple-400" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Localisation</p>
                    <p className="text-white">Nabeul, Tunisie</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="mb-16">
            <h4 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                🎓
              </div>
              Formation
            </h4>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="bg-slate-800/50 rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-3">
                    <div>
                      <h5 className="text-xl font-bold text-purple-400">{edu.degree}</h5>
                      <p className="text-lg text-white">{edu.school}</p>
                    </div>
                    <span className="bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full text-sm font-semibold">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-gray-400">{edu.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h4 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Briefcase className="text-purple-400" size={24} />
              </div>
              Expérience
            </h4>
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <div key={index} className="bg-slate-800/50 rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-3">
                    <div>
                      <h5 className="text-xl font-bold text-purple-400">{exp.title}</h5>
                      <p className="text-lg text-white">{exp.company}</p>
                    </div>
                    <span className="bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full text-sm font-semibold">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-gray-400">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold mb-12 text-center">
            Mes <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Projets</span>
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-slate-800/50 rounded-xl overflow-hidden border border-purple-500/20 hover:border-purple-500/40 transition-all transform hover:scale-105"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h4 className="text-xl font-bold mb-2">{project.title}</h4>
                  <p className="text-gray-400 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a 
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      <Code size={18} />
                      Code
                    </a>
                    <a 
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      <ExternalLink size={18} />
                      Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold mb-12 text-center">
            Mes <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Compétences</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {skills.map((skillGroup, index) => (
              <div
                key={index}
                className="bg-slate-800/50 rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all"
              >
                <h4 className="text-2xl font-bold mb-4 text-purple-400">{skillGroup.category}</h4>
                <ul className="space-y-2">
                  {skillGroup.items.map((skill, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="text-4xl font-bold mb-6">
            Travaillons <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Ensemble</span>
          </h3>
          <p className="text-gray-400 mb-8">
            Je suis toujours ouvert à de nouveaux projets et opportunités. N'hésitez pas à me contacter !
          </p>
          <div className="bg-slate-800/50 rounded-xl p-8 border border-purple-500/20">
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Votre nom"
                className="w-full bg-slate-900 border border-purple-500/20 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500"
              />
              <input
                type="email"
                placeholder="Votre email"
                className="w-full bg-slate-900 border border-purple-500/20 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500"
              />
              <textarea
                placeholder="Votre message"
                rows="4"
                className="w-full bg-slate-900 border border-purple-500/20 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500"
              ></textarea>
              <button 
                onClick={() => alert('Message envoyé !')}
                className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
              >
                Envoyer le message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-purple-500/20">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>© 2024 Farah - Développeuse Full Stack. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  );
}