import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import logo from "../assets/logo.jpeg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About Us" },
    { path: "/academic", label: "Academic" },
    {
      path: "/management",
      label: "News & Events",
    },
    { path: "/performance", label: "Performance Record" },
    // { path: '/gallery', label: 'Gallery' },
    { path: "/contact", label: "Contact Us" },
  ];

  const isActive = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const toggleDropdown = (path) => {
    setOpenDropdown((prev) => (prev === path ? null : path));
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="mx-auto px-4 sm:px-6 md:px-3 lg:px-20">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center flex-shrink-0">
            <div className="h-10 md:h-12 flex items-center justify-center">
              <img
                src={logo}
                alt="logo"
                className="h-full w-auto max-w-[120px] md:max-w-[150px] object-contain"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex space-x-7">
            {navItems.map((item) =>
              item.dropdown && item.dropdown.length > 0 ? (
                <div key={item.path} className="relative">
                  <button
                    type="button"
                    onClick={() => toggleDropdown(item.path)}
                    className={`flex items-center gap-1 text-sm font-normal transition-colors pb-1 ${
                      isActive(item.path)
                        ? "text-gray-800 border-b-2 border-gray-800"
                        : "text-gray-800 hover:text-gray-800"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-4 h-4 mt-[1px] transition-transform ${
                        openDropdown === item.path ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openDropdown === item.path && (
                    <div className="absolute left-0 mt-2 min-w-[220px] bg-white rounded-md shadow-lg border border-gray-100">
                      <div className="py-2">
                        {item.dropdown.map((sub) => (
                          <Link
                            key={sub.path}
                            to={sub.path}
                            onClick={() => setOpenDropdown(false)}
                            className={`block px-4 py-2 text-sm hover:bg-gray-50 ${
                              isActive(sub.path)
                                ? "text-black font-medium"
                                : "text-gray-700"
                            }`}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm font-normal transition-colors ${
                    isActive(item.path)
                      ? "text-gray-800 border-b-2 border-gray-800 pb-1"
                      : "text-gray-800 hover:text-gray-800"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-black"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="lg:hidden border-t border-gray-200">
          <div className="px-4 pt-4 pb-6 space-y-3">
            {navItems.map((item) =>
              item.dropdown && item.dropdown.length > 0 ? (
                <div key={item.path}>
                  <button
                    type="button"
                    onClick={() => toggleDropdown(item.path)}
                    className="flex w-full items-center justify-between text-base font-medium text-gray-800"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        openDropdown === item.path ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {openDropdown === item.path && (
                    <div className="mt-2 ml-3 space-y-2">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.path}
                          to={sub.path}
                          onClick={() => {
                            setIsOpen(false);
                            setOpenDropdown(null);
                          }}
                          className={`block text-sm ${
                            isActive(sub.path)
                              ? "text-black font-medium"
                              : "text-gray-600 hover:text-black"
                          }`}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block text-base font-medium ${
                    isActive(item.path)
                      ? "text-black"
                      : "text-gray-600 hover:text-black"
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
