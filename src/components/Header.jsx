import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react'; // Removed Activity as it's no longer used for logo
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo'; // Import the new Logo component

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Accueil' },
    { path: '/booking', label: 'Réserver' },
    { path: '/practitioners', label: 'Praticiens' },
    { path: '/contact', label: 'Contact' }
  ];

  const disciplines = [
    { path: '/psychomotricite', label: 'Psychomotricité' },
    { path: '/orthophonie', label: 'Orthophonie' },
    { path: '/psychologie', label: 'Psychologie' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-md">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <Logo size="sm" className="h-10 w-auto sm:h-12 md:h-14" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-[#314E82] ${
                  isActive(link.path) ? 'text-[#314E82]' : 'text-gray-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Disciplines Dropdown */}
            <div className="relative group">
              <button className="text-sm font-medium text-gray-600 hover:text-[#314E82] transition-colors">
                Disciplines
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                {disciplines.map((disc) => (
                  <Link
                    key={disc.path}
                    to={disc.path}
                    className="block px-4 py-2 text-sm text-gray-600 hover:bg-[#314E82]/10 hover:text-[#314E82] first:rounded-t-lg last:rounded-b-lg transition-colors"
                  >
                    {disc.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-[#314E82] hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="py-4 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive(link.path)
                        ? 'bg-[#314E82] text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase">
                  Disciplines
                </div>
                {disciplines.map((disc) => (
                  <Link
                    key={disc.path}
                    to={disc.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive(disc.path)
                        ? 'bg-[#314E82] text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {disc.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Header;