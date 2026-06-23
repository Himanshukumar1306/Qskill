import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { COURSES } from '../services/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaStar, 
  FaHeart, 
  FaRegHeart, 
  FaPlayCircle, 
  FaClock, 
  FaBookOpen, 
  FaChevronDown, 
  FaGraduationCap, 
  FaBriefcase, 
  FaCertificate, 
  FaHeadset 
} from 'react-icons/fa';

// Curriculum Module Component
const CurriculumModule = ({ module, index }) => {
  const [isOpen, setIsOpen] = useState(index === 0);

  return (
    <div className="border border-slate-100 dark:border-slate-800/80 rounded-2xl bg-white dark:bg-slate-900/60 overflow-hidden shadow-sm transition-colors duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-5 text-left font-bold text-sm sm:text-base text-slate-900 dark:text-white focus:outline-none cursor-pointer"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <span className="text-orange-500 text-xs font-semibold uppercase">{module.duration}</span>
          <span className="hidden sm:inline text-slate-300">•</span>
          <span>{module.moduleName}</span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-orange-500 shrink-0 ml-4"
        >
          <FaChevronDown className="w-4 h-4" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-650 dark:text-slate-400 border-t border-slate-50 dark:border-slate-850">
              <ul className="flex flex-col gap-3.5 mt-3">
                {module.lessons.map((lesson, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <FaPlayCircle className="w-4.5 h-4.5 text-orange-500 shrink-0 mt-0.5" />
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function CourseDetails() {
  const { courseId } = useParams();
  const { toggleWishlist, isInWishlist, showToast } = useApp();
  
  const course = COURSES.find(c => c.id === courseId);
  const wishlisted = course ? isInWishlist(course.id) : false;

  if (!course) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center flex flex-col items-center justify-center gap-4">
        <span className="text-4xl">⚠️</span>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Course Not Found</h2>
        <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
          The course page you are looking for does not exist or has been relocated.
        </p>
        <Link
          to="/courses"
          className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold shadow transition-colors"
        >
          Back to Courses
        </Link>
      </div>
    );
  }

  const handleEnrollClick = () => {
    showToast(`Successfully registered for ${course.title}!`, 'success');
  };

  // Simulated student reviews
  const reviews = [
    { name: "Siddharth K.", rating: 5, date: "2 Weeks ago", content: "Extremely structured. The mentor support is what makes it stand out. Whenever I had a bug in Mongoose schemas, resolvers cleared it up within 10 minutes." },
    { name: "Meera Nair", rating: 5, date: "1 Month ago", content: "Excellent deep-dive. From OOPs foundations to deploying container models, everything is covered. Landed a developer job at a great fintech startup." },
    { name: "Punit Aggarwal", rating: 4, date: "1 Month ago", content: "The assignments are tough but you learn a lot. Great portfolio pieces. Highly recommended if you want to push your limits." }
  ];

  return (
    <div className="pb-20">
      
      {/* 1. HERO BANNER */}
      <section className="bg-slate-900 dark:bg-slate-950 text-white py-14 sm:py-20 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-8 flex flex-col gap-5 text-left">
            <span className="text-xs font-extrabold text-orange-500 uppercase tracking-widest">
              {course.category}
            </span>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              {course.title}
            </h1>
            
            <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
              {course.description}
            </p>

            {/* Ratings, Enrolled count, Level */}
            <div className="flex items-center gap-4 flex-wrap text-xs font-semibold text-slate-350">
              <div className="flex items-center gap-1 text-amber-400">
                <FaStar className="w-4 h-4 pb-0.5" />
                <span className="text-white font-black">{course.rating}</span>
                <span>({course.reviewsCount} reviews)</span>
              </div>
              <span>•</span>
              <span>{course.enrolledStudents.toLocaleString()} Students Enrolled</span>
              <span>•</span>
              <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-extrabold ${
                course.level === 'Beginner' ? 'bg-emerald-500/20 text-emerald-400' :
                course.level === 'Intermediate' ? 'bg-blue-500/20 text-blue-400' :
                'bg-indigo-500/20 text-indigo-400'
              }`}>
                {course.level}
              </span>
            </div>

            {/* Technical metrics */}
            <div className="flex items-center gap-6 mt-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <FaClock className="w-4 h-4 text-orange-500" />
                <span>{course.duration} Duration</span>
              </div>
              <div className="flex items-center gap-2">
                <FaBookOpen className="w-4 h-4 text-orange-500" />
                <span>{course.lessons} Lectures</span>
              </div>
            </div>
          </div>

          {/* Hero Right Pricing / CTA Card */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-2xl text-slate-850 dark:text-white flex flex-col gap-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wide">Investment</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-black text-slate-950 dark:text-white">₹{course.price.toLocaleString()}</span>
                  <span className="text-sm text-slate-400 line-through">₹{course.originalPrice.toLocaleString()}</span>
                </div>
                <span className="inline-block mt-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded">
                  Save {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}%
                </span>
              </div>

              {/* Wishlist Heart */}
              <button
                onClick={() => toggleWishlist(course.id)}
                className="p-2.5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-350 hover:text-rose-500 rounded-2xl transition-colors cursor-pointer"
                title="Wishlist"
              >
                {wishlisted ? <FaHeart className="w-5 h-5 text-rose-500" /> : <FaRegHeart className="w-5 h-5" />}
              </button>
            </div>

            <button
              onClick={handleEnrollClick}
              className="w-full py-3.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-orange-500/20 hover:shadow-orange-500/35 transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.01]"
            >
              Enroll Now
            </button>

            <p className="text-[10px] text-center text-slate-400">
              *0% Cost EMIs available at ₹{Math.round(course.price / 12).toLocaleString()}/month. 7-day money-back guarantee.
            </p>
          </div>

        </div>
      </section>

      {/* 2. HIGHLIGHTS BAR */}
      <section className="py-8 bg-slate-50 dark:bg-slate-900/40 border-b border-slate-100 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-slate-850 dark:text-slate-200">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center text-orange-500 shrink-0">
              <FaHeadset className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="text-xs font-bold leading-tight">1:1 Doubts</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Resolved in minutes</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center text-orange-500 shrink-0">
              <FaGraduationCap className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="text-xs font-bold leading-tight">15+ Projects</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Build portfolio cases</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center text-orange-500 shrink-0">
              <FaCertificate className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="text-xs font-bold leading-tight">Certification</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Verified certificates</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center text-orange-500 shrink-0">
              <FaBriefcase className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="text-xs font-bold leading-tight">Placements</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Direct referral portal</p>
            </div>
          </div>

        </div>
      </section>

      {/* 3. CURRICULUM SECTION */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left flex flex-col gap-2.5 mb-8">
          <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">Syllabus Breakdown</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">What You Will Learn</h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Our modules are structured step-by-step from foundations to deployment protocols.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {course.curriculum.map((module, idx) => (
            <CurriculumModule key={idx} module={module} index={idx} />
          ))}
        </div>
      </section>

      {/* 4. INSTRUCTOR PROFILE */}
      <section className="py-12 bg-slate-50 dark:bg-slate-900/30 transition-colors border-y border-slate-100 dark:border-slate-800/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="font-black text-xl text-slate-900 dark:text-white text-left mb-6">Your Instructor</h3>
          
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 shadow-sm">
            <img 
              src={course.instructor.avatar} 
              alt={course.instructor.name}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover shadow-md border-2 border-orange-500/10"
            />
            <div className="text-center sm:text-left flex flex-col gap-2">
              <h4 className="font-extrabold text-lg text-slate-950 dark:text-white">{course.instructor.name}</h4>
              <p className="text-xs font-bold text-orange-500">{course.instructor.role}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                Instructor {course.instructor.name} designs the curriculum content, conducts code reviews, and coordinates mock interview sessions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. STUDENT REVIEWS */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="font-black text-xl text-slate-900 dark:text-white text-left mb-8">Course Reviews</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev, idx) => (
            <div 
              key={idx} 
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm flex flex-col justify-between text-left h-[200px]"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold text-slate-900 dark:text-white">{rev.name}</span>
                  <span className="text-slate-400">{rev.date}</span>
                </div>
                
                <div className="flex items-center gap-0.5 text-amber-400 text-xs">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i}>{i < rev.rating ? '★' : '☆'}</span>
                  ))}
                </div>
                
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed line-clamp-4">
                  "{rev.content}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
