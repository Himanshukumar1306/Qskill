import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { FaHeart, FaRegHeart, FaExchangeAlt, FaStar, FaClock, FaBookOpen } from 'react-icons/fa';

export default function CourseCard({ course }) {
  const { 
    isInWishlist, 
    toggleWishlist, 
    addToCompare, 
    removeFromCompare, 
    isInCompare,
    showToast 
  } = useApp();
  
  const navigate = useNavigate();
  const wishlisted = isInWishlist(course.id);
  const compared = isInCompare(course.id);

  const handleCompareChange = (e) => {
    e.stopPropagation();
    if (compared) {
      removeFromCompare(course.id);
    } else {
      addToCompare(course);
    }
  };

  const handleEnrollClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    showToast(`Successfully enrolled in ${course.title}!`, 'success');
  };

  return (
    <motion.div
      whileHover={{ y: -6, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.08)' }}
      transition={{ duration: 0.2 }}
      className="group relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm flex flex-col h-full"
    >
      {/* Thumbnail Header */}
      <div className="relative overflow-hidden aspect-video bg-slate-100 dark:bg-slate-800">
        <img 
          src={course.thumbnail} 
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Wishlist Button Overlay */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(course.id);
          }}
          className="absolute top-3 right-3 p-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded-full text-slate-600 dark:text-slate-300 hover:text-rose-500 dark:hover:text-rose-500 transition-colors shadow-sm cursor-pointer z-10"
        >
          {wishlisted ? <FaHeart className="w-4 h-4 text-rose-500" /> : <FaRegHeart className="w-4 h-4" />}
        </button>

        {/* Level Badge Overlay */}
        <span className={`absolute bottom-3 left-3 px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
          course.level === 'Beginner' ? 'bg-emerald-500 text-white' :
          course.level === 'Intermediate' ? 'bg-blue-500 text-white' :
          'bg-indigo-600 text-white'
        }`}>
          {course.level}
        </span>
      </div>

      {/* Content Box */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Rating and Enrolled count */}
        <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-0.5 text-amber-500 font-bold">
            <FaStar className="w-3.5 h-3.5 mb-0.5" />
            <span>{course.rating}</span>
          </div>
          <span>•</span>
          <span>{course.enrolledStudents.toLocaleString()} Enrolled</span>
        </div>

        {/* Title */}
        <Link to={`/courses/${course.id}`} className="mt-2.5 focus:outline-none">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors leading-snug line-clamp-2 min-h-[40px]">
            {course.title}
          </h3>
        </Link>

        {/* Instructor Info */}
        <div className="flex items-center gap-2 mt-4">
          <img 
            src={course.instructor.avatar} 
            alt={course.instructor.name}
            className="w-7 h-7 rounded-full object-cover border border-slate-100 dark:border-slate-800"
          />
          <div className="text-left leading-none">
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{course.instructor.name}</p>
            <p className="text-[9px] text-slate-400 mt-0.5 truncate max-w-[150px]">{course.instructor.role}</p>
          </div>
        </div>

        {/* Info Border Divider */}
        <div className="border-t border-slate-100 dark:border-slate-800/80 my-4" />

        {/* Technical specifications */}
        <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5">
            <FaClock className="w-3.5 h-3.5 text-slate-400" />
            <span>{course.duration}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FaBookOpen className="w-3.5 h-3.5 text-slate-400" />
            <span>{course.lessons} Lectures</span>
          </div>
        </div>

        {/* Add to Compare checkbox bar */}
        <div className="mt-4 flex items-center justify-between">
          <label className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 cursor-pointer select-none">
            <input 
              type="checkbox" 
              checked={compared}
              onChange={handleCompareChange}
              className="w-3.5 h-3.5 rounded border-slate-300 text-orange-500 focus:ring-orange-500 accent-orange-500 cursor-pointer"
            />
            <span className="flex items-center gap-1">
              <FaExchangeAlt className="w-3 h-3 text-slate-400" /> Compare
            </span>
          </label>
        </div>

        {/* CTA Area */}
        <div className="mt-auto pt-5 flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <span className="text-lg font-black text-slate-900 dark:text-white">₹{course.price.toLocaleString()}</span>
            <span className="text-xs text-slate-400 line-through">₹{course.originalPrice.toLocaleString()}</span>
          </div>

          <button
            onClick={handleEnrollClick}
            className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold shadow-md shadow-orange-500/10 transition-colors cursor-pointer"
          >
            Enroll Now
          </button>
        </div>
      </div>
    </motion.div>
  );
}
