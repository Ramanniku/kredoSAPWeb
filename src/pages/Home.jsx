import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faChevronRight,
  faChartLine,
  faUsers,
  faShieldAlt,
  faLightbulb,
  faRocket,
  faCloud,
  faCogs,
  faCheckCircle,
  faStar,
  faQuoteLeft,
  faBuilding,
  faIndustry,
  faShoppingCart,
  faFlask,
  faGraduationCap,
  faMicrochip,
  faHandshake,
  faMapMarkerAlt,
  faPhone,
  faEnvelope,
  faGlobe,
} from "@fortawesome/free-solid-svg-icons";
import {
  faSass,
  faNodeJs,
  faReact,
  faAws,
} from "@fortawesome/free-brands-svg-icons";

// Import your logo
import logo from "../assets/logo.png";
import bgImage from "../assets/327388.jpg";
import globeVideo from "../assets/globe.mp4";
import digifintax from "../assets/DIGIFIN.jpg";
import keva from "../assets/keva.png";
import sapLogo from "../assets/sap.png";
import vernaSoft from "../assets/verna.png";

function HomePage() {
  const [email, setEmail] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("jaipur");
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    // Simulate map loading
    const timer = setTimeout(() => {
      setMapLoaded(true);
    }, 500);

    // Initialize Leaflet map
    const initializeMap = () => {
      // Check if Leaflet is available
      if (typeof window.L === "undefined") {
        console.error("Leaflet library not loaded");
        return;
      }

      // Check if map container exists
      const mapContainer = document.getElementById("global-office-map");
      if (!mapContainer) {
        console.error("Map container not found");
        return;
      }

      // Clear any existing map instance
      if (window.mapInstance) {
        window.mapInstance.remove();
      }

      // Initialize map centered on India
      const map = L.map("global-office-map").setView([22.5, 79], 4.5);
      window.mapInstance = map; // Store reference

      // Add OpenStreetMap tiles
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      // Custom icon for markers
      const customIcon = L.divIcon({
        html: `<div class="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-lg">
              <i class="fas fa-map-marker-alt"></i>
            </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        className: "custom-marker",
      });

      const customIconGreen = L.divIcon({
        html: `<div class="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center text-white shadow-lg">
              <i class="fas fa-map-marker-alt"></i>
            </div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        className: "custom-marker",
      });

      // Add markers for each office
      locations.forEach((location) => {
        const icon = location.id === "jaipur" ? customIcon : customIconGreen;
        const marker = L.marker(
          [location.coordinates.lat, location.coordinates.lng],
          { icon },
        ).addTo(map);

        marker.bindPopup(`
        <div class="p-2">
          <h4 class="font-bold text-lg mb-1">${location.city} Office</h4>
          <p class="text-gray-600 mb-2">${location.address}<br>${location.city}, ${location.state} ${location.postalCode}</p>
          <p class="text-sm"><strong>Phone:</strong> ${location.phone}</p>
          <p class="text-sm"><strong>Email:</strong> ${location.email}</p>
        </div>
      `);
      });

      // Fit map to show all markers
      const bounds = L.latLngBounds(
        locations.map((loc) => [loc.coordinates.lat, loc.coordinates.lng]),
      );
      map.fitBounds(bounds, { padding: [50, 50] });
    };

    // Initialize map after a small delay to ensure DOM is ready
    const mapInitTimer = setTimeout(() => {
      initializeMap();
    }, 100);

    return () => {
      clearTimeout(timer);
      clearTimeout(mapInitTimer);
      // Clean up map instance
      if (window.mapInstance) {
        window.mapInstance.remove();
      }
    };
  }, []);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    console.log("Newsletter subscription:", email);
    setEmail("");
    // Add your newsletter logic here
  };

  // Office locations data
  const locations = [
    {
      id: "jaipur",
      city: "Jaipur",
      state: "Rajasthan",
      country: "India",
      address: "Level 5, TechHub One, JLN Marg",
      postalCode: "302017",
      phone: "+91 141 123 4567",
      email: "jaipur@kredotech.com",
      hours: "Mon-Fri: 9AM-6PM IST",
      coordinates: { lat: 26.9124, lng: 75.7873 },
      features: [
        "Regional Headquarters",
        "R&D Center",
        "24/7 Support Desk",
        "Training Facilities",
      ],
    },
    {
      id: "thane",
      city: "Thane",
      state: "Maharashtra",
      country: "India",
      address: "Unit 301-305, Business Bay, Pokhran Road",
      postalCode: "400601",
      phone: "+91 22 1234 5678",
      email: "thane@kredotech.com",
      hours: "Mon-Fri: 9AM-6PM IST",
      coordinates: { lat: 19.2183, lng: 72.9781 },
      features: [
        "Operations Center",
        "Client Solutions Hub",
        "Innovation Lab",
        "Strategic Partnerships",
      ],
    },
  ];

  // Get selected location data
  const selectedLocationData = locations.find(
    (loc) => loc.id === selectedLocation,
  );

  // Services data
  const services = [
    {
      icon: faChartLine,
      title: "SAP Discovery & Evaluation",
      description:
        "Transform raw data into actionable insights with our advanced analytics and reporting solutions.",
      color: "bg-blue-500",
    },
    {
      icon: faUsers,
      title: "SAP Implementation",
      description:
        "Comprehensive CRM solutions to manage customer relationships and drive business growth.",
      color: "bg-green-500",
    },
    {
      icon: faShieldAlt,
      title: "SAP Upgrade Services",
      description:
        "Enterprise-grade security protocols and compliance management for your digital assets.",
      color: "bg-purple-500",
    },
    {
      icon: faLightbulb,
      title: "SAP S/4HANA Migration",
      description:
        "Leverage artificial intelligence to automate processes and enhance decision-making.",
      color: "bg-yellow-500",
    },
    {
      icon: faRocket,
      title: "SAP Managed Services",
      description:
        "End-to-end digital transformation services to modernize your business operations.",
      color: "bg-red-500",
    },
    {
      icon: faCloud,
      title: "SAP Scurity & Compliance",
      description:
        "Seamless transition to cloud infrastructure with minimal disruption to your business.",
      color: "bg-indigo-500",
    },
  ];

  // Technologies we work with
  const technologies = [
    { icon: faReact, name: "React", color: "text-blue-400" },
    { icon: faNodeJs, name: "Node.js", color: "text-green-500" },
    { icon: faSass, name: "Sass", color: "text-pink-500" },
    { icon: faAws, name: "AWS", color: "text-orange-500" },
    { icon: faCogs, name: "SAP", color: "text-blue-600" },
  ];

  // Client testimonials
  const testimonials = [
    {
      quote:
        "Kredo Tech transformed our entire operational workflow. Their dashboard solution increased our team's productivity by 40%.",
      author: "Sarah Johnson",
      position: "CTO, TechCorp Inc.",
      rating: 5,
    },
    {
      quote:
        "The implementation was seamless and the support team has been exceptional. Highly recommended for enterprise solutions.",
      author: "Michael Chen",
      position: "Operations Director, Global Retail",
      rating: 5,
    },
    {
      quote:
        "Their expertise in data analytics helped us uncover insights we never knew existed. A true partnership.",
      author: "Elena Rodriguez",
      position: "Data Analytics Lead, FinancePro",
      rating: 5,
    },
  ];

  // Industries we serve
  const industries = [
    { icon: faBuilding, name: "Professional Services", count: "120+" },
    { icon: faIndustry, name: "Manufacturing", count: "85+" },
    { icon: faShoppingCart, name: "Retail & E-commerce", count: "150+" },
    { icon: faFlask, name: "Healthcare & Life Sciences", count: "60+" },
    { icon: faGraduationCap, name: "Education", count: "45+" },
    { icon: faMicrochip, name: "Technology", count: "95+" },
  ];

  // Stats
  const stats = [
    { number: "250+", label: "Projects Completed" },
    { number: "50+", label: "Global Clients" },
    { number: "15+", label: "Years Experience" },
    { number: "99%", label: "Client Satisfaction" },
  ];

  const heroBgRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroBgRef.current) return;

      const scrollTop = window.scrollY;
      const baseSize = 250;
      const newSize = Math.max(120, baseSize - scrollTop / 4);
      const blur = Math.min(6, scrollTop / 150);
      const opacity = Math.max(0.4, 1 - scrollTop / 900);

      heroBgRef.current.style.backgroundSize = `${newSize}%`;
      heroBgRef.current.style.filter = `blur(${blur}px)`;
      heroBgRef.current.style.opacity = opacity;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen w-full">
      {/* Hero Section - Inspired by Accely/SavicTech */}
      {/* Hero Section – Accely-style IT Staffing & SAP Partner */}
      {/* <section className="relative bg-white overflow-hidden">
  <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-50"></div>

  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
    <div className="grid lg:grid-cols-2 gap-16 items-center">
 
      <div className="space-y-8">
        <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
          Enterprise IT Staffing & SAP Consulting Partner
        </span>

        <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold text-gray-900 leading-tight">
          Right Talent.
          <span className="text-blue-600"> Right Technology.</span>
          <br /> Real Business Impact.
        </h1>

        <p className="text-lg text-gray-600 max-w-xl">
          Kredo Tech enables enterprises to scale faster by providing
          highly skilled SAP consultants, full-stack developers, and
          enterprise technology professionals — on demand.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition shadow-lg"
          >
            Hire Skilled Talent
            <FontAwesomeIcon icon={faArrowRight} className="ml-3" />
          </Link>

          <Link
            to="/services"
            className="inline-flex items-center justify-center px-8 py-4 border border-gray-300 text-gray-800 font-semibold rounded-lg hover:bg-gray-100 transition"
          >
            Our Capabilities
          </Link>
        </div>

    
        <div className="pt-6">
          <p className="text-sm text-gray-500 mb-4">
            Trusted by enterprises across industries
          </p>
          <div className="flex flex-wrap gap-6 items-center opacity-70">
            <span className="font-bold text-gray-700">SAP</span>
            <span className="font-bold text-gray-700">AWS</span>
            <span className="font-bold text-gray-700">Microsoft</span>
            <span className="font-bold text-gray-700">Oracle</span>
          </div>
        </div>
      </div>
 
      <div className="relative">
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="rounded-xl p-6 bg-gray-50 text-center hover:shadow-md transition"
              >
                <div className="text-3xl font-bold text-blue-600">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600 mt-2">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-xl bg-blue-50 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">
              What We Deliver
            </h3>
            <ul className="space-y-3">
              {[
                "SAP Functional & Technical Consultants",
                "Full-Stack & Cloud Engineers",
                "Contract, C2H & Permanent Staffing",
                "Managed Delivery & Support Teams"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-gray-700">
                  <FontAwesomeIcon
                    icon={faCheckCircle}
                    className="text-green-500 mr-3"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="absolute -top-6 -right-6 w-24 h-24 bg-blue-200 rounded-full blur-2xl opacity-60"></div>
      </div>
    </div>
  </div>
</section> */}

      {/* Hero Section with Parallax Zoom Effect */}
      <section className="relative h-[70vh] overflow-hidden">
        {/* PARALLAX BACKGROUND */}
        <video
          ref={heroBgRef}
          className="absolute inset-0 z-0 w-full h-full object-cover"
          src={globeVideo}
          autoPlay
          loop
          muted
          playsInline
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/40 z-0" />

        {/* HERO CONTENT */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 items-center">
          <div className="ml-[200px]items-center">
            {/* LEFT CONTENT */}
            <div className="space-y-8 text-white items-center">
              <span className="inline-block px-4 py-2 bg-blue-600/20 border border-blue-400/40 rounded-full text-sm">
                WE ARE A PREMIER SAP GOLD PARTNER
              </span>

              <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold leading-tight">
                Skilled Technology Talent
                <span className="text-blue-400 block">
                  Trusted SAP Consulting Company
                </span>
              </h1>

              <p className="text-lg text-gray-200 max-w-xl">
                We provide SAP consultants to help enterprises scale faster with
                confidence.
              </p>

              <div className="flex gap-4">
                <Link
                  to="/contact"
                  className="px-8 py-4 border border-white/40 rounded-lg font-semibold hover:bg-white/20 transition"
                >
                  Rise with SAP
                </Link>

                <Link
                  to="/services"
                  className="px-8 py-4 border border-white/40 rounded-lg font-semibold hover:bg-white/20 transition"
                >
                  SAP Success Factors
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Sections*/}
      <div className="bg-gray-900 text-white">
        {/* Combined Sections Container */}
        <section className="relative overflow-hidden">
          {/* SINGLE Gradient Background for both sections */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900"></div>

          {/* SINGLE Grid Background for both sections */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `linear-gradient(to right, #3b82f6 1px, transparent 1px),
                         linear-gradient(to bottom, #3b82f6 1px, transparent 1px)`,
                backgroundSize: "50px 50px",
              }}
            ></div>
          </div>

          {/* Floating Elements */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-green-500/5 rounded-full blur-3xl"></div>

          {/* Innovation Section */}
          <div className="relative py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Left Column - Main Content */}
                <div className="space-y-8">
                  <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                    <span className="block text-white mb-4">Innovation</span>
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                      Begins Here
                    </span>
                  </h1>

                  <p className="text-xl text-gray-300 leading-relaxed max-w-xl">
                    Kredotech empowers organizations with world-class SAP
                    consulting services, blending{" "}
                    <span className="text-blue-300 font-semibold">
                      innovative methodologies
                    </span>
                    , advanced technology, and deep industry expertise to
                    deliver exceptional technical excellence and rapid{" "}
                    <span className="text-cyan-300 font-semibold">ROI</span>.
                  </p>
                </div>

                {/* Right Column - Visual Element */}
                <div className="relative">
                  <div className="relative bg-gradient-to-br from-blue-900/30 to-purple-900/20 rounded-3xl p-8 border border-white/10 backdrop-blur-sm">
                    {/* Tech Stack Visual */}
                    <div className="mb-8">
                      <h3 className="text-xl font-semibold text-white mb-6">
                        Our Technology Edge
                      </h3>
                      <div className="flex flex-wrap gap-4">
                        {[
                          "SAP S/4HANA",
                          "SAP BTP",
                          "SAP Analytics",
                          "SAP AI",
                        ].map((tech, i) => (
                          <div
                            key={i}
                            className="px-4 py-2 bg-blue-600/20 rounded-full border border-blue-500/30"
                          >
                            <span className="text-blue-300 text-sm">
                              {tech}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Feature List */}
                    <div className="space-y-4">
                      {[
                        "End-to-End SAP Implementation",
                        "Real-time Analytics & Insights",
                        "AI-Powered Automation",
                        "24/7 Managed Services",
                      ].map((feature, i) => (
                        <div key={i} className="flex items-center space-x-3">
                          <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center">
                            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                          </div>
                          <span className="text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Decorative Element */}
                    <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-xl"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Strategic Partners Section  */}
          <div className="relative pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-2 gap-16 items-start">
                {/* Left Column - Title */}
                <div className="space-y-8">
                  <div>
                    <h2 className="text-5xl md:text-6xl font-bold mb-10">
                      <span className="text-white mb-4">Strategic</span>
                      <span className="ml-7 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
                        Partners
                      </span>
                    </h2>

                    <p className="text-xl text-gray-300 leading-relaxed">
                      We collaborate with industry leaders to deliver
                      comprehensive,
                      <span className="text-green-300 font-semibold">
                        {" "}
                        end-to-end solutions
                      </span>{" "}
                      that drive digital transformation and maximize business
                      value.
                    </p>
                  </div>
                </div>

                {/* Right Column - Partner Logos */}
                <div>
                  <div className="grid grid-cols-2 gap-6">
                    {/* Partner 2 - Verna Soft */}
                    <div className="group relative">
                      <div className="aspect-[4/3] bg-gradient-to-br from-gray-800/70 to-gray-900/70 rounded-2xl p-8 border border-green-500/50 hover:border-green-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-green-900/20 overflow-hidden backdrop-blur-sm">
                        <div className="absolute inset-0 bg-gradient-to-t from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                        {/* Pulsing animation */}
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

                    {/* Partner 3 - DigiFintax */}
                    <div className="group relative">
                      <div className="aspect-[4/3] bg-gradient-to-br from-gray-800/70 to-gray-900/70 rounded-2xl p-8 border border-purple-500/50 hover:border-purple-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-900/20 overflow-hidden backdrop-blur-sm">
                        <div className="absolute inset-0 bg-gradient-to-t from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                        {/* Glitch effect border on hover */}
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

                    {/* Partner 4 - Keva */}
                    <div className="group relative">
                      <div className="aspect-[4/3] bg-gradient-to-br from-gray-800/70 to-gray-900/70 rounded-2xl p-8 border border-orange-500/50 hover:border-orange-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-orange-900/20 overflow-hidden backdrop-blur-sm">
                        <div className="absolute inset-0 bg-gradient-to-t from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                        {/* Floating particles effect */}
                        <div className="absolute inset-0">
                          {[...Array(3)].map((_, i) => (
                            <div
                              key={i}
                              className="absolute w-2 h-2 bg-orange-400/30 rounded-full opacity-0 group-hover:opacity-100"
                              style={{
                                top: `${20 + i * 25}%`,
                                left: `${10 + i * 40}%`,
                                animation: `float ${2 + i}s infinite ease-in-out`,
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
                </div>
              </div>
            </div>
          </div>

          {/* Custom CSS for floating animation */}
          <style jsx>{`
            @keyframes float {
              0%,
              100% {
                transform: translateY(0) rotate(0deg);
              }
              50% {
                transform: translateY(-10px) rotate(180deg);
              }
            }
          `}</style>
        </section>
      </div>

      {/* Services Section - Like SavicTech */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Services
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our SAP consulting services transcend traditional boundaries,
              empowering you to envision, plan, and implement transformative
              solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div
                  className={`w-16 h-16 rounded-xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <FontAwesomeIcon
                    icon={service.icon}
                    className="text-2xl text-white"
                  />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>

                <p className="text-gray-600 mb-6">{service.description}</p>

                <Link
                  to={`/services/${service.title
                    .toLowerCase()
                    .replace(/ & /g, "-")
                    .replace(/ /g, "-")}`}
                  className="inline-flex items-center text-blue-600 font-medium group-hover:text-blue-700"
                >
                  Learn More
                  <FontAwesomeIcon
                    icon={faChevronRight}
                    className="ml-2 group-hover:translate-x-2 transition-transform"
                  />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center px-8 py-4 bg-gray-900 hover:bg-black text-white font-semibold rounded-lg transition-all duration-300"
            >
              View All Services
              <FontAwesomeIcon icon={faArrowRight} className="ml-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* Redefining Future with SAP Solutions */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-blue-600/20 border border-blue-400/40 rounded-full text-blue-300 text-sm font-semibold mb-4">
              SAP TRANSFORMATION PARTNER
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-50 mb-6">
              Redefining Your Digital Future
            </h2>
            <p className="text-gray-100 max-w-3xl mx-auto text-lg">
              Being an SAP consulting company, we are a bunch of innovators
              passionate about creating technologies and products that propel
              your businesses forward. Our value-added SAP solutions will help
              you redefine the future of your enterprise and emerge as a leader
              in the industry.
            </p>
          </div>

          {/* SAP Solutions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {/* SAP S/4HANA */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-blue-500/30 transition-all duration-300 hover:scale-[1.02] group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faCloud}
                    className="text-blue-400 text-xl"
                  />
                </div>
                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">SAP S/4HANA</h3>
              <p className="text-gray-300 text-sm">
                Streamline transactions, analyze them with Big Data, and make
                predictions in real-time to drive smarter business decisions.
              </p>
            </div>

            {/* SAP Analytics Cloud */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-blue-500/30 transition-all duration-300 hover:scale-[1.02] group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faChartLine}
                    className="text-green-400 text-xl"
                  />
                </div>
                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="text-green-400 opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                SAP Analytics Cloud
              </h3>
              <p className="text-gray-300 text-sm">
                One-stop solution for enterprise planning augmented with the
                power of predictive analytics and machine learning.
              </p>
            </div>

            {/* SAP SuccessFactors */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-blue-500/30 transition-all duration-300 hover:scale-[1.02] group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faUsers}
                    className="text-purple-400 text-xl"
                  />
                </div>
                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                SAP SuccessFactors
              </h3>
              <p className="text-gray-300 text-sm">
                Human Capital Management enables you to become a cloud-based,
                intelligent, and sustainable business with next-gen business
                practices.
              </p>
            </div>

            {/* S/4HANA Private Cloud */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-blue-500/30 transition-all duration-300 hover:scale-[1.02] group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-indigo-500/20 flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faShieldAlt}
                    className="text-indigo-400 text-xl"
                  />
                </div>
                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                S/4HANA Private Cloud
              </h3>
              <p className="text-gray-300 text-sm">
                A comprehensive cloud ERP to perform real-time analytics,
                intelligent automation, and streamline user-friendly interfaces.
              </p>
            </div>

            {/* SAP Business Technology Platform */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-blue-500/30 transition-all duration-300 hover:scale-[1.02] group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faCogs}
                    className="text-yellow-400 text-xl"
                  />
                </div>
                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                SAP Business Technology Platform
              </h3>
              <p className="text-gray-300 text-sm">
                Driving digital transformation, vendor selection, negotiations,
                and risk management.
              </p>
            </div>

            {/* SAP Business AI */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-blue-500/30 transition-all duration-300 hover:scale-[1.02] group">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-red-500/20 flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faLightbulb}
                    className="text-red-400 text-xl"
                  />
                </div>
                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                SAP Business AI
              </h3>
              <p className="text-gray-300 text-sm">
                Achieve real-world results and maximize your potential with
                integrated AI capabilities across your business.
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/sap-solutions"
              className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/30"
            >
              Explore All SAP Solutions
              <FontAwesomeIcon
                icon={faArrowRight}
                className="ml-3 group-hover:translate-x-2 transition-transform"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {/* Testimonials Section with Horizontal Scroll */}
      <section className="py-20 bg-gray-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-blue-600/20 border border-blue-400/40 rounded-full text-blue-300 text-sm font-semibold mb-4">
              TESTIMONIALS
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our Clients Say
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Join hundreds of satisfied clients who have transformed their
              businesses with our SAP solutions
            </p>
          </div>

          {/* Horizontal Scroll Container */}
          <div className="relative">
            {/* Scroll Buttons for Desktop */}
            <button
              className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 rounded-full bg-blue-600/80 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-blue-700 transition-all hover:scale-110"
              onClick={() => {
                const container = document.getElementById("testimonial-scroll");
                container.scrollBy({ left: -400, behavior: "smooth" });
              }}
            >
              <FontAwesomeIcon
                icon={faChevronRight}
                className="text-white rotate-180"
              />
            </button>

            <button
              className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 rounded-full bg-blue-600/80 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-blue-700 transition-all hover:scale-110"
              onClick={() => {
                const container = document.getElementById("testimonial-scroll");
                container.scrollBy({ left: 400, behavior: "smooth" });
              }}
            >
              <FontAwesomeIcon icon={faChevronRight} className="text-white" />
            </button>

            {/* Scroll Indicators */}
            <div className="hidden md:flex justify-center gap-2 mt-8">
              {[...Array(3)].map((_, index) => (
                <button
                  key={index}
                  className="w-2 h-2 rounded-full bg-gray-600 hover:bg-blue-500 transition-colors"
                  onClick={() => {
                    const container =
                      document.getElementById("testimonial-scroll");
                    container.scrollTo({
                      left: index * 400,
                      behavior: "smooth",
                    });
                  }}
                />
              ))}
            </div>

            {/* Horizontal Scroll Wrapper */}
            <div
              id="testimonial-scroll"
              className="flex overflow-x-auto scrollbar-hide space-x-8 pb-8 -mx-4 px-4 md:mx-0 md:px-0 snap-x snap-mandatory"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="min-w-[300px] md:min-w-0 md:w-1/3 flex-shrink-0 snap-center"
                >
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 h-full hover:border-blue-500/40 transition-all duration-300 group hover:scale-[1.02]">
                    <div className="flex mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <FontAwesomeIcon
                          key={i}
                          icon={faStar}
                          className="text-yellow-400 mr-1"
                        />
                      ))}
                    </div>

                    <div className="relative">
                      <FontAwesomeIcon
                        icon={faQuoteLeft}
                        className="text-3xl text-blue-300/50 mb-4"
                      />

                      <p className="text-gray-200 text-lg italic mb-8 pl-8">
                        "{testimonial.quote}"
                      </p>
                    </div>

                    <div className="border-t border-white/20 pt-6 mt-auto">
                      <div className="flex items-center">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mr-4">
                          <span className="text-white font-bold text-lg">
                            {testimonial.author.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="font-bold text-white">
                            {testimonial.author}
                          </div>
                          <div className="text-blue-200 text-sm">
                            {testimonial.position}
                          </div>
                          <div className="flex items-center mt-2 text-sm text-gray-300">
                            <FontAwesomeIcon
                              icon={faBuilding}
                              className="mr-2 text-xs"
                            />
                            <span>Enterprise Client</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* SAP Solution Badge */}
                    <div className="mt-6">
                      <span className="inline-block px-3 py-1 bg-blue-600/20 rounded-full text-blue-300 text-xs border border-blue-500/30">
                        SAP S/4HANA Implementation
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Add Extra Testimonials for Better Scroll Experience */}
              {[
                {
                  quote:
                    "The SAP migration was handled flawlessly. Their team's expertise in S/4HANA saved us months of implementation time.",
                  author: "David Wilson",
                  position: "CIO, Manufacturing Corp",
                  rating: 5,
                },
                {
                  quote:
                    "Outstanding support during our digital transformation journey. Kredo Tech's SAP consultants are truly exceptional.",
                  author: "Lisa Thompson",
                  position: "VP Operations, Retail Chain",
                  rating: 5,
                },
                {
                  quote:
                    "Their managed SAP services have reduced our operational costs by 35% while improving system performance.",
                  author: "Robert Garcia",
                  position: "IT Director, Healthcare Group",
                  rating: 5,
                },
              ].map((testimonial, index) => (
                <div
                  key={`extra-${index}`}
                  className="min-w-[300px] md:min-w-0 md:w-1/3 flex-shrink-0 snap-center"
                >
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 h-full hover:border-blue-500/40 transition-all duration-300 group hover:scale-[1.02]">
                    <div className="flex mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <FontAwesomeIcon
                          key={i}
                          icon={faStar}
                          className="text-yellow-400 mr-1"
                        />
                      ))}
                    </div>

                    <div className="relative">
                      <FontAwesomeIcon
                        icon={faQuoteLeft}
                        className="text-3xl text-blue-300/50 mb-4"
                      />

                      <p className="text-gray-200 text-lg italic mb-8 pl-8">
                        "{testimonial.quote}"
                      </p>
                    </div>

                    <div className="border-t border-white/20 pt-6 mt-auto">
                      <div className="flex items-center">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center mr-4">
                          <span className="text-white font-bold text-lg">
                            {testimonial.author.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="font-bold text-white">
                            {testimonial.author}
                          </div>
                          <div className="text-blue-200 text-sm">
                            {testimonial.position}
                          </div>
                          <div className="flex items-center mt-2 text-sm text-gray-300">
                            <FontAwesomeIcon
                              icon={faIndustry}
                              className="mr-2 text-xs"
                            />
                            <span>Enterprise Client</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* SAP Solution Badge */}
                    <div className="mt-6">
                      <span className="inline-block px-3 py-1 bg-green-600/20 rounded-full text-green-300 text-xs border border-green-500/30">
                        {index === 0
                          ? "Cloud Migration"
                          : index === 1
                            ? "Digital Transformation"
                            : "Managed Services"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Scroll Indicator */}
            <div className="md:hidden text-center mt-6">
              <div className="inline-flex items-center text-gray-400 text-sm">
                <FontAwesomeIcon
                  icon={faChevronRight}
                  className="mr-2 animate-pulse"
                />
                <span>Swipe to see more testimonials</span>
                <FontAwesomeIcon
                  icon={faChevronRight}
                  className="ml-2 animate-pulse"
                />
              </div>
            </div>
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <Link
              to="/testimonials"
              className="inline-flex items-center px-6 py-3 bg-transparent border border-white/30 text-white hover:bg-white/10 rounded-lg transition-all duration-300"
            >
              View All Testimonials
              <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
            </Link>
          </div>
        </div>

        {/* Custom CSS for hiding scrollbar */}
        <style jsx>{`
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
        `}</style>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Stay Updated with Latest Insights
          </h2>

          <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest trends, case studies, and
            technology insights.
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-grow px-6 py-4 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />

            <button
              type="submit"
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
            >
              Subscribe
            </button>
          </form>

          <p className="text-gray-500 text-sm mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
