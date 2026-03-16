import React, { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMapMarkerAlt,
  faPhone,
  faEnvelope,
  faClock,
  faBuilding,
  faPaperPlane,
  faCheckCircle,
  faGlobe,
  faExclamationCircle,
  faSpinner
} from "@fortawesome/free-solid-svg-icons";
import Navbar from "../Utility/Navbar";
import DashboardFooter from "../Utility/Footer";
import bgImage from "../assets/327388.jpg";
import { motion } from "framer-motion";

function ContactPage() {
  const heroBgRef = useRef(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
    companyName: "",
    contactNo: ""
  });
  
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroBgRef.current) return;

      const scrollTop = window.scrollY;
      const baseSize = 250;
      const newSize = Math.max(130, baseSize - scrollTop / 4);
      const blur = Math.min(6, scrollTop / 150);
      const opacity = Math.max(0.4, 1 - scrollTop / 900);

      heroBgRef.current.style.backgroundSize = `${newSize}%`;
      heroBgRef.current.style.filter = `blur(${blur}px)`;
      heroBgRef.current.style.opacity = opacity;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Validation function
  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[\d\s\+\-\(\)]{10,}$/;
    
    if (!formData.fullName.trim()) newErrors.fullName = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    if (!formData.contactNo.trim()) {
      newErrors.contactNo = "Phone number is required";
    } else if (!phoneRegex.test(formData.contactNo)) {
      newErrors.contactNo = "Please enter a valid phone number";
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // Mark all fields as touched to show errors
      setTouched({
        fullName: true,
        email: true,
        subject: true,
        message: true,
        companyName: false,
        contactNo: true,
      });
      
      // Scroll to first error
      const firstErrorField = Object.keys(validationErrors)[0];
      const element = document.querySelector(`[name="${firstErrorField}"]`);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
        element.focus();
      }
      
      return;
    }
    
    // If validation passes, submit to API
    setIsSubmitting(true);
    setSubmitStatus(null);
   
    
    try {
      const response = await fetch("http://172.16.12.38:8080/kredotech/save-contact-us", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "text/plain, */*"
        },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          companyName: formData.companyName.trim(),
          contactNo: formData.contactNo.trim()
        })
      });
      
      if (response.ok) {
        setSubmitStatus('success');
        
        // Reset form and errors
        setFormData({
          fullName: "",
          email: "",
          subject: "",
          message: "",
          companyName: "",
          contactNo: "",
        });
        setErrors({});
        setTouched({});
      } else {
        throw new Error(`Server error: ${response.status}`);
      }
      
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true
    }));
    
    // Validate single field on blur
    const validationErrors = validateForm();
    setErrors(prev => ({
      ...prev,
      [name]: validationErrors[name] || null
    }));
  };

  const getInputClasses = (fieldName) => {
    const hasError = errors[fieldName] && touched[fieldName];
    const baseClasses = "w-full px-6 py-4 bg-white/5 backdrop-blur-sm border rounded-xl text-white placeholder-gray-400 focus:outline-none transition-all group-hover:border-blue-500/30";
    
    if (hasError) {
      return `${baseClasses} border-red-500 focus:ring-2 focus:ring-red-500 focus:border-transparent`;
    }
    
    return `${baseClasses} border-white/10 focus:ring-2 focus:ring-blue-500 focus:border-transparent`;
  };

  const offices = [
    {
      city: "Thane",
      state: "Maharashtra",
      country: "India",
      address: "Unit 301–305, Business Bay, Pokhran Road No. 2, Thane (W)",
      phone: "+91 22 1234 5678",
      email: "thane@kredotech.com",
      hours: "Mon – Fri | 9:00 AM – 6:00 PM IST",
      features: ["SAP Consulting Hub", "Operations Center", "Client Solutions"],
      color: "blue"
    },
    {
      city: "Jaipur",
      state: "Rajasthan",
      country: "India",
      address: "Level 5, TechHub One, JLN Marg, Jaipur",
      phone: "+91 141 123 4567",
      email: "jaipur@kredotech.com",
      hours: "Mon – Fri | 9:00 AM – 6:00 PM IST",
      features: ["R&D Center", "Training Facilities", "Regional HQ"],
      color: "green"
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />

      {/* HERO SECTION WITH PARALLAX ZOOM - Enhanced */}
      <section className="relative h-[80vh] overflow-hidden">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900/30 to-gray-900 z-0"></div>
        
        {/* Animated Grid */}
        <div className="absolute inset-0 opacity-10 z-0">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(to right, #3b82f6 1px, transparent 1px),
                            linear-gradient(to bottom, #3b82f6 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
        
        {/* Background Image with Parallax */}
        <div
          ref={heroBgRef}
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundSize: "250%",
            filter: "blur(0px)",
            transition: "background-size 0.1s linear",
          }}
        />

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl z-0"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl z-0"></div>

        {/* Content */}
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-flex items-center px-4 py-2 bg-blue-600/20 border border-blue-400/40 rounded-full text-blue-300 text-sm font-semibold mb-6">
                GET IN TOUCH
              </span>
              
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Connect with Our
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  Global Offices
                </span>
              </h1>
              
              <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10">
                Connect with our teams across India. We support enterprises with
                IT staffing, SAP consulting, and managed delivery services.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap justify-center gap-8 mt-12">
                {[
                  { number: "24/7", label: "Support" },
                  { number: "2hr", label: "Avg. Response" },
                  { number: "100%", label: "Client Satisfaction" },
                  { number: "5+", label: "Years Experience" }
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-blue-400">{stat.number}</div>
                    <div className="text-sm text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM SECTION */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(45deg, #3b82f6 1px, transparent 1px),
                            linear-gradient(-45deg, #3b82f6 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left Column - Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-10">
                <span className="inline-flex items-center px-4 py-2 bg-blue-600/20 border border-blue-400/40 rounded-full text-blue-300 text-sm font-semibold mb-4">
                  SEND US A MESSAGE
                </span>
                <h2 className="text-4xl font-bold mb-6">
                  Let's Start a
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                    Conversation
                  </span>
                </h2>
                <p className="text-gray-300">
                  Have questions about our SAP consulting or IT staffing services? 
                  Fill out the form and our team will get back to you within 2 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="group">
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Your Name *"
                      className={getInputClasses("fullName")}
                      required
                      disabled={isSubmitting}
                    />
                    {errors.fullName && touched.fullName && (
                      <div className="flex items-center mt-2 text-red-400 text-sm">
                        <FontAwesomeIcon icon={faExclamationCircle} className="mr-2" />
                        {errors.fullName}
                      </div>
                    )}
                  </div>
                  
                  <div className="group">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Your Email *"
                      className={getInputClasses("email")}
                      required
                      disabled={isSubmitting}
                    />
                    {errors.email && touched.email && (
                      <div className="flex items-center mt-2 text-red-400 text-sm">
                        <FontAwesomeIcon icon={faExclamationCircle} className="mr-2" />
                        {errors.email}
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="group">
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Company Name *"
                      className={getInputClasses("companyName")}
                      disabled={isSubmitting}
                    />
                    {errors.companyName && touched.companyName && (
                      <div className="flex items-center mt-2 text-red-400 text-sm">
                        <FontAwesomeIcon icon={faExclamationCircle} className="mr-2" />
                        {errors.companyName}
                      </div>
                    )}
                  </div>
                  
                  <div className="group">
                    <input
                      type="tel"
                      name="contactNo"
                      value={formData.contactNo}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Phone Number *"
                      className={getInputClasses("contactNo")}
                      disabled={isSubmitting}
                    />
                    {errors.contactNo && touched.contactNo && (
                      <div className="flex items-center mt-2 text-red-400 text-sm">
                        <FontAwesomeIcon icon={faExclamationCircle} className="mr-2" />
                        {errors.contactNo}
                      </div>
                    )}
                  </div>
                </div>

                <div className="group">
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Subject *"
                    className={getInputClasses("subject")}
                    required
                    disabled={isSubmitting}
                  />
                  {errors.subject && touched.subject && (
                    <div className="flex items-center mt-2 text-red-400 text-sm">
                      <FontAwesomeIcon icon={faExclamationCircle} className="mr-2" />
                      {errors.subject}
                    </div>
                  )}
                </div>

                <div className="group">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Your Message *"
                    rows={6}
                    className={getInputClasses("message")}
                    required
                    disabled={isSubmitting}
                  />
                  {errors.message && touched.message && (
                    <div className="flex items-center mt-2 text-red-400 text-sm">
                      <FontAwesomeIcon icon={faExclamationCircle} className="mr-2" />
                      {errors.message}
                    </div>
                  )}
                </div>

                <motion.button
                  type="submit"
                  whileHover={!isSubmitting ? { scale: 1.05 } : {}}
                  whileTap={!isSubmitting ? { scale: 0.95 } : {}}
                  disabled={isSubmitting}
                  className={`w-full px-8 py-5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-xl transition-all duration-300 flex items-center justify-center ${
                    isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-2xl hover:shadow-blue-500/30'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <FontAwesomeIcon icon={faSpinner} className="animate-spin mr-3" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <FontAwesomeIcon icon={faPaperPlane} className="ml-3 transition-transform group-hover:translate-x-2" />
                    </>
                  )}
                </motion.button>

                {/* Status Messages */}
                {submitStatus && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-xl text-center border ${
                      submitStatus === 'success' 
                        ? 'bg-green-500/20 border-green-500/40 text-green-300' 
                        : 'bg-red-500/20 border-red-500/40 text-red-300'
                    }`}
                  >
                    {submitStatus === 'success' 
                      ? "Message sent successfully! We'll contact you soon." 
                      : "Failed to send message. Please try again."}
                  </motion.div>
                )}
              </form>
            </motion.div>

            {/* Right Column - Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-10"
            >
              {/* Quick Contact Info */}
              <div className="bg-gradient-to-br from-blue-900/20 to-purple-900/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-bold mb-6">Quick Contact</h3>
                
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center">
                      <FontAwesomeIcon icon={faPhone} className="text-blue-400" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Emergency Support</p>
                      <p className="text-lg font-semibold">+1 (555) 123-4567</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-green-600/20 flex items-center justify-center">
                      <FontAwesomeIcon icon={faEnvelope} className="text-green-400" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">General Inquiries</p>
                      <p className="text-lg font-semibold">info@kredotech.com</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-purple-600/20 flex items-center justify-center">
                      <FontAwesomeIcon icon={faClock} className="text-purple-400" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Business Hours</p>
                      <p className="text-lg font-semibold">Mon - Fri: 9AM - 6PM IST</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Why Contact Us */}
              <div className="bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-bold mb-6">Why Contact Us?</h3>
                
                <ul className="space-y-4">
                  {[
                    "Expert SAP Consulting Solutions",
                    "Dedicated IT Staffing Services",
                    "24/7 Technical Support",
                    "Free Initial Consultation",
                    "Customized Enterprise Solutions",
                    "Rapid Response Guarantee"
                  ].map((item, index) => (
                    <li key={index} className="flex items-center">
                      <FontAwesomeIcon icon={faCheckCircle} className="text-green-400 mr-3" />
                      <span className="text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Global Presence */}
              <div className="bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-cyan-600/20 flex items-center justify-center">
                    <FontAwesomeIcon icon={faGlobe} className="text-cyan-400" />
                  </div>
                  <h3 className="text-2xl font-bold">Global Presence</h3>
                </div>
                
                <p className="text-gray-300 mb-4">
                  Serving clients across 20+ countries with local expertise and global standards.
                </p>
                
                <a 
                  href="/locations" 
                  className="inline-flex items-center text-blue-400 hover:text-blue-300"
                >
                  View All Locations
                  <span className="ml-2 transition-transform group-hover:translate-x-2">→</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MAP SECTION - Enhanced */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900/10 to-gray-900"></div>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="inline-flex items-center px-4 py-2 bg-blue-600/20 border border-blue-400/40 rounded-full text-blue-300 text-sm font-semibold mb-4">
              OUR LOCATIONS
            </span>
            <h2 className="text-4xl font-bold mb-6">
              Find Us on the
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Global Map
              </span>
            </h2>
          </div>
          
          <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl h-[500px] backdrop-blur-sm">
            <iframe
              title="Kredo Tech Offices Map"
              src="https://www.google.com/maps?q=Thane,Maharashtra,India|Jaipur,Rajasthan,India&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* OFFICES GRID - Enhanced */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900"></div>
        
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-flex items-center px-4 py-2 bg-green-600/20 border border-green-400/40 rounded-full text-green-300 text-sm font-semibold mb-4">
              GLOBAL OFFICES
            </span>
            <h2 className="text-4xl font-bold mb-6">
              Our
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
                Office Locations
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {offices.map((office, index) => {
              const colorMap = {
                blue: { primary: "blue", light: "600", text: "400", feature: "300" },
                green: { primary: "green", light: "600", text: "400", feature: "300" }
              };
              const c = colorMap[office.color];
              const colors = {
                hoverBorder: `hover:border-${c.primary}-500/50`,
                bgLight: `bg-${c.primary}-${c.light}/20`,
                text: `text-${c.primary}-${c.text}`,
                border: `border-${c.primary}-500/30`,
                bgFeature: `bg-${c.primary}-${c.light}/10`,
                borderFeature: `border-${c.primary}-500/20`,
                textFeature: `text-${c.primary}-${c.feature}`
              };

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm rounded-2xl p-8 border border-white/10 ${colors.hoverBorder} transition-all duration-200 group`}
                >
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-full ${colors.bgLight} flex items-center justify-center transition-all duration-200 group-hover:scale-110`}>
                        <FontAwesomeIcon icon={faBuilding} className={`${colors.text}`} />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold group-hover:scale-105 transition-transform duration-200">{office.city}</h3>
                        <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-200">{office.state}, {office.country}</p>
                      </div>
                    </div>
                    
                    <div className={`px-4 py-1.5 ${colors.bgLight} ${colors.border} rounded-full ${colors.textFeature} text-sm transition-all duration-200 group-hover:scale-105`}>
                      {office.color === 'blue' ? 'Headquarters' : 'Regional Office'}
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Address */}
                    <div className="flex items-start space-x-4 group/item">
                      <div className="transition-all duration-200 group-hover/item:scale-125">
                        <FontAwesomeIcon icon={faMapMarkerAlt} className={`${colors.text} mt-1`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-300 font-medium mb-1 group-hover/item:text-white transition-colors duration-200">Address</p>
                        <p className="text-gray-400 group-hover/item:text-gray-300 transition-colors duration-200">{office.address}</p>
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="flex items-center space-x-4 group/item">
                      <div className="transition-all duration-200 group-hover/item:scale-125">
                        <FontAwesomeIcon icon={faPhone} className={`${colors.text}`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-300 font-medium mb-1 group-hover/item:text-white transition-colors duration-200">Phone</p>
                        <p className="text-gray-400 group-hover/item:text-gray-300 transition-colors duration-200">{office.phone}</p>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-center space-x-4 group/item">
                      <div className="transition-all duration-200 group-hover/item:scale-125">
                        <FontAwesomeIcon icon={faEnvelope} className={`${colors.text}`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-300 font-medium mb-1 group-hover/item:text-white transition-colors duration-200">Email</p>
                        <p className="text-gray-400 group-hover/item:text-gray-300 transition-colors duration-200">{office.email}</p>
                      </div>
                    </div>

                    {/* Business Hours */}
                    <div className="flex items-center space-x-4 group/item">
                      <div className="transition-all duration-200 group-hover/item:scale-125">
                        <FontAwesomeIcon icon={faClock} className={`${colors.text}`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-300 font-medium mb-1 group-hover/item:text-white transition-colors duration-200">Business Hours</p>
                        <p className="text-gray-400 group-hover/item:text-gray-300 transition-colors duration-200">{office.hours}</p>
                      </div>
                    </div>

                    {/* Office Features */}
                    <div className="pt-6 border-t border-white/10">
                      <p className="text-gray-300 font-medium mb-3 group-hover:text-white transition-colors duration-200">Office Features</p>
                      <div className="flex flex-wrap gap-2">
                        {office.features.map((feature, idx) => (
                          <motion.span 
                            key={idx}
                            whileHover={{ scale: 1.05 }}
                            className={`px-3 py-1.5 ${colors.bgFeature} ${colors.borderFeature} rounded-full ${colors.textFeature} text-sm transition-all duration-150 hover:shadow-md`}
                          >
                            {feature}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <DashboardFooter />
    </div>
  );
}

export default ContactPage;