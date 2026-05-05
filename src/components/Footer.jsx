import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, Share2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* About Section */}
        <div>
          <h3 className="text-xl font-bold mb-6">Herkrushna Traders</h3>
          <p className="text-gray-400 leading-relaxed">
            Leading supplier of wholesale and retail building materials since years. We provide quality cement, pipes, tiles, and hardware tools for your construction needs.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
          <ul className="space-y-4 text-gray-400">
            <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><Link to="/products" className="hover:text-primary transition-colors">Products</Link></li>
            <li><Link to="/services" className="hover:text-primary transition-colors">Services</Link></li>
            <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            <li><Link to="/login" className="text-primary/70 hover:text-primary transition-colors italic">Admin Portal</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-start space-x-3">
              <MapPin className="text-primary w-5 h-5 flex-shrink-0" />
              <span>
                plot No. 87, Atodara Chowkdi, Laxmiwadi, Olpad Sayan Road Surat.</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone className="text-primary w-5 h-5 flex-shrink-0" />
              <span>+91 93274 25016 / 92768 82081</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail className="text-primary w-5 h-5 flex-shrink-0" />
              <span>info@herkrushnatraders.com</span>
            </li>
          </ul>
        </div>

        {/* Social & Business Hours */}
        <div>
          <h3 className="text-lg font-semibold mb-6">Connect With Us</h3>
          <div className="flex space-x-4 mb-8">
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-primary transition-all"><Globe size={20} /></a>
            <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-primary transition-all"><Share2 size={20} /></a>
          </div>
          <p className="text-sm text-gray-500">
            Business Hours:<br />
            Mon - Sat: 9:00 AM - 8:00 PM<br />
            Sun: Closed
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Herkrushna Traders. All Rights Reserved.</p>
        <p className="mt-2 tracking-widest uppercase text-[10px]">Quality • Trust • Service</p>
      </div>
    </footer>
  );
};

export default Footer;
