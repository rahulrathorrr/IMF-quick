import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';

const Footer = () => {
  // Website ke saare pages ke links
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Platform', path: '/platform' },
    { name: "Who It's For", path: '/who-its-for' },
    { name: 'Security', path: '/security' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <footer className="bg-[#111111] text-white pt-20 pb-10 border-t border-gray-800 font-sans selection:bg-white selection:text-black">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Left Section: Company Name, Address & Support */}
          <div className="md:col-span-6 lg:col-span-5 space-y-8">
            <div>
              <Link to="/" className="text-2xl font-extrabold tracking-tight text-white inline-block mb-2">
                IMFQUICKIN
              </Link>
              <p className="text-gray-400 font-medium text-sm tracking-wide">
                (IMF PRIVATE LIMITED)
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 text-gray-400 hover:text-gray-200 transition-colors">
                <Mail size={20} className="mt-1 shrink-0 text-gray-500" />
                <div>
                  <h4 className="text-white font-semibold mb-1 text-sm uppercase tracking-wider">Technical Support</h4>
                  <a href="mailto:support@imfquickin.in" className="leading-relaxed">
                    support@imfquickin.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 text-gray-400 hover:text-gray-200 transition-colors">
                <MapPin size={20} className="mt-1 shrink-0 text-gray-500" />
                <div>
                  <h4 className="text-white font-semibold mb-1 text-sm uppercase tracking-wider">Office Location</h4>
                  <p className="leading-relaxed max-w-sm">
                    H. No. E-166, 1st Floor, Block-E <br />
                    Naraina Vihar, Naraina Village <br />
                    South West Delhi, New Delhi <br />
                    Delhi, India - 110028
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Spacer for large screens */}
          <div className="hidden lg:block lg:col-span-2"></div>

          {/* Middle Section: Quick Links */}
          <div className="md:col-span-6 lg:col-span-5">
            <h3 className="text-white font-bold mb-8 text-lg">Quick Links</h3>
            
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              {quickLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2 group w-fit"
                >
                  <span className="h-px w-0 bg-white transition-all duration-300 group-hover:w-3"></span>
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-500 text-sm">
          <p>© 2026 IMFQUICKIN (IMF PRIVATE LIMITED). All rights reserved.</p>
          <p>Built for the Indian Insurance Ecosystem.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;