import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { COURSES } from '../services/mockData';
import { 
  FaSun, 
  FaMoon, 
  FaHeart, 
  FaExchangeAlt, 
  FaSearch, 
  FaUserCircle, 
  FaSignOutAlt, 
  FaBars, 
  FaTimes 
} from 'react-icons/fa';

export default function Navbar() {
  const { 
    darkMode, 
    toggleTheme, 
    wishlist, 
    compareList, 
    user, 
    logout 
  } = useApp();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const profileRef = useRef(null);

  // Search suggestions logic
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const filtered = COURSES.filter(course => 
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery]);

  // Click outside listener for dropdowns
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSuggestions([]);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery.trim())}`);
      setSuggestions([]);
      setSearchQuery('');
    }
  };

  const handleSuggestionClick = (courseId) => {
    navigate(`/courses/${courseId}`);
    setSuggestions([]);
    setSearchQuery('');
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-slate-100 dark:border-slate-800/60 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-2">
          <Link to="/" className="flex items-center gap-1.5 focus:outline-none">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center text-white font-black text-lg shadow-md shadow-orange-500/20">
              N
            </span>
            <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white flex items-center">
              CODING<span className="text-orange-500 ml-1">NINJAS</span>
            </span>
          </Link>
        </div>

        {/* Desktop Primary Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          <NavLink 
            to="/courses" 
            className={({ isActive }) => 
              `text-sm font-medium transition-colors ${isActive ? 'text-orange-500 font-semibold' : 'text-slate-600 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-400'}`
            }
          >
            Courses
          </NavLink>
          <NavLink 
            to="/success-stories" 
            className={({ isActive }) => 
              `text-sm font-medium transition-colors ${isActive ? 'text-orange-500 font-semibold' : 'text-slate-600 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-400'}`
            }
          >
            Success Stories
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => 
              `text-sm font-medium transition-colors ${isActive ? 'text-orange-500 font-semibold' : 'text-slate-600 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-400'}`
            }
          >
            About Us
          </NavLink>
          <NavLink 
            to="/blog" 
            className={({ isActive }) => 
              `text-sm font-medium transition-colors ${isActive ? 'text-orange-500 font-semibold' : 'text-slate-600 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-400'}`
            }
          >
            Blog
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => 
              `text-sm font-medium transition-colors ${isActive ? 'text-orange-500 font-semibold' : 'text-slate-600 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-400'}`
            }
          >
            Contact
          </NavLink>
        </div>

        {/* Live Search Bar */}
        <div ref={searchRef} className="hidden md:block relative max-w-xs w-full">
          <form onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 pl-10 pr-4 py-1.5 rounded-full text-xs font-medium focus:outline-none focus:border-orange-500 dark:focus:border-orange-500 focus:bg-white dark:focus:bg-slate-950 transition-all"
            />
            <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
          </form>

          {/* Suggestions Dropdown */}
          {suggestions.length > 0 && (
            <div className="absolute top-11 left-0 right-0 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-xl shadow-xl overflow-hidden z-50">
              {suggestions.map(course => (
                <button
                  key={course.id}
                  onClick={() => handleSuggestionClick(course.id)}
                  className="w-full text-left px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 flex items-center justify-between text-xs font-medium text-slate-800 dark:text-slate-200 transition-colors border-b border-slate-50 dark:border-slate-800/50 last:border-b-0 cursor-pointer"
                >
                  <span className="truncate">{course.title}</span>
                  <span className="text-[10px] text-orange-500 font-semibold shrink-0 ml-2">{course.category}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Wishlist Button */}
          <Link 
            to="/courses?filter=wishlist" 
            className="p-2 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-full text-slate-600 dark:text-slate-300 hover:text-rose-500 dark:hover:text-rose-400 transition-colors relative"
            title="Wishlist"
          >
            <FaHeart className="w-4.5 h-4.5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center animate-bounce shadow">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Compare Button */}
          <div className="relative">
            <div 
              className="p-2 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-full text-slate-600 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-400 transition-colors cursor-pointer"
              title="Compare Courses"
            >
              <FaExchangeAlt className="w-4.5 h-4.5" />
              {compareList.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-orange-500 text-white text-[9px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center shadow">
                  {compareList.length}
                </span>
              )}
            </div>
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-full text-slate-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400 transition-colors cursor-pointer"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <FaSun className="w-4.5 h-4.5" /> : <FaMoon className="w-4.5 h-4.5" />}
          </button>

          <span className="w-px h-5 bg-slate-200 dark:bg-slate-800 hidden md:block" />

          {/* User Auth Section */}
          <div ref={profileRef} className="relative hidden md:block">
            {user ? (
              <>
                <button
                  onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                  className="flex items-center gap-1.5 hover:opacity-85 focus:outline-none cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full bg-orange-500 text-white font-bold text-sm flex items-center justify-center uppercase shadow">
                    {user.name.charAt(0)}
                  </div>
                </button>

                {isProfileDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-48 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl shadow-xl overflow-hidden z-50">
                    <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800">
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">{user.name}</p>
                      <p className="text-[10px] text-slate-400 truncate mt-0.5">{user.email}</p>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setIsProfileDropdownOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-medium text-rose-600 dark:text-rose-400 flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <FaSignOutAlt /> Log Out
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-400 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-3.5 py-1.5 text-xs font-semibold text-white bg-orange-500 hover:bg-orange-600 rounded-lg shadow-sm hover:shadow-orange-500/10 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Hamburger Menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-full text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <FaTimes className="w-5 h-5" /> : <FaBars className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 top-16 z-30 bg-slate-950 lg:hidden"
            />

            {/* Content Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-16 bottom-0 w-64 z-30 bg-white dark:bg-slate-950 border-l border-slate-100 dark:border-slate-800 lg:hidden p-5 flex flex-col gap-6"
            >
              {/* Mobile Search */}
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 pl-9 pr-4 py-2 rounded-xl text-xs font-medium focus:outline-none focus:border-orange-500"
                />
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
              </form>

              {/* Links */}
              <div className="flex flex-col gap-4">
                <NavLink
                  to="/courses"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) => 
                    `text-sm font-semibold py-1 transition-colors ${isActive ? 'text-orange-500' : 'text-slate-700 dark:text-slate-300'}`
                  }
                >
                  Courses
                </NavLink>
                <NavLink
                  to="/success-stories"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) => 
                    `text-sm font-semibold py-1 transition-colors ${isActive ? 'text-orange-500' : 'text-slate-700 dark:text-slate-300'}`
                  }
                >
                  Success Stories
                </NavLink>
                <NavLink
                  to="/about"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) => 
                    `text-sm font-semibold py-1 transition-colors ${isActive ? 'text-orange-500' : 'text-slate-700 dark:text-slate-300'}`
                  }
                >
                  About Us
                </NavLink>
                <NavLink
                  to="/blog"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) => 
                    `text-sm font-semibold py-1 transition-colors ${isActive ? 'text-orange-500' : 'text-slate-700 dark:text-slate-300'}`
                  }
                >
                  Blog
                </NavLink>
                <NavLink
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) => 
                    `text-sm font-semibold py-1 transition-colors ${isActive ? 'text-orange-500' : 'text-slate-700 dark:text-slate-300'}`
                  }
                >
                  Contact
                </NavLink>
              </div>

              <span className="w-full h-px bg-slate-100 dark:bg-slate-800" />

              {/* User Account Mobile Section */}
              <div className="mt-auto flex flex-col gap-3">
                {user ? (
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-orange-500 text-white font-bold text-sm flex items-center justify-center uppercase shadow">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-850 dark:text-slate-100 leading-tight">{user.name}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5 leading-none">{user.email}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full text-center py-2 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 rounded-lg text-xs font-bold transition-all cursor-pointer"
                    >
                      Log Out
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Link
                      to="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-full text-center py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-300 transition-colors"
                    >
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-full text-center py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-xs font-bold shadow transition-colors"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
