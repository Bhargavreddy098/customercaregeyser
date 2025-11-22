import React from 'react';
import { Heart, Twitter, Linkedin, Instagram, Dribbble, Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '/logo1.jpg';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', href: '/home' },
    { name: 'Service', href: '/service' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const socialLinks = [
    { name: 'Twitter', url: '#', icon: <Twitter className="w-5 h-5" /> },
    { name: 'LinkedIn', url: '#', icon: <Linkedin className="w-5 h-5" /> },
    { name: 'Instagram', url: '#', icon: <Instagram className="w-5 h-5" /> },
    // { name: 'Dribbble', url: '#', icon: <Dribbble className="w-5 h-5" /> },
  ];

  const brandColor = '#2563EB'; // Blue color from your logo

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Brand & Newsletter */}
            <div className="sm:col-span-2">
              <img className='w-32 h-20 mb-4' src={logo} alt="Customer Care Logo" />
              <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
                Professional repair services for all your home appliances. We have great experience in this industry with certified technicians.
              </p>

              {/* Contact Information */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3">Contact Us</h4>
                <div className="space-y-2">
                  <div className="flex items-center">
                    <Phone className="w-5 h-5 mr-2" style={{ color: brandColor }} />
                    <span className="text-gray-300">+91 8074596456</span>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-5 h-5 mr-2" style={{ color: brandColor }} />
                    <span className="text-gray-300">customercare2628@gmail.com</span>
                  </div>
                </div>
              </div>

              
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-gray-300 hover:text-blue-400 transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social & Legal */}
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex space-x-3 mb-6">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-600 transform hover:scale-110 transition-all duration-300"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="sr-only">{social.name}</span>
                    {social.icon}
                  </a>
                ))}
              </div>

              <div className="space-y-2">
                <a
                  href="#"
                  className="block text-gray-300 hover:text-blue-400 transition-colors duration-200"
                >
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className="block text-gray-300 hover:text-blue-400 transition-colors duration-200"
                >
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 sm:mb-0 text-center sm:text-left">
              © 2024 Customer Care. Made with{' '}
              <Heart className="inline w-4 h-4" style={{ color: brandColor }} /> for reliable appliance repair services.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;