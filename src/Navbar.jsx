// src/components/Navbar.jsx
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu as MenuIcon, X as CloseIcon } from "lucide-react";
import logo from '/logo1.jpg';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: "Home", href: "/home" },
    { name: "Service", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href) => {
    return location.pathname === href || (href !== "/home" && location.pathname.startsWith(href));
  };

  // 👇 Function to scroll to top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth' // Optional: smooth scroll
    });
  };

  // Handle nav click: close menu + scroll to top
  const handleNavClick = () => {
    setIsMenuOpen(false);
    scrollToTop();
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md"
      aria-label="Main Navigation"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            to="/home"
            className="flex items-center space-x-3 rounded-lg"
            aria-label="GeoFlow Geysers - Home"
            onClick={scrollToTop} // ✅ Scroll on logo click too
          >
            <img className="w-24 h-14 object-contain" src={logo} alt="Logo" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center font-medium transition-colors duration-200 relative group
                  ${isActive(item.href)
                    ? "text-[#0281bd] font-semibold"
                    : "text-gray-700 hover:text-[#0263b0]"
                  }`}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={scrollToTop} // ✅ Scroll on desktop nav click
              >
                <span>{item.name}</span>
                <span
                  className={`absolute bottom-[-4px] left-0 w-0 h-0.5 bg-[#0269ad] transition-all duration-300 
                    group-hover:w-full ${isActive(item.href) ? "w-full" : ""}`}
                />
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-700 rounded-lg hover:bg-gray-100"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation menu"
          >
            {isMenuOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button> 
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-96 opacity-100 mt-1" : "max-h-0 opacity-0 mt-0 pointer-events-none"
          }`}
        >
          <div className="bg-white border-t border-gray-200 rounded-b-xl shadow-lg">
            <div className="px-4 py-4 space-y-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block p-3 rounded-lg text-base font-medium transition-colors duration-200 ${
                    isActive(item.href)
                      ? "bg-blue-50 text-[#0281bd] font-semibold"
                      : "text-gray-700 hover:bg-blue-50 hover:text-[#0263b0]"
                  }`}
                  onClick={handleNavClick} // ✅ Closes menu + scrolls to top
                  aria-current={isActive(item.href) ? "page" : undefined}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;