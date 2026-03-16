import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faChevronDown,
  faEnvelope,
  faInfoCircle,
  faBars,
  faTimes,
  faSearch,
  faUserCircle,
  faCogs,
} from "@fortawesome/free-solid-svg-icons";
import logo from "../../src/assets/kredotech.png";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const toggleDropdown = (menu) => {
    if (window.innerWidth <= 768) {
      setActiveDropdown(activeDropdown === menu ? null : menu);
    }
  };

  const navigationItems = [
    {
      name: "Solutions",
      icon: faHome,
      path: "/sapSolutions",  
      type: "link",  
    },
    {
      name: "Services",
      icon: faCogs,
      path: "/sapService",  
      type: "link",  
    },
    {
      name: "About Us",
      icon: faInfoCircle,
      path: "/aboutus",
      type: "link",
    },
    {
      name: "Contact",
      icon: faEnvelope,
      path: "/contact",
      type: "link",
    },
  ];

  return (
    <>
      {/* Main Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-gray-900 shadow-xl border-b border-gray-800"
            : "bg-gray-900/95 backdrop-blur-sm border-b border-gray-800"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo Section */}
            <div className="flex items-center">
              <button
                onClick={() => navigate("/")}
                className="flex items-center space-x-3 focus:outline-none group"
              >
                <img
                  src={logo}
                  alt="Kredo Tech Logo"
                  className="w-30 h-40 rounded-lg object-contain group-hover:scale-105 transition-transform"
                />
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navigationItems.map((item) => (
                <div key={item.name} className="relative group">
                  {item.type === "link" ? (
                    <Link
                      to={item.path}
                      className={`flex items-center px-4 py-2 rounded-lg transition-all duration-300 ${
                        location.pathname === item.path
                          ? "text-white shadow-lg border border-blue-600"
                          : "text-gray-300 hover:text-white hover:bg-gray-800"
                      }`}
                    >
                      <FontAwesomeIcon
                        icon={item.icon}
                        className="mr-2 text-sm"
                      />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  ) : (
                    <>
                      {/* Button for dropdown items (if any remain) */}
                      <button
                        className={`flex items-center px-4 py-2 rounded-lg transition-all duration-300 ${
                          activeDropdown === item.name.toLowerCase()
                            ? "text-white bg-blue-600 shadow-lg"
                            : "text-gray-300 hover:text-white hover:bg-gray-800"
                        }`}
                      >
                        <FontAwesomeIcon
                          icon={item.icon}
                          className="mr-2 text-sm"
                        />
                        <span className="font-medium">{item.name}</span>
                        <FontAwesomeIcon
                          icon={faChevronDown}
                          className="ml-2 text-xs transition-transform group-hover:rotate-180 duration-300"
                        />
                      </button>

                      {/* NORMAL DROPDOWN (if any remain) */}
                      {item.type === "dropdown" && (
                        <div
                          className="absolute left-0 mt-2 w-56 bg-gray-800 rounded-xl shadow-2xl border border-gray-700
        opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-10"
                        >
                          {item.items.map((subItem) => (
                            <Link
                              key={subItem.name}
                              to={subItem.path}
                              className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-700
              first:rounded-t-xl last:rounded-b-xl transition-colors"
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      )}

                      {/* MEGA MENU (if any remain) */}
                      {item.type === "mega" && (
                        <div
                          className="absolute left-1/2 top-full mt-4   -translate-x-1/2
                                  bg-black rounded-2xl shadow-2xl border border-gray-700
                                  opacity-0 invisible group-hover:opacity-100 group-hover:visible
                                     transition-all duration-300 z-10"
                        >
                          <div className="flex  gap-10 p-10">
                            {item.sections.map((section) => (
                              <div key={section.title}>
                                <h4 className="text-gray-400 text-lg font-light mb-4">
                                  {section.title}
                                </h4>

                                <ul className="space-y-3">
                                  {section.items.map((subItem) => (
                                    <li key={subItem.name}>
                                      <Link
                                        to={subItem.path}
                                        className="block text-white text-sm hover:text-blue-400 transition-colors"
                                      >
                                        {subItem.name}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>

            {/* Right Section - Actions */}
            <div className="flex items-center space-x-4">
              {/* Search Button */}
              {/* <button className="p-2 text-gray-300 hover:text-white rounded-full hover:bg-gray-800 transition-colors">
                <FontAwesomeIcon icon={faSearch} />
              </button> */}

              {/* Contact/CTA Button */}
              <button
                onClick={() => navigate("/contact")}
                className="hidden md:inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:scale-105 shadow-md"
              >
                Get Started
              </button>

              {/* Mobile Menu Toggle */}
              <button
                className="md:hidden p-2 text-gray-300 hover:text-white rounded-lg hover:bg-gray-800 transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <FontAwesomeIcon
                  icon={isMobileMenuOpen ? faTimes : faBars}
                  size="lg"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden bg-gray-900 border-t border-gray-800 transition-all duration-300 ${
            isMobileMenuOpen
              ? "max-h-screen opacity-100"
              : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <div className="px-4 py-4 space-y-1">
            {navigationItems.map((item) => (
              <div key={item.name}>
                <Link
                  to={item.path}
                  className={`flex items-center px-4 py-3 rounded-lg transition-colors ${
                    location.pathname === item.path
                      ? "border border-blue-600 text-white"
                      : "text-gray-300 hover:text-white hover:bg-gray-800"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <FontAwesomeIcon icon={item.icon} className="mr-3" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              </div>
            ))}

 

            {/* Mobile CTA Button */}
            <div className="pt-4 px-4">
              <button
                onClick={() => {
                  navigate("/contact");
                  setIsMobileMenuOpen(false);
                }}
                className="w-full px-5 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-lg transition-colors shadow-md"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer to prevent content from being hidden under fixed navbar */}
      <div className="h-16"></div>
    </>
  );
}

export default Navbar;