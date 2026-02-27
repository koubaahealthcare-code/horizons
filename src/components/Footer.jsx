import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react'; // Removed Activity
import Logo from './Logo'; // Import the new Logo component

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-[#314E82] to-[#79ADAC] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <Logo size="sm" className="h-10 w-auto" />
            </Link>
            <p className="text-white/80 text-sm leading-relaxed">
              Centre de soins de santé offrant des services de psychomotricité, orthophonie et psychologie pour tous les âges.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Liens Rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-white/80 hover:text-white transition-colors text-sm">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/booking" className="text-white/80 hover:text-white transition-colors text-sm">
                  Réserver
                </Link>
              </li>
              <li>
                <Link to="/practitioners" className="text-white/80 hover:text-white transition-colors text-sm">
                  Praticiens
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-white/80 hover:text-white transition-colors text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Disciplines */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Disciplines</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/psychomotricite" className="text-white/80 hover:text-white transition-colors text-sm">
                  Psychomotricité
                </Link>
              </li>
              <li>
                <Link to="/orthophonie" className="text-white/80 hover:text-white transition-colors text-sm">
                  Orthophonie
                </Link>
              </li>
              <li>
                <Link to="/psychologie" className="text-white/80 hover:text-white transition-colors text-sm">
                  Psychologie
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="text-white/80">123 Avenue de la Santé, Tunis, Tunisie</span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span className="text-white/80">+216 71 123 456</span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="text-white/80">contact@koubaa-health.tn</span>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span className="text-white/80">Lun - Sam: 9h - 18h</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-white/60 text-sm">
            © {currentYear} Koubaa Health Care. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;