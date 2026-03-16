import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// Solid icons
import {
  faMapMarkerAlt,
  faPhone,
  faEnvelope,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
// Brand icons (correct import)
import {
  faFacebookF,
  faTwitter,
  faLinkedinIn,
  faYoutube,
  faInstagram,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import logo from "../../src/assets/kredotech.png";
import { Link } from "react-router-dom";

function DashboardFooter() {
  const currentYear = new Date().getFullYear();

  const services = [
    "Dashboard Analytics",
    "Customer Management",
    "Sales Reports",
    "Project Tracking",
    "Lead Management",
    "Settings & Configuration",
  ];

  const company = [
    { label: "About Us", path: "/aboutus" },
    { label: "Blog", path: "/blog" },
    { label: "Partners", path: "/partners" },
    { label: "Contact", path: "/contact" },
  ];

  const resources = [
    "Documentation",
    "API Reference",
    "Tutorials",
    "FAQ",
    "Community",
    "Status",
  ];

  const contactInfo = [
    {
      icon: faMapMarkerAlt,
      text: "Jhunjhunu, Rajasthan, India - 333001",
    },
    {
      icon: faPhone,
      text: "+91 63770 87151",
    },
    {
      icon: faEnvelope,
      text: "contact@kredotech.com",
    },
  ];

  const socialLinks = [
    { icon: faFacebookF, url: "#", label: "Facebook" },
    { icon: faTwitter, url: "#", label: "Twitter" },
    { icon: faLinkedinIn, url: "#", label: "LinkedIn" },
    { icon: faYoutube, url: "#", label: "YouTube" },
    { icon: faInstagram, url: "#", label: "Instagram" },
  ];
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className=" mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info Column */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <img
                src={logo}
                alt="Duralux Logo"
                className="w-50 h-50 rounded-lg object-contain "
              />
 
            </div>

            <p className="text-gray-400 leading-relaxed">
              Professional business dashboard solution for modern enterprises.
              Streamline operations, analyze data, and drive growth with our
              comprehensive admin platform.
            </p>

            {/* Social Links */}
            <div className="flex space-x-4 pt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-gray-800 hover:bg-blue-600 flex items-center justify-center transition-colors duration-300"
                >
                  <FontAwesomeIcon icon={social.icon} />
                </a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6 pb-2 border-b border-gray-700">
              Our Services
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="flex items-center text-gray-400 hover:text-white transition-colors group"
                  >
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className="text-blue-500 text-xs mr-3 group-hover:translate-x-1 transition-transform"
                    />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6 pb-2 border-b border-gray-700">
              Company
            </h3>
            <ul className="space-y-3">
              {company.map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.path}
                    onClick={scrollToTop}
                    className="flex items-center text-gray-400 hover:text-white transition-colors group"
                  >
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className="text-blue-500 text-xs mr-3 group-hover:translate-x-1 transition-transform"
                    />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-6 pb-2 border-b border-gray-700">
              Contact Us
            </h3>
            <ul className="space-y-4">
              {contactInfo.map((contact, index) => (
                <li key={index} className="flex items-start">
                  <FontAwesomeIcon
                    icon={contact.icon}
                    className="text-blue-500 mt-1 mr-4 flex-shrink-0"
                  />
                  <span className="text-gray-400 hover:text-white transition-colors">
                    {contact.text}
                  </span>
                </li>
              ))}
            </ul>

            {/* Newsletter Subscription */}
            <div className="mt-8">
              <h4 className="text-white font-medium mb-3">
                Subscribe to Newsletter
              </h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-grow px-4 py-3 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
                <button className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-r-lg transition-colors">
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                We'll never share your email with anyone else.
              </p>
            </div>
          </div>
        </div>

        {/* Resources Section - Additional row like Accely.com */}
        {/* <div className="mt-12 pt-10 border-t border-gray-800">
          <h3 className="text-xl font-semibold text-white mb-6 text-center">
            Resources
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {resources.map((resource, index) => (
              <a
                key={index}
                href="#"
                className="bg-gray-800 hover:bg-gray-700 rounded-lg px-4 py-3 text-center transition-colors"
              >
                {resource}
              </a>
            ))}
          </div>
        </div> */}
      </div>

      {/* Bottom Footer */}
      <div className="bg-gray-950 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            {/* Copyright */}
            <div className="text-gray-500 text-sm">
              © {currentYear}{" "}
              <span className="text-white font-semibold">Kredotech</span>. All
              rights reserved.
            </div>

            {/* Links */}
            <div className="flex flex-wrap justify-center gap-6 mt-4 md:mt-0">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                Terms & Conditions
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                Cookie Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                GDPR Compliance
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                Sitemap
              </a>
            </div>

            {/* Certifications */}
            <div className="mt-4 md:mt-0 flex items-center space-x-4">
              <div className="text-xs text-gray-500">ISO 27001 Certified</div>
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                SSL
              </div>
            </div>
          </div>

          {/* Additional Info like reference sites */}
          <div className="mt-6 pt-6 border-t border-gray-900 text-center text-xs text-gray-600">
            <p>
              Kredo Tech Solutions is a registered company based in Jaipur,
              Rajasthan, India. All trademarks, logos, and brand names are the
              property of their respective owners.
            </p>
            <p className="mt-2">
              GSTIN: 08AABCU9603R1Z1 • CIN: U72900RJ2023PTC080123
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default DashboardFooter;
