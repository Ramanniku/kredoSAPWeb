import React, { useEffect, useState, useCallback, useRef } from "react";
import Navbar from "../Utility/Navbar";
import DashboardFooter from "../Utility/Footer";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLightbulb,
  faHandshake,
  faCogs,
  faWrench,
  faChartLine,
  faSyncAlt,
  faSearch,
  faRocket,
  faArrowUp,
  faUsers,
  faStream,
  faMicrochip,
  faChevronDown
} from "@fortawesome/free-solid-svg-icons";
import globeVideo from "../assets/globe.mp4";

// Service data matching your navbar structure
const servicesData = [
  {
    category: "Strategy and Consulting",
    icon: faLightbulb,
    description: "Strategic guidance to transform your business operations",
    services: [
      {
        name: "Business Consulting",
        // path: "/services/business-consulting",
        icon: faHandshake,
        description: "Align your business strategy with technology solutions for maximum ROI",
        features: [
          "Business Process Analysis",
          "Digital Transformation Roadmap",
          "ROI Assessment",
          "Change Management"
        ]
      },
      {
        name: "Process Consulting",
        // path: "/services/process-consulting",
        icon: faStream,
        description: "Optimize and streamline your business processes",
        features: [
          "Process Mapping & Analysis",
          "Workflow Optimization",
          "Best Practices Implementation",
          "Efficiency Improvement"
        ]
      },
      {
        name: "Technology Consulting",
        // path: "/services/technology-consulting",
        icon: faMicrochip,
        description: "Expert guidance on technology selection and implementation",
        features: [
          "Technology Assessment",
          "Solution Architecture",
          "Integration Planning",
          "Future-proofing Strategy"
        ]
      },
    ]
  },
  {
    category: "SAP Support",
    icon: faCogs,
    description: "Comprehensive SAP support and managed services",
    services: [
      {
        name: "SAP Managed Services",
        // path: "/services/sap-managed-services",
        icon: faWrench,
        description: "End-to-end SAP system management and maintenance",
        features: [
          "24/7 System Monitoring",
          "Proactive Maintenance",
          "Performance Optimization",
          "Security Management"
        ]
      },
      {
        name: "SAP AMS",
        // path: "/services/sap-ams",
        icon: faChartLine,
        description: "Application Management Services for ongoing SAP support",
        features: [
          "Incident Management",
          "Change Request Handling",
          "User Support & Training",
          "System Upgrades"
        ]
      },
      {
        name: "SAP Migration",
        // path: "/services/sap-migration",
        icon: faSyncAlt,
        description: "Seamless migration to newer SAP versions or cloud",
        features: [
          "Migration Planning",
          "Data Migration",
          "System Testing",
          "Cut-over Support"
        ]
      },
      {
        name: "SAP Discovery & Evaluation",
        // path: "/services/sap-discovery",
        icon: faSearch,
        description: "Comprehensive assessment of your SAP landscape and needs",
        features: [
          "System Audit",
          "Gap Analysis",
          "Requirements Gathering",
          "Solution Recommendations"
        ]
      },
      {
        name: "SAP Implementation and Rollout",
        // path: "/services/sap-implementation",
        icon: faRocket,
        description: "Complete SAP implementation from planning to go-live",
        features: [
          "Project Management",
          "Configuration & Customization",
          "Testing & Validation",
          "Training & Documentation"
        ]
      },
      {
        name: "SAP Upgrade Services",
        // path: "/services/sap-upgrade",
        icon: faArrowUp,
        description: "Upgrade your SAP systems to latest versions",
        features: [
          "Upgrade Planning",
          "Technical Upgrade",
          "Functional Testing",
          "Post-upgrade Support"
        ]
      },
    ]
  }
];

function ServiceCard({ service }) {
  return (
    <div className="bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition-all duration-300 hover:transform hover:scale-[1.02] border border-gray-700 hover:border-blue-500 group">
      <div className="flex items-start mb-4">
        <div className="p-3 bg-blue-900/30 rounded-lg group-hover:bg-blue-900/50 transition-colors mr-4">
          <FontAwesomeIcon icon={service.icon} className="text-blue-400 text-xl" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
            {service.name}
          </h3>
          <p className="text-gray-400 text-sm mt-1">{service.description}</p>
        </div>
      </div>
      
      <div className="mb-6">
        <h4 className="text-gray-300 text-sm font-semibold mb-2">Key Features:</h4>
        <ul className="space-y-2">
          {service.features.map((feature, index) => (
            <li key={index} className="flex items-center text-gray-400 text-sm">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
              {feature}
            </li>
          ))}
        </ul>
      </div>
      
      {/* <Link
        to={service.path}
        className="inline-flex items-center text-blue-400 hover:text-blue-300 font-medium group-hover:underline transition-colors"
      >
        Learn More
        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </Link> */}
    </div>
  );
}

function ServiceCategory({ category }) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="mb-12">
      <div 
        className="flex items-center justify-between mb-6 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center">
          <div className="p-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg mr-4">
            <FontAwesomeIcon icon={category.icon} className="text-white text-xl" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">{category.category}</h2>
            <p className="text-gray-400">{category.description}</p>
          </div>
        </div>
        <FontAwesomeIcon 
          icon={faChevronDown} 
          className={`text-gray-400 text-lg transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
        />
      </div>
      
      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {category.services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      )}
    </div>
  );
}

function SAPService() {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const heroBgRef = useRef(null); // MOVE heroBgRef HERE to the main component

  useEffect(() => {
    // Parallax scroll effect for video background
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
    
    // Simulate loading for smooth animation
    const timer = setTimeout(() => setHeroLoaded(true), 100);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-black">
        {/* Video Background */}
        <video
          ref={heroBgRef}
          className="absolute inset-0 z-0 w-full h-full object-cover"
          src={globeVideo}
          autoPlay
          loop
          muted
          playsInline
        />
        
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 to-indigo-900/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div
            className={`transition-all duration-700 ${heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-400 to-blue-400 bg-clip-text text-transparent">
                  SAP Services
                </span>
                <br />
                <span className="text-white">
                  That Drive Business Excellence
                </span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Comprehensive SAP solutions and consulting services tailored to
                transform your business operations and maximize your technology
                investment.
              </p>

              <div className="flex gap-4">
                <Link
                  to="/contact"
                  className="px-8 py-4 border border-white/40 rounded-lg font-semibold hover:bg-white/20 transition"
                >
                  Explore Our Services
                </Link>

                <Link
                  to="/contact"
                  className="px-8 py-4 border border-white/40 rounded-lg font-semibold hover:bg-white/20 transition"
                >
                  Contact Our Experts
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Stats Section */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            <div className="bg-gradient-to-br from-blue-900/30 to-blue-900/10 rounded-xl p-6 text-center border border-blue-900/20">
              <div className="text-3xl font-bold text-blue-400 mb-2">50+</div>
              <div className="text-gray-400">SAP Solutions</div>
            </div>
            <div className="bg-gradient-to-br from-purple-900/30 to-purple-900/10 rounded-xl p-6 text-center border border-purple-900/20">
              <div className="text-3xl font-bold text-purple-400 mb-2">5+</div>
              <div className="text-gray-400">Industries Served</div>
            </div>
            <div className="bg-gradient-to-br from-green-900/30 to-green-900/10 rounded-xl p-6 text-center border border-green-900/20">
              <div className="text-3xl font-bold text-green-400 mb-2">100+</div>
              <div className="text-gray-400">Successful Implementations</div>
            </div>
            <div className="bg-gradient-to-br from-orange-900/30 to-orange-900/10 rounded-xl p-6 text-center border border-orange-900/20">
              <div className="text-3xl font-bold text-orange-400 mb-2">24/7</div>
              <div className="text-gray-400">Support Available</div>
            </div>
          </div>

          {/* Services Categories */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-4">
              Our SAP Service Portfolio
            </h2>
            <p className="text-gray-400 text-center max-w-3xl mx-auto mb-12">
              We offer end-to-end SAP services that cover every aspect of your
              digital transformation journey, from strategic planning to ongoing
              support and optimization.
            </p>

            {servicesData.map((category, index) => (
              <ServiceCategory key={index} category={category} />
            ))}
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-blue-900/30 to-indigo-900/30 rounded-2xl p-8 md:p-12 border border-gray-700">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0 md:mr-8">
                <h3 className="text-2xl font-bold mb-2">
                  Ready to Transform Your SAP Landscape?
                </h3>
                <p className="text-gray-300">
                  Let's discuss how our SAP services can drive efficiency and
                  innovation in your organization.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-600 hover:from-blue-700 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg text-center"
                >
                  Get a Free Consultation
                </Link>
                {/* <a
                  href="tel:+1234567890"
                  className="px-6 py-3 border-2 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white font-semibold rounded-lg transition-all duration-300 text-center"
                >
                  Call Now
                </a> */}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-16 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our Implementation Methodology
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Discovery & Planning",
                desc: "Comprehensive analysis and roadmap development",
                color: "from-blue-500 to-blue-700"
              },
              {
                step: "02",
                title: "Design & Configuration",
                desc: "Tailored solution design and system setup",
                color: "from-purple-500 to-purple-700"
              },
              {
                step: "03",
                title: "Implementation & Testing",
                desc: "Deployment with rigorous quality assurance",
                color: "from-green-500 to-green-700"
              },
              {
                step: "04",
                title: "Support & Optimization",
                desc: "Ongoing maintenance and performance enhancement",
                color: "from-orange-500 to-orange-700"
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <span className="text-white font-bold text-xl">
                    {item.step}
                  </span>
                </div>
                <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DashboardFooter />
    </div>
  );
}

export default SAPService;