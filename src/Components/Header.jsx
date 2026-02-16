import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from "../assets/logo.png";

const Header = () => {
  const location = useLocation();
  
  const navLinks = [
    { name: 'home', path: '/' },
    { name: 'about', path: '/about' },
    { name: 'platform', path: '/platform' },
    { name: "WHO IT'S FOR", path: '/who-its-for' },
    { name: 'security', path: '/security' },
    { name: 'pricing', path: '/pricing' },
    { name: 'blog', path: '/blog' },
    { name: 'contact', path: '/contact' }
  ];

  return (
    <header className="w-full flex items-center justify-between px-6 py-3 sticky top-0 z-50 bg-[#EBEBEB]/80 backdrop-blur-md">
      
      {/* Logo */}
      <div className="flex-shrink-0">
        <Link to="/">
          <img 
            src={logo} 
            alt="Logo" 
            className="h-16 w-auto object-contain"
          />
        </Link>
      </div>

      {/* Center Navigation */}
      <nav className="hidden lg:flex items-center bg-gray-200/70 rounded-full px-1.5 py-1.5 shadow-sm">
        {navLinks.map((link, index) => {
          const isActive = location.pathname === (link.path === '/' ? '/' : link.path);
          
          return (
            <Link
              key={index}
              to={link.path}
              className={`px-4 py-1.5 text-[14px] font-medium rounded-full transition-all duration-200 capitalize ${
                isActive 
                  ? 'bg-white text-black shadow-sm' 
                  : 'text-gray-500 hover:text-black hover:bg-gray-300/50'
              }`}
            >
              {link.name}
            </Link>
          );
        })}
      </nav>

      {/* Right spacing for perfect center alignment */}
      <div className="hidden lg:block w-[140px]"></div>
    </header>
  );
};

export default Header;
