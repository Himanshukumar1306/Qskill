import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn, 
  FaYoutube, 
  FaPaperPlane 
} from 'react-icons/fa';

export default function Footer() {
  const { showToast } = useApp();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      showToast('Please enter an email address', 'error');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    showToast('Subscribed! Check your inbox for updates.', 'success');
    setEmail('');
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 dark:bg-slate-950 transition-colors duration-300">
      {/* Top Banner / Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-xl font-bold text-white">Subscribe to our newsletter</h3>
          <p className="text-sm mt-1 text-slate-400">Get the latest course roadmaps, coding tutorials, and placement listings.</p>
        </div>
        
        <form onSubmit={handleSubscribe} className="relative w-full max-w-md">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address..."
            className="w-full bg-slate-800 border border-slate-700/80 rounded-xl px-5 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors pr-14"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-lg cursor-pointer transition-colors shadow shadow-orange-500/10"
            title="Subscribe"
          >
            <FaPaperPlane className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        
        {/* About Section */}
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-1.5 focus:outline-none">
            <span className="w-7 h-7 rounded-lg bg-orange-500 flex items-center justify-center text-white font-black text-base">
              N
            </span>
            <span className="font-extrabold text-lg tracking-tight text-white">
              CODING<span className="text-orange-500 ml-0.5">NINJAS</span>
            </span>
          </Link>
          <p className="text-xs leading-relaxed mt-2 text-slate-400">
            Coding Ninjas is one of India's leading Ed-tech platforms, offering courses in Full Stack, Data Analytics, Generative AI, and DS. We are dedicated to filling the gap between college education and industry expectations.
          </p>
        </div>

        {/* Company Links */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Company</h4>
          <ul className="flex flex-col gap-2.5 text-xs">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/success-stories" className="hover:text-white transition-colors">Careers</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
            <li><Link to="/" className="hover:text-white transition-colors">Press & Media</Link></li>
          </ul>
        </div>

        {/* Courses Links */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Courses</h4>
          <ul className="flex flex-col gap-2.5 text-xs">
            <li><Link to="/courses" className="hover:text-white transition-colors">Full Stack Web Dev</Link></li>
            <li><Link to="/courses" className="hover:text-white transition-colors">Data Science & ML</Link></li>
            <li><Link to="/courses" className="hover:text-white transition-colors">Generative AI</Link></li>
            <li><Link to="/courses" className="hover:text-white transition-colors">System Design (DSA)</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-3">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2">Contact Us</h4>
          <p className="text-xs text-slate-400">Email: contact@codingninjas.com</p>
          <p className="text-xs text-slate-400">Phone: 1800-123-3598 (Toll-Free)</p>
          <p className="text-xs text-slate-400 leading-relaxed">
            Address: Plot No. 3, Sector 142, Noida, Uttar Pradesh, 201305
          </p>
        </div>
      </div>

      {/* Social & Bottom Bar */}
      <div className="bg-slate-950 py-6 text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs">© 2026 Coding Ninjas Clone. Created with React & Tailwind CSS.</p>
          
          <div className="flex items-center gap-4">
            <a href="#" className="p-2 hover:bg-slate-900 hover:text-white rounded-lg transition-colors" title="Facebook">
              <FaFacebookF className="w-3.5 h-3.5" />
            </a>
            <a href="#" className="p-2 hover:bg-slate-900 hover:text-white rounded-lg transition-colors" title="Twitter">
              <FaTwitter className="w-3.5 h-3.5" />
            </a>
            <a href="#" className="p-2 hover:bg-slate-900 hover:text-white rounded-lg transition-colors" title="Instagram">
              <FaInstagram className="w-3.5 h-3.5" />
            </a>
            <a href="#" className="p-2 hover:bg-slate-900 hover:text-white rounded-lg transition-colors" title="LinkedIn">
              <FaLinkedinIn className="w-3.5 h-3.5" />
            </a>
            <a href="#" className="p-2 hover:bg-slate-900 hover:text-white rounded-lg transition-colors" title="YouTube">
              <FaYoutube className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
