
import React from 'react';
import { Link } from 'react-router-dom';
import { Waves, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted text-muted-foreground border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Waves className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold text-foreground" style={{ fontFamily: 'Playfair Display, serif' }}>
                Sea and Stone
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Professional house sitting services in Boca Raton, providing trusted care for your home while you're away.
            </p>
            <p className="text-sm font-medium text-foreground">Bonded & insured</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4 tracking-wide uppercase">Quick links</h3>
            <nav className="flex flex-col gap-3">
              <Link to="/" className="text-sm transition-colors duration-200 hover:text-primary">Home</Link>
              <Link to="/services" className="text-sm transition-colors duration-200 hover:text-primary">Services</Link>
              <Link to="/about" className="text-sm transition-colors duration-200 hover:text-primary">About</Link>
              <Link to="/contact" className="text-sm transition-colors duration-200 hover:text-primary">Contact</Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4 tracking-wide uppercase">Contact us</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-1 text-primary flex-shrink-0" />
                <span className="text-sm">Boca Raton, Florida</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <a href="tel:+15615551234" className="text-sm transition-colors duration-200 hover:text-primary">(561) 555-1234</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <a href="mailto:info@seaandstone.com" className="text-sm transition-colors duration-200 hover:text-primary">info@seaandstone.com</a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm">&copy; {currentYear} Sea and Stone. All rights reserved.</p>
          <p className="text-sm text-muted-foreground">Serving Boca Raton & South Florida since 2018</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
