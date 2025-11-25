import { useState } from 'react';
import { Menu, X, Phone, Mail, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Training', href: '#training' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { icon: <Facebook size={16} />, href: 'https://facebook.com/electsect', label: 'Facebook' },
    { icon: <Instagram size={16} />, href: 'https://instagram.com/electsect_gh', label: 'Instagram' },
    { icon: <Linkedin size={16} />, href: 'https://linkedin.com/company/electsect', label: 'LinkedIn' }
  ];

  return (
    <nav className="sticky top-0 w-full bg-white shadow-lg z-50">
      <div className="bg-slate-900 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-sm">
          <div className="flex gap-4 sm:gap-6">
            <a href="tel:0243245198" className="flex items-center gap-2 hover:text-yellow-400 transition">
              <Phone size={14} />
              <span className="hidden sm:inline">024 324 5198</span>
            </a>
            <a href="mailto:elecsetnetwork@elecsetnetwork.com" className="hidden sm:flex items-center gap-2 hover:text-yellow-400 transition">
              <Mail size={14} />
              <span>elecsetnetwork@elecsetnetwork.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-xs text-yellow-400">
              Certified by Registrar General 
            </div>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-yellow-400 transition"
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <a href="#home" className="flex items-center gap-2">
              <img
                src="/public/img/elecsect_logo.png"
                alt="Elecset Network Logo"
                className="h-12 w-auto"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="text-xl font-bold text-slate-900">
                ELECSET <span className="text-blue-500">NETWORK</span>
              </div>
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-yellow-500 font-medium transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-yellow-500 text-white px-6 py-2 rounded-lg hover:bg-yellow-600 transition-colors duration-200 font-medium"
            >
              Get Quote
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-yellow-500"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-2 text-gray-700 hover:bg-yellow-50 hover:text-yellow-500 rounded-md transition"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="block text-center bg-yellow-500 text-white px-3 py-2 rounded-md hover:bg-yellow-600 transition"
              onClick={() => setIsOpen(false)}
            >
              Get Quote
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
