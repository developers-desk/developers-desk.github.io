import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Mail, Clock, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* About Section */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 text-emerald-400">Parmarth Yoga</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              अथ योगानुशासनम् ॥<br />
              Reform Oneself from PARMARTH
            </p>
            <p className="text-gray-400 leading-relaxed">
              Experience authentic yoga practice in the heart of Maninagar, Ahmedabad. 
              Join us for a transformative journey towards holistic wellness.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-emerald-400">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-300 hover:text-emerald-400 transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-emerald-400 transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/classes" className="text-gray-300 hover:text-emerald-400 transition-colors duration-300">
                  Classes
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="text-gray-300 hover:text-emerald-400 transition-colors duration-300">
                  Reviews
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-emerald-400 transition-colors duration-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-emerald-400">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-1" />
                <div>
                  <a href="tel:+917990767955" className="text-gray-300 hover:text-emerald-400 transition-colors duration-300">
                    +91 79907 67955
                  </a>
                  <p className="text-sm text-gray-500">Devarshi Mehta</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-1" />
                <span className="text-gray-300 text-sm leading-relaxed">
                  35, Kamlesh Society, Opp. Little Star School,<br />
                  Kankaria, Maninagar, Ahmedabad 380022
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Working Hours */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex items-start gap-3 justify-center text-center">
            {/* <Clock className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-1" /> */}
            <div>
              <h4 className="font-semibold mb-2 text-emerald-400">Working Hours</h4>
              <p className="text-gray-300 text-sm">
                <strong>Monday - Saturday:</strong> 6:00 AM - 11:00 AM, 5:00 PM - 8:00 PM
              </p>
              <p className="text-red-400 text-sm mt-1">
                <strong>Sunday:</strong> Closed
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; {currentYear} Parmarth Yoga. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;