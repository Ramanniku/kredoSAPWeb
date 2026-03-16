import React, { useEffect, useState, useCallback } from "react";
import Navbar from "../Utility/Navbar";
import DashboardFooter from "../Utility/Footer";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faChevronRight,
  faUsers,
  faLightbulb,
  faRocket,
  faChartLine,
  faAward,
  faHandshake,
  faStar,
  faQuoteLeft,
  faBuilding,
  faGlobe,
  faTrophy,
  faUserTie,
  faHeart,
  faPlayCircle,
  
  
} from "@fortawesome/free-solid-svg-icons";
import { faLinkedinIn, faYoutube as faYoutubeBrand } from "@fortawesome/free-brands-svg-icons";

// Import your images
import img from "../assets/343455.jpg";
import iso from "../assets/373914.jpg";
import company from "../assets/keva.png";
import sapLogo from "../assets/SAP.png";  
import vernaSoft from "../assets/verna.png";  
import digifintax from "../assets/DIGIFIN.jpg";
import keva from "../assets/keva.png";
import ceoImage  from "../assets/373914.jpg";
import ctoImage   from "../assets/373914.jpg";
import hrHeadImage   from "../assetS/373914.jpg";
import egyptDinner from "../assets/373914.jpg";
import annualRetreat from "../assets/373914.jpg";
import harshal from "../assets/373914.jpg";
import sidd from "../assets/373914.jpg";
import sidd23 from "../assets/121574.jpg";
import siddBG23 from "../assets/144586.jpg";

const navItems = [
  { id: "why", label: "Why KredoTech?" },
  { id: "founder", label: "Founder & CEO" },
  { id: "leadership", label: "Leadership" },
  { id: "people", label: "Our People" },
  { id: "leaders", label: "Leadership Events" },
  { id: "life", label: "Life at Kredo" },
  { id: "partners", label: "Partners" },
];

function AboutUS() {
  const [activeId, setActiveId] = useState("why");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0.1
      }
    );

    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = useCallback((id) => {
    setActiveId(id);
    const element = document.getElementById(id);
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
          inline: "nearest"
        });
      }, 50);
    }
  }, []);

  return (
    <div className="bg-gray-900 text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900"></div>
        
        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(to right, #3b82f6 1px, transparent 1px),
                            linear-gradient(to bottom, #3b82f6 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <span className="inline-flex items-center px-4 py-2 bg-blue-600/20 border border-blue-400/40 rounded-full text-sm text-blue-300">
                ABOUT KREDO TECH
              </span>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Where technology leaders
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  build the future
                </span>
              </h1>
              
              <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
                KredoTech helps enterprises scale with SAP, full-stack, and strategic IT talent.
                We're more than a consulting firm – we're your innovation partners.
              </p>
              
              {/* Stats */}
              {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
                {[
                  { number: "480+", label: "Projects", suffix: "Completed" },
                  { number: "250+", label: "Global", suffix: "Clients" },
                  { number: "15+", label: "Years", suffix: "Experience" },
                  { number: "99%", label: "Client", suffix: "Satisfaction" }
                ].map((stat, index) => (
                  <div key={index} className="text-center p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
                    <div className="text-2xl font-bold text-white mb-1">{stat.number}</div>
                    <div className="text-sm text-gray-400">
                      {stat.label} <span className="text-blue-300">{stat.suffix}</span>
                    </div>
                  </div>
                ))}
              </div> */}
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-900/30 to-purple-900/20 rounded-3xl p-8 border border-white/10 backdrop-blur-sm">
                <h3 className="text-xl font-semibold text-white mb-6">Our Core Values</h3>
                <div className="space-y-4">
                  {[
                    { icon: faLightbulb, text: "Innovation First", color: "text-yellow-400" },
                    { icon: faHandshake, text: "Client Partnership", color: "text-green-400" },
                    { icon: faRocket, text: "Excellence in Delivery", color: "text-cyan-400" },
                    { icon: faUsers, text: "Team Collaboration", color: "text-purple-400" }
                  ].map((value, i) => (
                    <div key={i} className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center ${value.color}`}>
                        <FontAwesomeIcon icon={value.icon} />
                      </div>
                      <span className="text-gray-200">{value.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation and Content */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-12 gap-16">
        {/* Mobile Navigation */}
        <div className="col-span-12 md:hidden mb-8">
          <div className="flex overflow-x-auto space-x-4 pb-4 scrollbar-hide">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`
                    whitespace-nowrap px-4 py-2 rounded-full border
                    transition-all duration-300
                    ${isActive 
                      ? "bg-blue-600 text-white border-blue-600" 
                      : "bg-white/10 text-gray-300 border-white/20 hover:bg-white/20"
                    }
                  `}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Left Sticky Navigation */}
        <aside className="col-span-12 md:col-span-2 hidden md:block">
          <div className="sticky top-28 flex">
            {/* Vertical Line */}
            <div className="relative mr-6">
              <div className="w-[2px] h-full bg-gray-700" />
              {/* <span
                className="absolute left-1/2 -translate-x-1/2 w-3 h-3 bg-blue-500 rounded-full transition-all duration-300"
                style={{
                  top: `${navItems.findIndex(i => i.id === activeId) * 48}px`
                }}
              /> */}
            </div>

            {/* Menu */}
            <nav className="space-y-6">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={`
                      block text-left origin-left
                      transition-all duration-300 ease-out
                      relative
                      ${isActive 
                        ? "text-blue-400 font-semibold scale-105 pl-2" 
                        : "text-gray-400 hover:text-gray-300 hover:scale-105"
                      }
                    `}
                    style={{
                      lineHeight: "1.4",
                      minHeight: "44px",
                      display: "flex",
                      alignItems: "center"
                    }}
                  >
                    {isActive && (
                      <span className="absolute -left-6 w-1 h-6 bg-blue-500 rounded-r"></span>
                    )}
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Right Content */}
        <div className="col-span-12 md:col-span-10 space-y-32">

          {/* Why KredoTech? */}
          <section id="why" className="space-y-8">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center">
                <FontAwesomeIcon icon={faLightbulb} className="text-blue-400 text-xl" />
              </div>
              <h2 className="text-4xl font-bold">Why KredoTech?</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h3 className="text-xl font-semibold text-white mb-4">Enterprise Excellence</h3>
                <p className="text-gray-300 leading-relaxed">
                  Enterprise-grade consulting and technology staffing designed to deliver speed, 
                  reliability, and measurable business impact.
                </p>
              </div>
              
              <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h3 className="text-xl font-semibold text-white mb-4">Talent Transformation</h3>
                <p className="text-gray-300 leading-relaxed">
                  We help organizations build high-performing teams with the right skills, 
                  governance, and scalability for long-term success.
                </p>
              </div>
            </div>
          </section>

          {/* Founder & CEO */}
          <section id="founder" className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
              <img 
                src={img} 
                className="relative rounded-2xl shadow-2xl w-full h-auto"
                alt="Founder" 
              />
            </div>
            
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 bg-blue-600/20 border border-blue-500/30 rounded-full">
                <FontAwesomeIcon icon={faUserTie} className="mr-2 text-blue-400" />
                <span className="text-blue-300">Leadership</span>
              </div>
              
              <h2 className="text-4xl font-bold">Kapil Jangid</h2>
              <p className="text-2xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 font-semibold">
                Founder & CEO
              </p>
              
              <p className="text-gray-300 text-lg leading-relaxed">
                Building future-ready teams for enterprise transformation. With a vision to 
                bridge the gap between technology and business outcomes, Kapil leads KredoTech 
                in delivering exceptional value to our clients.
              </p>
              
              <div className="pt-6 border-t border-white/10">
                <h4 className="font-semibold text-white mb-3">Leadership Philosophy</h4>
                <p className="text-gray-400">
                  "Empower teams, innovate relentlessly, and deliver transformative solutions 
                  that drive real business impact."
                </p>
              </div>
            </div>
          </section>

          {/* Leadership Team */}
         <section id="leadership" className="space-y-12">
  <div className="flex items-center space-x-4">
    <div className="w-12 h-12 rounded-full bg-purple-600/20 flex items-center justify-center">
      <FontAwesomeIcon icon={faUsers} className="text-purple-400 text-xl" />
    </div>
    <h2 className="text-4xl font-bold">Leadership Team</h2>
  </div>
  
  <div className="grid md:grid-cols-3 gap-8">
    {/* CEO */}
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-gradient-to-br from-white/5 to-transparent rounded-xl p-8 border border-white/10 hover:border-blue-500/30 transition-all duration-300 group"
    >
      <div className="relative mb-6">
        <div className="w-24 h-24 rounded-full overflow-hidden mx-auto border-4 border-white/10 group-hover:border-blue-500/50 transition-colors">
          {/* Replace ceoImage with your actual import */}
          <img 
            src={ceoImage} 
            className="w-full h-full object-cover" 
            alt="CEO" 
          />
        </div>
      </div>
      
      <div className="text-center">
        <h4 className="font-bold text-xl text-white mb-2">Kapil Jangid</h4>
        <p className="text-blue-300 text-sm mb-4">Founder & CEO</p>
        <p className="text-gray-400 text-sm">
          Visionary leader driving enterprise transformation and innovation
        </p>
      </div>
    </motion.div>

    {/* CTO */}
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-gradient-to-br from-white/5 to-transparent rounded-xl p-8 border border-white/10 hover:border-blue-500/30 transition-all duration-300 group"
    >
      <div className="relative mb-6">
        <div className="w-24 h-24 rounded-full overflow-hidden mx-auto border-4 border-white/10 group-hover:border-blue-500/50 transition-colors">
          {/* Replace ctoImage with your actual import */}
          <img 
            src={ctoImage} 
            className="w-full h-full object-cover" 
            alt="CTO" 
          />
        </div>
      </div>
      
      <div className="text-center">
        <h4 className="font-bold text-xl text-white mb-2">Raman Jangir</h4>
        <p className="text-blue-300 text-sm mb-4">Chief Technology Officer</p>
        <p className="text-gray-400 text-sm">
          Leading technology innovation and digital transformation initiatives
        </p>
      </div>
    </motion.div>

    {/* HR Head */}
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-gradient-to-br from-white/5 to-transparent rounded-xl p-8 border border-white/10 hover:border-blue-500/30 transition-all duration-300 group"
    >
      <div className="relative mb-6">
        <div className="w-24 h-24 rounded-full overflow-hidden mx-auto border-4 border-white/10 group-hover:border-blue-500/50 transition-colors">
          {/* Replace hrHeadImage with your actual import */}
          <img 
            src={hrHeadImage} 
            className="w-full h-full object-cover" 
            alt="HR Head" 
          />
        </div>
      </div>
      
      <div className="text-center">
        <h4 className="font-bold text-xl text-white mb-2">Harshal</h4>
        <p className="text-blue-300 text-sm mb-4">Head of Human Resources</p>
        <p className="text-gray-400 text-sm">
          Building exceptional teams and fostering company culture
        </p>
      </div>
    </motion.div>
  </div>
</section>

          {/* Our People & Culture */}
          <section id="people" className="relative rounded-3xl overflow-hidden min-h-[500px]">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
              <img
                src={sidd23}
                alt="Our People & Culture"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-end px-8 py-16 text-white">
              <div className="max-w-3xl">
                <h2 className="text-5xl font-bold mb-8">
                  Our People & Culture
                </h2>
                
                <p className="text-gray-300 text-lg mb-12 max-w-2xl">
                  A diverse, talented team united by passion, innovation, and a commitment 
                  to excellence. We foster a culture of growth, collaboration, and continuous learning.
                </p>

                {/* Stats */}
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { number: "480+", label: "Projects Completed", icon: faTrophy },
                    { number: "20+", label: "Global Offices", icon: faGlobe },
                    { number: "1800+", label: "Group Employees", icon: faUsers }
                  ].map((stat, index) => (
                    <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                      <div className="flex items-center mb-4">
                        <div className="w-10 h-10 rounded-full bg-blue-600/20 flex items-center justify-center mr-4">
                          <FontAwesomeIcon icon={stat.icon} className="text-blue-400" />
                        </div>
                        <div className="text-3xl font-bold text-white">{stat.number}</div>
                      </div>
                      <div className="text-gray-300">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Leadership Events */}
          <section id="leaders" className="space-y-14">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h2 className="text-4xl font-bold mb-4">Where leaders converge</h2>
                <p className="text-gray-400">Industry events and leadership gatherings</p>
              </div>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-blue-600/20 border border-blue-500/30 text-blue-300 rounded-full hover:bg-blue-600/30 transition-all group"
              >
                <FontAwesomeIcon icon={faLinkedinIn} className="mr-2" />
                Stay connected on LinkedIn
                <FontAwesomeIcon icon={faArrowRight} className="ml-2 group-hover:translate-x-2 transition-transform" />
              </a>
            </div>

            {/* Cards */}
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Singapore CXO Round Table Meet",
                  description: "Brought together industry leaders to explore the future of AI and technology, exchanging ideas that will shape tomorrow's business strategies.",
                  image: harshal,
                  tag: "Event"
                },
                {
                  title: "SAP UK Partner Summit London",
                  description: "Accely team had an incredible time connecting with industry leaders and gaining valuable insights into the latest innovations.",
                  image: sidd,
                  tag: "Summit"
                },
                {
                  title: "SAP NOW India 2024",
                  description: "Accely is thrilled to have been part of SAP NOW India 2024, where innovation and visionary strategies reshaped the future of business in India.",
                  image: img,
                  tag: "Conference"
                }
              ].map((event, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -8 }}
                  className="group bg-gradient-to-br from-white/5 to-transparent rounded-2xl overflow-hidden border border-white/10 hover:border-blue-500/30 transition-all duration-300"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-fit object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-black/60 text-white text-sm rounded-lg">
                        {event.tag}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-white mb-3">{event.title}</h3>
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                      {event.description}
                    </p>
                    <a href="#" className="inline-flex items-center text-blue-400 hover:text-blue-300 group/link">
                      View post
                      <FontAwesomeIcon icon={faChevronRight} className="ml-2 text-sm group-hover/link:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Life at Kredo */}
          <section id="life" className="space-y-14">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h2 className="text-4xl font-bold mb-4">Life at Kredo</h2>
                <p className="text-gray-400">Our culture, events, and celebrations</p>
              </div>
              {/* <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-red-600/20 border border-red-500/30 text-red-300 rounded-full hover:bg-red-600/30 transition-all group"
              > */}
                {/* <FontAwesomeIcon icon={faYoutubeBrand} className="mr-2" />
                Subscribe on YouTube
                <FontAwesomeIcon icon={faArrowRight} className="ml-2 group-hover:translate-x-2 transition-transform" />
              </a> */}
            </div>

            {/* Cards */}
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Annual Event 2022",
                  description: "Accely's annual event was amongst the grandest ever, with the entire team celebrating our culture and values, bonding over common goals.",
                  image: siddBG23,
                  tag: "Annual Event",
                  video: false
                },
                {
                  title: "Egypt Team Dinner",
                  description: "Accely Egypt team came together at the Pyramids of Giza for a day of fun, fellowship, and celebration.",
                  image: siddBG23,
                  tag: "Team Building",
                  video: false
                },
                {
                  title: "Annual Retreat",
                  description: "Lights, camera, action! Dive into a world of celebration, camaraderie, and unforgettable memories at Accely's Annual Retreat.",
                  image: siddBG23,
                  tag: "Retreat",
                  video: false
                }
              ].map((event, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -8 }}
                  className="group bg-gradient-to-br from-white/5 to-transparent rounded-xl overflow-hidden border border-white/10 hover:border-blue-500/30 transition-all duration-300"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    {event.video && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                          <FontAwesomeIcon icon={faPlayCircle} className="text-white text-2xl" />
                        </div>
                      </div>
                    )}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-black/60 text-white text-sm rounded-lg">
                        {event.tag}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-white mb-3">{event.title}</h3>
                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                      {event.description}
                    </p>
                    <a href="#" className="inline-flex items-center text-blue-400 hover:text-blue-300 group/link">
                      {event.video ? "Watch now" : "View post"}
                      <FontAwesomeIcon icon={faChevronRight} className="ml-2 text-sm group-hover/link:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Strategic Partners Section */}
          <section id="partners" className="py-16">
            <div className="space-y-12">
              <div className="text-center">
                <span className="inline-block px-4 py-2 bg-green-600/20 border border-green-400/40 rounded-full text-green-300 text-sm font-semibold mb-4">
                  STRATEGIC ALLIANCES
                </span>
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">Partners</span>
                </h2>
                <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                  We collaborate with industry leaders to deliver comprehensive solutions 
                  that drive digital transformation and maximize business value.
                </p>
              </div>

              {/* Partner Logos Grid */}
              <div className="grid grid-cols-2 gap-6">
                {/* SAP Partner */}
                {/* <div className="group relative">
                  <div className="aspect-[4/3] bg-gradient-to-br from-gray-800/70 to-gray-900/70 rounded-2xl p-8 border border-white/10 hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-900/20 overflow-hidden backdrop-blur-sm">
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <div className="absolute -right-10 -top-10 w-20 h-20 bg-blue-500/10 rounded-full blur-xl group-hover:scale-150 group-hover:rotate-45 transition-all duration-1000"></div>
                    
                    <div className="relative z-10 h-full flex items-center justify-center">
                      <div className="transform group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500">
                        <img 
                          src={sapLogo}
                          alt="SAP Partner" 
                          className="h-16 w-auto grayscale brightness-75 opacity-90 group-hover:grayscale-0 group-hover:brightness-100 group-hover:opacity-100 transition-all duration-500"
                        />
                        <p className="text-center text-gray-400 text-sm mt-4 group-hover:text-blue-300 transition-colors">
                          SAP Gold Partner
                        </p>
                      </div>
                    </div>
                  </div>
                </div> */}

                {/* Verna Soft */}
                <div className="group relative">
                  <div className="aspect-[4/3] bg-gradient-to-br from-gray-800/70 to-gray-900/70 rounded-2xl p-8 border border-blue-500/50 hover:border-green-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-green-900/20 overflow-hidden backdrop-blur-sm">
                    <div className="absolute inset-0 bg-gradient-to-t from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <div className="absolute inset-0 bg-green-500/5 rounded-2xl opacity-0 group-hover:opacity-100 animate-pulse"></div>
                    
                    <div className="relative z-10 h-full flex items-center justify-center">
                      <div className="transform group-hover:rotate-3 group-hover:scale-105 transition-all duration-500">
                        <img 
                          src={vernaSoft} 
                          alt="Verna Soft Partner" 
                          className="h-16 w-auto grayscale brightness-75 opacity-90 group-hover:grayscale-0 group-hover:brightness-100 group-hover:opacity-100 transition-all duration-500"
                        />
                        <p className="text-center text-gray-400 text-sm mt-4 group-hover:text-green-300 transition-colors">
                          Technology Alliance
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* DigiFintax */}
                <div className="group relative">
                  <div className="aspect-[4/3] bg-gradient-to-br from-gray-800/70 to-gray-900/70 rounded-2xl p-8 border border-blue-500/50 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-900/20 overflow-hidden backdrop-blur-sm">
                    <div className="absolute inset-0 bg-gradient-to-t from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    <div className="absolute inset-0 border-2 border-transparent group-hover:border-purple-500/30 rounded-2xl group-hover:animate-pulse"></div>
                    
                    <div className="relative z-10 h-full flex items-center justify-center">
                      <div className="transform group-hover:scale-110 group-hover:rotate-2 transition-all duration-500">
                        <img 
                          src={digifintax} 
                          alt="DigiFintax Partner" 
                          className="h-16 w-auto grayscale brightness-75 opacity-90 group-hover:grayscale-0 group-hover:brightness-100 group-hover:opacity-100 transition-all duration-500"
                        />
                        <p className="text-center text-gray-400 text-sm mt-4 group-hover:text-purple-300 transition-colors">
                          Financial Solutions
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Keva */}
                <div className="group relative">
                  <div className="aspect-[4/3] bg-gradient-to-br from-gray-800/70 to-gray-900/70 rounded-2xl p-8 border border-blue-500/50 hover:border-orange-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-900/20 overflow-hidden backdrop-blur-sm">
                    <div className="absolute inset-0 bg-gradient-to-t from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                    
                    <div className="absolute inset-0">
                      {[...Array(3)].map((_, i) => (
                        <div 
                          key={i}
                          className="absolute w-2 h-2 bg-orange-400/30 rounded-full opacity-0 group-hover:opacity-100"
                          style={{
                            top: `${20 + i * 25}%`,
                            left: `${10 + i * 40}%`,
                            animation: `float ${2 + i}s infinite ease-in-out`
                          }}
                        ></div>
                      ))}
                    </div>
                    
                    <div className="relative z-10 h-full flex items-center justify-center">
                      <div className="transform group-hover:translate-y-[-10px] group-hover:scale-105 transition-all duration-500">
                        <img 
                          src={keva}
                          alt="Keva Partner" 
                          className="h-16 w-auto grayscale brightness-75 opacity-90 group-hover:grayscale-0 group-hover:brightness-100 group-hover:opacity-100 transition-all duration-500"
                        />
                        <p className="text-center text-gray-400 text-sm mt-4 group-hover:text-orange-300 transition-colors">
                          Enterprise Solutions
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* View All Button */}
              <div className="text-center pt-8">
                <a
                  href="/partners"
                  className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/30"
                >
                  View All Partnership Programs
                  <FontAwesomeIcon icon={faArrowRight} className="ml-3 group-hover:translate-x-2 transition-transform" />
                </a>
              </div>
            </div>
          </section>

        </div>
      </section>

      {/* Custom CSS */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(180deg); }
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      <DashboardFooter />
    </div>
  );
}

export default AboutUS;