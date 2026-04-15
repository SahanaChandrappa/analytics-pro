import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/case-studies', label: 'Case Studies' },
    { path: '/privacy', label: 'Privacy' },
    { path: '/contact', label: 'Contact' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-md'
          : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative">
              {/* Premium Zen Circle with Data Nodes */}
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="transition-transform duration-300 group-hover:scale-105">
                {/* Main Enso Circle with gradient */}
                <defs>
                  <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#1e3a5f', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: '#14b8a6', stopOpacity: 1}} />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                
                {/* Zen Enso Circle - incomplete for zen philosophy */}
                <path 
                  d="M 8 24 A 16 16 0 1 1 40 24 A 16 16 0 0 1 35 36" 
                  stroke="url(#logoGradient)" 
                  strokeWidth="3" 
                  strokeLinecap="round"
                  fill="none"
                  className="transition-all duration-500 group-hover:stroke-[3.5]"
                />
                
                {/* Data Flow Nodes - positioned along circle */}
                <circle cx="24" cy="8" r="2.5" fill="#1e3a5f" className="animate-pulse" style={{animationDuration: '3s'}}/>
                <circle cx="40" cy="24" r="2.5" fill="#0891b2" className="animate-pulse" style={{animationDuration: '3.5s', animationDelay: '0.5s'}}/>
                <circle cx="35" cy="36" r="2.5" fill="#14b8a6" className="animate-pulse" style={{animationDuration: '4s', animationDelay: '1s'}}/>
                <circle cx="12" cy="35" r="2.5" fill="#0891b2" className="animate-pulse" style={{animationDuration: '3.2s', animationDelay: '1.5s'}}/>
                <circle cx="8" cy="24" r="2.5" fill="#1e3a5f" className="animate-pulse" style={{animationDuration: '3.8s', animationDelay: '2s'}}/>
                
                {/* Connecting lines - subtle data flow */}
                <path d="M 24 8 L 40 24" stroke="#14b8a6" strokeWidth="0.5" opacity="0.3"/>
                <path d="M 40 24 L 35 36" stroke="#14b8a6" strokeWidth="0.5" opacity="0.3"/>
                <path d="M 35 36 L 12 35" stroke="#14b8a6" strokeWidth="0.5" opacity="0.3"/>
                <path d="M 12 35 L 8 24" stroke="#14b8a6" strokeWidth="0.5" opacity="0.3"/>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gray-900 leading-tight tracking-tight" style={{fontFamily: 'system-ui, -apple-system, sans-serif'}}>
                StatZen Analytics
              </span>
              <span className="text-[10px] font-medium tracking-wide uppercase" style={{color: '#14b8a6', letterSpacing: '0.08em'}}>
                Transforming Data into Clinical Insight
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors duration-300 relative ${
                  isActive(link.path)
                    ? 'text-blue-600'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600" />
                )}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link to="/contact">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-300">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-300"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 text-gray-600" />
            ) : (
              <Menu className="w-6 h-6 text-gray-600" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 animate-in slide-in-from-top duration-300">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-base font-medium transition-colors duration-300 px-2 py-2 rounded-lg ${
                    isActive(link.path)
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-300">
                  Get Started
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
