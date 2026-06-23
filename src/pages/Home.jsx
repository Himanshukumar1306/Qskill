import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { useApp } from '../context/AppContext';
import { COURSES, SUCCESS_STORIES, HIRING_PARTNERS, FAQS } from '../services/mockData';
import CourseCard from '../components/CourseCard';
import { 
  FaArrowRight, 
  FaCalendarCheck, 
  FaGraduationCap, 
  FaBriefcase, 
  FaHandshake, 
  FaCode, 
  FaChevronDown,
  FaQuoteLeft
} from 'react-icons/fa';

// Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// Animated Counter Component
const AnimatedCounter = ({ endValue, suffix = "", duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(endValue);
    if (isNaN(end)) return;
    
    const stepTime = 30; // ms
    const totalSteps = duration / stepTime;
    const increment = end / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [endValue, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
};

// FAQ Accordion Item Component
const FAQItem = ({ question, answer, index }) => {
  const [isOpen, setIsOpen] = useState(index === 0);

  return (
    <div className="border border-slate-100 dark:border-slate-800/80 rounded-2xl bg-white dark:bg-slate-900/60 overflow-hidden shadow-sm transition-all duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-5 text-left font-bold text-sm sm:text-base text-slate-900 dark:text-white focus:outline-none cursor-pointer"
      >
        <span>{question}</span>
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
            <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-50 dark:border-slate-800/40">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function Home() {
  const { showToast } = useApp();
  const [isCounselingModalOpen, setIsCounselingModalOpen] = useState(false);
  const [counselingName, setCounselingName] = useState('');
  const [counselingPhone, setCounselingPhone] = useState('');

  const handleCounselingSubmit = (e) => {
    e.preventDefault();
    if (!counselingName || !counselingPhone) {
      showToast('Please fill all details', 'error');
      return;
    }
    showToast(`Booking details received for ${counselingName}! Our counselor will call you shortly.`, 'success');
    setIsCounselingModalOpen(false);
    setCounselingName('');
    setCounselingPhone('');
  };

  return (
    <div className="pb-16 overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 pb-20 md:py-24 bg-gradient-to-b from-orange-50/40 via-white to-white dark:from-slate-900/20 dark:via-[#0B0F19] dark:to-[#0B0F19]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left gap-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100/60 dark:bg-orange-950/40 border border-orange-200/40 dark:border-orange-900/30 text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-wider">
              🚀 India's Most Trusted Coding Bootcamp
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-slate-900 dark:text-white">
              Be a Ninja of the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500">
                Future Tech Stack
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-xl leading-relaxed">
              Accelerate your engineering career with industry-guided programs. Master full-stack development, data analysis, deep learning, or system design with 1:1 doubt clearing.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Link
                to="/courses"
                className="w-full sm:w-auto px-8 py-3.5 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-orange-500/20 hover:shadow-orange-500/35 transition-all flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
              >
                Explore Courses <FaArrowRight />
              </Link>
              
              <button
                onClick={() => setIsCounselingModalOpen(true)}
                className="w-full sm:w-auto px-8 py-3.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <FaCalendarCheck className="text-orange-500" /> Book Free Counseling
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-100 dark:border-slate-800/80 w-full max-w-md">
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl font-black text-slate-900 dark:text-white">100k+</span>
                <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-1">Alumni</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl font-black text-slate-900 dark:text-white">128+</span>
                <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-1">Partners</span>
              </div>
              <div className="flex flex-col items-center lg:items-start">
                <span className="text-2xl font-black text-slate-900 dark:text-white">4.8★</span>
                <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-1">Rating</span>
              </div>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="lg:col-span-5 flex justify-center relative">
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-orange-200/20 dark:bg-orange-500/5 blur-3xl" />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-sm"
            >
              {/* Custom SVG Hero Illustration */}
              <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full drop-shadow-xl">
                {/* Desk Base */}
                <rect x="50" y="400" width="400" height="20" rx="10" fill="#0F172A" />
                <path d="M100 420H400V450H100V420Z" fill="#1E293B" />
                
                {/* Monitor */}
                <rect x="130" y="180" width="240" height="160" rx="12" fill="#334155" />
                <rect x="140" y="190" width="220" height="120" rx="6" fill="#0B0F19" />
                <rect x="235" y="340" width="30" height="60" fill="#475569" />
                <path d="M210 400H290L275 390H225L210 400Z" fill="#1E293B" />
                
                {/* Coding Screen Mockup */}
                <rect x="150" y="200" width="200" height="10" rx="5" fill="#f97316" fillOpacity="0.8" />
                <rect x="150" y="220" width="140" height="10" rx="5" fill="#38bdf8" />
                <rect x="150" y="240" width="180" height="10" rx="5" fill="#a855f7" />
                <rect x="150" y="260" width="110" height="10" rx="5" fill="#22c55e" />
                <rect x="150" y="280" width="70" height="10" rx="5" fill="#facc15" />

                {/* Floating elements */}
                <motion.g
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <circle cx="90" cy="140" r="30" fill="#f97316" />
                  <path d="M82 135L90 145L100 135" stroke="white" strokeWidth="3" strokeLinecap="round" />
                </motion.g>

                <motion.g
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                >
                  <circle cx="410" cy="220" r="25" fill="#38bdf8" />
                  <rect x="400" y="215" width="20" height="10" rx="2" fill="white" />
                </motion.g>

                <motion.g
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <polygon points="250,50 280,100 220,100" fill="#facc15" />
                </motion.g>
              </svg>
            </motion.div>
          </div>

        </div>
      </section>

      {/* 2. FEATURED PROGRAMS */}
      <section className="py-20 bg-white dark:bg-[#0B0F19] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3 mb-12">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">Our Programs</span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">Featured Career Tracks</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Start with fundamentals and master industry techniques with step-by-step mentor programs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {COURSES.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 text-sm font-bold text-orange-500 hover:text-orange-600 transition-colors"
            >
              View All Courses <FaArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. SUCCESS STORIES CAROUSEL */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/30 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3 mb-16">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">Success Stories</span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">Our Alums Work at Top Brands</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Hear directly from engineers who made transitions into product-based software careers.
            </p>
          </div>

          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            spaceBetween={30}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 2 },
            }}
            className="pb-14"
          >
            {SUCCESS_STORIES.map(story => (
              <SwiperSlide key={story.id}>
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between h-[360px] relative overflow-hidden group">
                  <FaQuoteLeft className="absolute right-6 top-6 text-slate-100 dark:text-slate-800 w-16 h-16 pointer-events-none" />
                  
                  {/* Testimonial Quote */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed italic z-10 line-clamp-6">
                    "{story.details}"
                  </p>

                  <div className="flex items-center justify-between gap-4 mt-6 z-10 pt-4 border-t border-slate-50 dark:border-slate-800/50">
                    <div className="flex items-center gap-3">
                      <img
                        src={story.photo}
                        alt={story.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-orange-500/20"
                      />
                      <div className="text-left leading-none">
                        <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{story.name}</h4>
                        <p className="text-[10px] text-slate-400 mt-1">{story.previousRole}</p>
                      </div>
                    </div>

                    <div className="text-right leading-none shrink-0">
                      <p className="text-[10px] text-slate-400">Placed at</p>
                      <h5 className="font-black text-sm text-orange-500 mt-1">{story.currentCompany}</h5>
                      <span className="inline-block mt-1 bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded text-[9px] font-bold">
                        {story.salaryHike} Hike
                      </span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* 4. HIRING PARTNERS */}
      <section className="py-14 bg-white dark:bg-[#0B0F19] transition-colors border-y border-slate-100 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-10">
            Our Graduates Get Hired By Leading Product Brands
          </p>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-8 items-center justify-center">
            {HIRING_PARTNERS.map(partner => (
              <div 
                key={partner.name} 
                className="flex items-center justify-center p-4 bg-slate-50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-100 dark:border-slate-800/40 rounded-xl transition-all duration-300"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-6 md:h-7 object-contain opacity-75 hover:opacity-100 dark:brightness-125 transition-opacity"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LEARNING JOURNEY (TIMELINE) */}
      <section className="py-20 bg-white dark:bg-[#0B0F19] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3 mb-16">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">Learning Path</span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">Your Path to Becoming a Expert</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              A comprehensive system designed to take you from a basic learner to a developer.
            </p>
          </div>

          {/* Timeline Tree */}
          <div className="relative border-l-2 border-orange-500/20 dark:border-orange-900/40 ml-6 md:ml-12 max-w-2xl mx-auto flex flex-col gap-8">
            
            {/* Step 1: Learn */}
            <div className="relative pl-8 text-left">
              <div className="absolute top-1.5 -left-4 w-8 h-8 rounded-full bg-orange-500 border-4 border-white dark:border-[#0B0F19] flex items-center justify-center text-white text-xs font-bold shadow-md z-10">
                1
              </div>
              <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-5 rounded-2xl">
                <span className="text-[10px] font-bold text-orange-500 uppercase tracking-wide">Step 01</span>
                <h4 className="font-extrabold text-slate-900 dark:text-white text-base mt-1">Learn Core Coding</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                  Start with Javascript, Python, or Java. Master variables, conditions, OOPs, and intermediate logic blocks.
                </p>
              </div>
            </div>

            {/* Step 2: Build */}
            <div className="relative pl-8 text-left">
              <div className="absolute top-1.5 -left-4 w-8 h-8 rounded-full bg-orange-500 border-4 border-white dark:border-[#0B0F19] flex items-center justify-center text-white text-xs font-bold shadow-md z-10">
                2
              </div>
              <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-5 rounded-2xl">
                <span className="text-[10px] font-bold text-orange-500 uppercase tracking-wide">Step 02</span>
                <h4 className="font-extrabold text-slate-900 dark:text-white text-base mt-1">Build Projects</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                  Develop active web apps, data models, or system mockups. Apply theoretical modules directly.
                </p>
              </div>
            </div>

            {/* Step 3: Practice */}
            <div className="relative pl-8 text-left">
              <div className="absolute top-1.5 -left-4 w-8 h-8 rounded-full bg-orange-500 border-4 border-white dark:border-[#0B0F19] flex items-center justify-center text-white text-xs font-bold shadow-md z-10">
                3
              </div>
              <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-5 rounded-2xl">
                <span className="text-[10px] font-bold text-orange-500 uppercase tracking-wide">Step 03</span>
                <h4 className="font-extrabold text-slate-900 dark:text-white text-base mt-1">Practice Interview DSA</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                  Practice on CodeStudio. Solve 300+ interview problems covering arrays, graphs, trees, and system design patterns.
                </p>
              </div>
            </div>

            {/* Step 4: Get Hired */}
            <div className="relative pl-8 text-left">
              <div className="absolute top-1.5 -left-4 w-8 h-8 rounded-full bg-orange-500 border-4 border-white dark:border-[#0B0F19] flex items-center justify-center text-white text-xs font-bold shadow-md z-10">
                4
              </div>
              <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-5 rounded-2xl">
                <span className="text-[10px] font-bold text-orange-500 uppercase tracking-wide">Step 04</span>
                <h4 className="font-extrabold text-slate-900 dark:text-white text-base mt-1">Interview & Hired</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                  Get referred to hiring partners, pass the technical rounds, and land your offer with a strong salary hike.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. STATISTICS SECTION */}
      <section className="py-16 bg-slate-900 dark:bg-slate-950 text-white transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          
          <div className="flex flex-col items-center">
            <FaGraduationCap className="text-orange-500 w-10 h-10 mb-3" />
            <span className="text-3xl md:text-4xl font-black">
              <AnimatedCounter endValue="120000" suffix="+" />
            </span>
            <span className="text-xs text-slate-400 uppercase tracking-widest mt-2">Students Trained</span>
          </div>

          <div className="flex flex-col items-center">
            <FaBriefcase className="text-orange-500 w-10 h-10 mb-3" />
            <span className="text-3xl md:text-4xl font-black">
              <AnimatedCounter endValue="1500" suffix="+" />
            </span>
            <span className="text-xs text-slate-400 uppercase tracking-widest mt-2">Placement Offers</span>
          </div>

          <div className="flex flex-col items-center">
            <FaHandshake className="text-orange-500 w-10 h-10 mb-3" />
            <span className="text-3xl md:text-4xl font-black">
              <AnimatedCounter endValue="120" suffix="+" />
            </span>
            <span className="text-xs text-slate-400 uppercase tracking-widest mt-2">Hiring Partners</span>
          </div>

          <div className="flex flex-col items-center">
            <FaCode className="text-orange-500 w-10 h-10 mb-3" />
            <span className="text-3xl md:text-4xl font-black">
              <AnimatedCounter endValue="15" suffix="+" />
            </span>
            <span className="text-xs text-slate-400 uppercase tracking-widest mt-2">Active Courses</span>
          </div>

        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section className="py-20 bg-white dark:bg-[#0B0F19] transition-colors">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3 mb-12">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">Got Questions?</span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">Frequently Asked Questions</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Clear up questions related to placements, course structure, doubt resolution, and refunds.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {FAQS.map((faq, idx) => (
              <FAQItem key={idx} question={faq.question} answer={faq.answer} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Booking Counseling Dialog */}
      <AnimatePresence>
        {isCounselingModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 w-full max-w-md shadow-2xl relative"
            >
              <button
                onClick={() => setIsCounselingModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1 bg-slate-100 dark:bg-slate-800 rounded-full cursor-pointer"
              >
                <FaTimes className="w-4 h-4" />
              </button>

              <div className="text-center flex flex-col gap-2">
                <span className="text-2xl">🎓</span>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Book Free counseling</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Arrange a call with a senior tech counselor to resolve coding career roadmaps.
                </p>
              </div>

              <form onSubmit={handleCounselingSubmit} className="mt-6 flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={counselingName}
                    onChange={(e) => setCounselingName(e.target.value)}
                    placeholder="Enter full name"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={counselingPhone}
                    onChange={(e) => setCounselingPhone(e.target.value)}
                    placeholder="Enter mobile number"
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 text-slate-800 dark:text-slate-100"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-sm font-bold shadow-md shadow-orange-500/10 hover:shadow-orange-500/25 transition-all cursor-pointer"
                >
                  Schedule Call
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Inline component to satisfy imports inside counseling modal
function FaTimes({ className }) {
  return (
    <svg 
      className={className} 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
    </svg>
  );
}
