import React, { useEffect, useState, useCallback, useRef } from "react";
import Navbar from "../Utility/Navbar";
import DashboardFooter from "../Utility/Footer";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faCloud,
  faChartLine,
  faShoppingCart,
  faCogs,
  faUsers,
  faRobot,
  faLeaf,
  faArchive,
  faLaptopCode,
  faDatabase,
  faMoneyBillWave,
  faClipboardCheck,
  faUsersCog,
  faChartBar,
  faBrain,
  faRecycle,
  faCar,
  faFileContract,
  faCubes,
  faGlobe,
  faIndustry,
  faChevronDown,
  faArrowRight
} from "@fortawesome/free-solid-svg-icons";
import globeVideo from "../assets/globe.mp4";

// Solutions data from your navbar structure
const solutionsData = [
  {
    category: "SAP ERP",
    icon: faDatabase,
    description: "Comprehensive enterprise resource planning solutions",
    color: "from-blue-600 to-blue-800",
    solutions: [
      {
        name: "SAP S/4HANA",
        // path: "/solutions/sap-s4hana",
        icon: faDatabase,
        description: "Next-generation ERP suite with real-time analytics",
        features: [
          "Real-time analytics and reporting",
          "Simplified data model",
          "Cloud and on-premise deployment",
          "Industry-specific solutions"
        ]
      },
      {
        name: "SAP Public Cloud",
        // path: "/solutions/sap-public-cloud",
        icon: faCloud,
        description: "Cloud-based ERP for scalable business operations",
        features: [
          "Multi-tenant cloud architecture",
          "Automatic updates and patches",
          "Pay-as-you-go pricing",
          "Global accessibility"
        ]
      },
      {
        name: "SAP Private Cloud",
        // path: "/solutions/sap-private-cloud",
        icon: faCloud,
        description: "Dedicated cloud environment for enterprise needs",
        features: [
          "Single-tenant dedicated environment",
          "Enhanced security and compliance",
          "Customizable infrastructure",
          "Hybrid deployment options"
        ]
      },
    ]
  },
  {
    category: "SAP Analytics Cloud",
    icon: faChartLine,
    description: "Advanced analytics and planning solutions",
    color: "from-green-600 to-green-800",
    solutions: [
      {
        name: "SAP Business Data Cloud",
        // path: "/solutions/sap-business-data-cloud",
        icon: faGlobe,
        description: "Unified data foundation for enterprise analytics",
        features: [
          "Centralized data management",
          "Real-time data processing",
          "Data governance and quality",
          "Cross-system integration"
        ]
      },
      {
        name: "Financial Management",
        // path: "/solutions/financial-management",
        icon: faMoneyBillWave,
        description: "Comprehensive financial planning and analysis",
        features: [
          "Budgeting and forecasting",
          "Financial reporting",
          "Profitability analysis",
          "Consolidation automation"
        ]
      },
      {
        name: "SAP SAC Planning",
        // path: "/solutions/sap-sac-planning",
        icon: faClipboardCheck,
        description: "Integrated business planning and simulation",
        features: [
          "Driver-based planning",
          "What-if scenario analysis",
          "Collaborative planning",
          "Predictive forecasting"
        ]
      },
      {
        name: "SAP Group Reporting",
        // path: "/solutions/sap-group-reporting",
        icon: faChartBar,
        description: "Consolidated financial reporting for groups",
        features: [
          "Automatic consolidation",
          "Intercompany elimination",
          "Local GAAP compliance",
          "Real-time reporting"
        ]
      },
      {
        name: "SAP PaPM",
        // path: "/solutions/sap-papm",
        icon: faCubes,
        description: "Profitability and performance management",
        features: [
          "Cost allocation modeling",
          "Profitability analysis",
          "Performance measurement",
          "Regulatory compliance"
        ]
      },
    ]
  },
  {
    category: "SAP Customer Experience",
    icon: faShoppingCart,
    description: "End-to-end customer engagement solutions",
    color: "from-purple-600 to-purple-800",
    solutions: [
      {
        name: "SAP Commerce Cloud",
        // path: "/solutions/sap-commerce-cloud",
        icon: faShoppingCart,
        description: "Omnichannel commerce platform",
        features: [
          "Unified commerce experience",
          "Personalized customer journeys",
          "AI-driven recommendations",
          "Scalable architecture"
        ]
      },
      {
        name: "SAP Sales Cloud",
        // path: "/solutions/sap-sales-cloud",
        icon: faUsers,
        description: "Intelligent sales automation",
        features: [
          "Lead and opportunity management",
          "Sales forecasting",
          "Mobile sales enablement",
          "AI-powered insights"
        ]
      },
      {
        name: "SAP Service Cloud",
        // path: "/solutions/sap-service-cloud",
        icon: faUsersCog,
        description: "Customer service and support",
        features: [
          "Case management",
          "Knowledge base",
          "Omnichannel support",
          "Self-service portals"
        ]
      },
      {
        name: "SAP Emarsys",
        // path: "/solutions/sap-emarsys",
        icon: faChartLine,
        description: "Customer engagement platform",
        features: [
          "Marketing automation",
          "Personalized campaigns",
          "Cross-channel marketing",
          "Customer loyalty programs"
        ]
      },
    ]
  },
  {
    category: "SAP BTP",
    icon: faCogs,
    description: "Business Technology Platform solutions",
    color: "from-orange-600 to-orange-800",
    solutions: [
      {
        name: "SAP CPI",
        // path: "/solutions/sap-cpi",
        icon: faGlobe,
        description: "Cloud Platform Integration",
        features: [
          "Pre-built integration content",
          "API management",
          "Data integration",
          "Process orchestration"
        ]
      },
      {
        name: "SAP Build Apps",
        // path: "/solutions/sap-build-apps",
        icon: faLaptopCode,
        description: "Low-code application development",
        features: [
          "Visual development",
          "Drag-and-drop interface",
          "Mobile-first approach",
          "SAP integration"
        ]
      },
      {
        name: "SAP Mobility",
        // path: "/solutions/sap-mobility",
        icon: faIndustry,
        description: "Mobile enterprise solutions",
        features: [
          "Mobile app development",
          "Offline capabilities",
          "Device management",
          "Security features"
        ]
      },
    ]
  },
  {
    category: "SAP SuccessFactors",
    icon: faUsers,
    description: "Human capital management solutions",
    color: "from-pink-600 to-pink-800",
    solutions: [
      {
        name: "Core HR and Payroll",
        // path: "/solutions/core-hr-payroll",
        icon: faUsers,
        description: "Complete HR and payroll management",
        features: [
          "Employee data management",
          "Payroll processing",
          "Benefits administration",
          "Compliance management"
        ]
      },
      {
        name: "Talent Management",
        // path: "/solutions/talent-management",
        icon: faChartBar,
        description: "End-to-end talent management",
        features: [
          "Recruitment and onboarding",
          "Performance management",
          "Learning and development",
          "Succession planning"
        ]
      },
      {
        name: "Workforce Management",
        // path: "/solutions/workforce-management",
        icon: faUsersCog,
        description: "Workforce planning and analytics",
        features: [
          "Workforce planning",
          "Time and attendance",
          "Scheduling optimization",
          "Labor analytics"
        ]
      },
      {
        name: "Performance & Goals",
        // path: "/solutions/performance-goals",
        icon: faClipboardCheck,
        description: "Performance management system",
        features: [
          "Goal setting and tracking",
          "Continuous feedback",
          "Performance reviews",
          "Development planning"
        ]
      },
      {
        name: "Workforce Analytics",
        // path: "/solutions/workforce-analytics",
        icon: faChartLine,
        description: "Data-driven HR insights",
        features: [
          "Predictive analytics",
          "Workforce forecasting",
          "Diversity and inclusion metrics",
          "Turnover analysis"
        ]
      },
      {
        name: "AI for Human Resources",
        // path: "/solutions/ai-hr",
        icon: faBrain,
        description: "AI-powered HR solutions",
        features: [
          "Intelligent recruiting",
          "Skills gap analysis",
          "Employee sentiment analysis",
          "Predictive attrition"
        ]
      },
    ]
  },
  {
    category: "Artificial Intelligence",
    icon: faRobot,
    description: "AI-powered business solutions",
    color: "from-yellow-600 to-yellow-800",
    solutions: [
      {
        name: "SAP Business AI",
        // path: "/solutions/sap-business-ai",
        icon: faBrain,
        description: "Enterprise AI integration",
        features: [
          "AI-powered insights",
          "Automated processes",
          "Predictive analytics",
          "Natural language processing"
        ]
      },
    ]
  },
  {
    category: "Sustainability Solutions",
    icon: faLeaf,
    description: "Environmental and governance solutions",
    color: "from-emerald-600 to-emerald-800",
    solutions: [
      {
        name: "SAP Sustainability",
        // path: "/solutions/sap-sustainability",
        icon: faLeaf,
        description: "Comprehensive sustainability management",
        features: [
          "Carbon footprint tracking",
          "ESG reporting",
          "Supply chain sustainability",
          "Regulatory compliance"
        ]
      },
      {
        name: "ESG Consulting",
        // path: "/solutions/esg-consulting",
        icon: faRecycle,
        description: "Environmental, Social, Governance consulting",
        features: [
          "ESG strategy development",
          "Risk assessment",
          "Stakeholder engagement",
          "Reporting framework setup"
        ]
      },
      {
        name: "SAP E-Mobility",
        // path: "/solutions/sap-e-mobility",
        icon: faCar,
        description: "Electric vehicle and mobility solutions",
        features: [
          "EV charging management",
          "Fleet optimization",
          "Energy management",
          "Mobility analytics"
        ]
      },
    ]
  },
  {
    category: "ECM Solutions",
    icon: faArchive,
    description: "Enterprise Content Management",
    color: "from-indigo-600 to-indigo-800",
    solutions: [
      {
        name: "Hyland OnBase",
        // path: "/solutions/hyland-onbase",
        icon: faArchive,
        description: "Enterprise content management platform",
        features: [
          "Document management",
          "Workflow automation",
          "Records management",
          "Case management"
        ]
      },
      {
        name: "Hyland Alfresco",
        // path: "/solutions/hyland-alfresco",
        icon: faFileContract,
        description: "Open source content services",
        features: [
          "Content collaboration",
          "Process automation",
          "Digital asset management",
          "Compliance solutions"
        ]
      },
      {
        name: "Hyland Nuxeo",
        // path: "/solutions/hyland-nuxeo",
        icon: faCubes,
        description: "Cloud-native content services",
        features: [
          "Scalable architecture",
          "AI-powered content insights",
          "Low-code development",
          "Multi-cloud deployment"
        ]
      },
      {
        name: "Hyland IDP",
        // path: "/solutions/hyland-idp",
        icon: faBrain,
        description: "Intelligent document processing",
        features: [
          "AI-based data extraction",
          "Document classification",
          "Process automation",
          "Quality validation"
        ]
      },
    ]
  },
  {
    category: "Other Technologies",
    icon: faLaptopCode,
    description: "Emerging and complementary technologies",
    color: "from-gray-600 to-gray-800",
    solutions: [
      {
        name: "Digital Transformation",
        // path: "/solutions/digital-transformation",
        icon: faIndustry,
        description: "Comprehensive digital transformation services",
        features: [
          "Digital strategy development",
          "Process digitization",
          "Technology modernization",
          "Change management"
        ]
      },
      {
        name: "RPA Software",
        // path: "/solutions/rpa-software",
        icon: faRobot,
        description: "Robotic Process Automation",
        features: [
          "Process automation",
          "AI integration",
          "Analytics and reporting",
          "Scalable deployment"
        ]
      },
      {
        name: "Blockchain Technology",
        // path: "/solutions/blockchain",
        icon: faCubes,
        description: "Blockchain-based solutions",
        features: [
          "Smart contracts",
          "Supply chain traceability",
          "Digital identity",
          "Secure transactions"
        ]
      },
      {
        name: "Internet of Things",
        // path: "/solutions/iot",
        icon: faGlobe,
        description: "IoT integration and solutions",
        features: [
          "Device connectivity",
          "Real-time monitoring",
          "Predictive maintenance",
          "Data analytics"
        ]
      },
    ]
  }
];

function SolutionCard({ solution }) {
  return (
    <div className="bg-gray-800 rounded-xl p-6 hover:bg-gray-700 transition-all duration-300 hover:transform hover:scale-[1.02] border border-gray-700 hover:border-blue-500 group">
      <div className="flex items-start mb-4">
        <div className="p-3 bg-blue-900/30 rounded-lg group-hover:bg-blue-900/50 transition-colors mr-4">
          <FontAwesomeIcon icon={solution.icon} className="text-blue-400 text-xl" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
            {solution.name}
          </h3>
          <p className="text-gray-400 text-sm mt-1">{solution.description}</p>
        </div>
      </div>
      
      <div className="mb-6">
        <h4 className="text-gray-300 text-sm font-semibold mb-2">Key Features:</h4>
        <ul className="space-y-2">
          {solution.features.map((feature, index) => (
            <li key={index} className="flex items-center text-gray-400 text-sm">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></div>
              {feature}
            </li>
          ))}
        </ul>
      </div>
      
      {/* <Link
        to={solution.path}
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

function SolutionCategory({ category }) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="mb-12">
      <div 
        className="flex items-center justify-between mb-6 cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center">
          <div className={`p-3 bg-gradient-to-r ${category.color} rounded-lg mr-4`}>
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
          {category.solutions.map((solution, index) => (
            <SolutionCard key={index} solution={solution} />
          ))}
        </div>
      )}
    </div>
  );
}

function SAPSolution() {
  const [heroLoaded, setHeroLoaded] = useState(false);
  const heroBgRef = useRef(null);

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
        
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-purple-900/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div
            className={`transition-all duration-700 ${heroLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-400 to-blue-400 bg-clip-text text-transparent">
                  SAP Solutions
                </span>
                <br />
                <span className="text-white">
                  Powering Digital Transformation
                </span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Comprehensive SAP solutions that transform your business operations, 
                drive innovation, and maximize your technology investment across 
                every aspect of your enterprise.
              </p>

              <div className="flex gap-4">
                <button 
                  onClick={() => document.getElementById('solutions').scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 border border-white/40 rounded-lg font-semibold hover:bg-white/20 transition"
                >
                  Explore Our Solutions
                </button>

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

      {/* Stats Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-center mb-4">
              Our Comprehensive SAP Solution Portfolio
            </h2>
            <p className="text-gray-400 text-center max-w-3xl mx-auto mb-12">
              Discover our extensive range of SAP solutions designed to address every 
              business need, from core ERP to cutting-edge technologies like AI and IoT.
            </p>

            {solutionsData.map((category, index) => (
              <SolutionCategory key={index} category={category} />
            ))}
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-2xl p-8 md:p-12 border border-gray-700">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0 md:mr-8">
                <h3 className="text-2xl font-bold mb-2">
                  Ready to Transform Your Business with SAP?
                </h3>
                <p className="text-gray-300">
                  Let's discuss how our comprehensive SAP solutions can drive innovation, 
                  efficiency, and growth in your organization.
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
            Our Solution Implementation Approach
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Assessment & Planning",
                desc: "Comprehensive analysis and solution roadmap",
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
                desc: "Ongoing enhancement and performance tuning",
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

export default SAPSolution;