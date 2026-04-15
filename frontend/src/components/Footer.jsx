import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="relative">
                {/* Premium Zen Circle with Data Nodes - Footer Version */}
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="logoGradientFooter" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#1e3a5f', stopOpacity: 1}} />
                      <stop offset="100%" style={{stopColor: '#14b8a6', stopOpacity: 1}} />
                    </linearGradient>
                  </defs>
                  
                  {/* Zen Enso Circle */}
                  <path 
                    d="M 8 24 A 16 16 0 1 1 40 24 A 16 16 0 0 1 35 36" 
                    stroke="url(#logoGradientFooter)" 
                    strokeWidth="3" 
                    strokeLinecap="round"
                    fill="none"
                  />
                  
                  {/* Data Flow Nodes */}
                  <circle cx="24" cy="8" r="2.5" fill="#14b8a6"/>
                  <circle cx="40" cy="24" r="2.5" fill="#0891b2"/>
                  <circle cx="35" cy="36" r="2.5" fill="#14b8a6"/>
                  <circle cx="12" cy="35" r="2.5" fill="#0891b2"/>
                  <circle cx="8" cy="24" r="2.5" fill="#14b8a6"/>
                  
                  {/* Connecting lines */}
                  <path d="M 24 8 L 40 24" stroke="#14b8a6" strokeWidth="0.5" opacity="0.3"/>
                  <path d="M 40 24 L 35 36" stroke="#14b8a6" strokeWidth="0.5" opacity="0.3"/>
                  <path d="M 35 36 L 12 35" stroke="#14b8a6" strokeWidth="0.5" opacity="0.3"/>
                  <path d="M 12 35 L 8 24" stroke="#14b8a6" strokeWidth="0.5" opacity="0.3"/>
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white tracking-tight">
                  StatZen Analytics
                </span>
                <span className="text-[10px] font-medium tracking-wide uppercase text-teal-300" style={{letterSpacing: '0.08em'}}>
                  Transforming Data into Clinical Insight
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-400">
              Professional statistical consulting services for healthcare and academic research, specializing in IVF research analysis.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-sm hover:text-blue-400 transition-colors duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-sm hover:text-blue-400 transition-colors duration-300"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-sm hover:text-blue-400 transition-colors duration-300"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/case-studies"
                  className="text-sm hover:text-blue-400 transition-colors duration-300"
                >
                  Case Studies
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li className="text-sm">Clinical Data Audit</li>
              <li className="text-sm">Outcome Optimisation</li>
              <li className="text-sm">Performance Monitoring</li>
              <li className="text-sm">Predictive Modelling</li>
              <li className="text-sm">Publications Support</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm">statconsultsahana@gmail.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm">Remote Consultations Available Worldwide</span>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex space-x-4 mt-4">
              <a
                href="#"
                className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-300"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors duration-300"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © {currentYear} StatZen Analytics. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link
                to="/privacy"
                className="text-sm text-gray-400 hover:text-blue-400 transition-colors duration-300"
              >
                Privacy Policy
              </Link>
              <Link
                to="/contact"
                className="text-sm text-gray-400 hover:text-blue-400 transition-colors duration-300"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
