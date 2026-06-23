import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { FaEye, FaEyeSlash, FaLock, FaEnvelope, FaUser } from 'react-icons/fa';

export default function Signup() {
  const { signup, showToast } = useApp();
  const navigate = useNavigate();

  // States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      showToast('Please fill all registration details', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }

    if (password.length < 6) {
      showToast('Password must be at least 6 characters long', 'error');
      return;
    }

    if (password !== confirmPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }

    // Call simulated signup context method
    const success = signup(name, email, password);
    if (success) {
      navigate('/');
    }
  };

  return (
    <div className="min-h-[85vh] grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden items-stretch">
      
      {/* LEFT COLUMN: BRAND DETAILS PANEL */}
      <div className="hidden lg:col-span-5 bg-slate-900 text-white p-12 flex-col justify-between text-left relative overflow-hidden">
        {/* Background mesh */}
        <div className="absolute inset-0 bg-gradient-to-tr from-orange-650/20 to-transparent pointer-events-none" />
        
        {/* Logo */}
        <div className="z-10">
          <Link to="/" className="flex items-center gap-1.5 focus:outline-none">
            <span className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center text-white font-black text-lg">
              N
            </span>
            <span className="font-extrabold text-xl tracking-tight text-white">
              CODING<span className="text-orange-500 ml-1">NINJAS</span>
            </span>
          </Link>
        </div>

        {/* Motivational slogans */}
        <div className="z-10 flex flex-col gap-4 max-w-sm mt-12 mb-12">
          <h2 className="text-3xl font-black leading-tight">
            Learn from the Best in Industry
          </h2>
          <p className="text-sm text-slate-450 leading-relaxed">
            Create a free account to shortlist coding tracks, read technical roadmaps, and schedule counseling sessions.
          </p>
        </div>

        {/* Footer info */}
        <div className="z-10 text-xs text-slate-555">
          © 2026 Coding Ninjas Clone
        </div>
      </div>

      {/* RIGHT COLUMN: SIGNUP FORM PANEL */}
      <div className="col-span-1 lg:col-span-7 bg-white dark:bg-[#0B0F19] p-8 sm:p-16 flex items-center justify-center w-full">
        <div className="max-w-md w-full flex flex-col gap-6 text-left">
          
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">Create Account</h1>
            <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-500 mt-1">
              Start your professional coding journey today.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-550 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Coding Ninja"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-orange-500 text-slate-800 dark:text-slate-150"
                />
                <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-550 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@email.com"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-orange-500 text-slate-800 dark:text-slate-150"
                />
                <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-550 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-10 pr-12 py-2.5 text-xs focus:outline-none focus:border-orange-500 text-slate-800 dark:text-slate-150"
                />
                <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
                
                {/* Visibility Toggle */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-650 cursor-pointer"
                >
                  {showPassword ? <FaEyeSlash className="w-4 h-4" /> : <FaEye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-550 mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl pl-10 pr-12 py-2.5 text-xs focus:outline-none focus:border-orange-500 text-slate-800 dark:text-slate-150"
                />
                <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
                
                {/* Visibility Toggle */}
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-650 cursor-pointer"
                >
                  {showConfirmPassword ? <FaEyeSlash className="w-4 h-4" /> : <FaEye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="mt-4 w-full py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold shadow-md shadow-orange-500/10 hover:shadow-orange-500/25 transition-all cursor-pointer"
            >
              Sign Up
            </button>

          </form>

          {/* Login Link */}
          <div className="text-center text-xs text-slate-500 mt-2 border-t border-slate-100 dark:border-slate-800/60 pt-4">
            Already have an account?{' '}
            <Link to="/login" className="text-orange-500 hover:text-orange-600 font-bold">
              Log In
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
}
