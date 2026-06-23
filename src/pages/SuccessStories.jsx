import React, { useState, useEffect } from 'react';
import { SUCCESS_STORIES, HIRING_PARTNERS } from '../services/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGraduationCap, FaAngleDoubleUp, FaBuilding, FaSearch, FaTimesCircle } from 'react-icons/fa';

export default function SuccessStories() {
  const [selectedCompany, setSelectedCompany] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredStories, setFilteredStories] = useState([]);

  useEffect(() => {
    let result = [...SUCCESS_STORIES];

    // Filter by Company
    if (selectedCompany !== 'All') {
      result = result.filter(story => story.currentCompany.toLowerCase() === selectedCompany.toLowerCase());
    }

    // Filter by Course Category
    if (selectedCategory !== 'All') {
      result = result.filter(story => story.courseTaken.toLowerCase().includes(selectedCategory.toLowerCase()));
    }

    // Filter by Search Input (Name, previous background, details)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(story => 
        story.name.toLowerCase().includes(q) ||
        story.previousRole.toLowerCase().includes(q) ||
        story.currentRole.toLowerCase().includes(q) ||
        story.details.toLowerCase().includes(q)
      );
    }

    setFilteredStories(result);
  }, [selectedCompany, selectedCategory, searchQuery]);

  const resetAllFilters = () => {
    setSelectedCompany('All');
    setSelectedCategory('All');
    setSearchQuery('');
  };

  const courseCategories = ['All', 'Full Stack', 'Data Science', 'System Design', 'Generative AI', 'Data Analytics'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-3 mb-10">
        <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">Alumni Impact</span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
          Where Our Ninjas Work
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Explore career outcomes of students who successfully transitioned into product roles.
        </p>
      </div>

      {/* SEARCH AND FILTER CONTROLS */}
      <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 mb-10 flex flex-col gap-6">
        
        {/* Row 1: Search & Course Categories */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="relative w-full lg:max-w-sm shrink-0">
            <input
              type="text"
              placeholder="Search by name, role, background..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-150 pl-9 pr-4 py-2 rounded-xl text-xs font-semibold focus:outline-none focus:border-orange-500"
            />
            <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-3 h-3" />
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full justify-start lg:justify-end pb-1 lg:pb-0">
            {courseCategories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  selectedCategory === cat
                    ? 'bg-orange-500 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/60 text-slate-650 dark:text-slate-300 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Row 2: Companies Selector */}
        <div className="border-t border-slate-200/40 dark:border-slate-800/80 pt-4 flex flex-col gap-3">
          <span className="text-[10px] text-left font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Filter By Target Company</span>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setSelectedCompany('All')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all border ${
                selectedCompany === 'All'
                  ? 'bg-slate-900 border-slate-900 text-white dark:bg-white dark:border-white dark:text-slate-900'
                  : 'bg-white dark:bg-slate-800 border-slate-200/60 dark:border-slate-700/60 text-slate-700 dark:text-slate-350 hover:bg-slate-150'
              }`}
            >
              All Companies
            </button>
            
            {HIRING_PARTNERS.map(partner => (
              <button
                key={partner.name}
                onClick={() => setSelectedCompany(partner.name)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all border flex items-center gap-2 ${
                  selectedCompany.toLowerCase() === partner.name.toLowerCase()
                    ? 'bg-orange-500 border-orange-500 text-white shadow-sm'
                    : 'bg-white dark:bg-slate-800 border-slate-200/60 dark:border-slate-700/60 text-slate-700 dark:text-slate-350 hover:bg-slate-150'
                }`}
              >
                <span>{partner.name}</span>
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* STORY CARDS GRID */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredStories.map(story => (
            <motion.div
              layout
              key={story.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row gap-6 relative overflow-hidden"
            >
              {/* Profile Image & Background */}
              <div className="flex flex-col items-center md:items-start shrink-0 text-center md:text-left gap-3 w-full md:w-36">
                <img 
                  src={story.photo} 
                  alt={story.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-orange-500/10 shadow"
                />
                <div>
                  <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">{story.name}</h3>
                  <p className="text-[10px] text-slate-400 font-semibold mt-1 leading-tight">{story.previousRole}</p>
                </div>
              </div>

              {/* Story Details */}
              <div className="flex flex-col justify-between text-left gap-4 flex-grow">
                <div>
                  {/* Category Badge & Company Badges */}
                  <div className="flex justify-between items-start gap-2 flex-wrap">
                    <span className="text-[9px] font-extrabold uppercase tracking-wide text-orange-500 bg-orange-50 dark:bg-orange-950/20 px-2 py-0.5 rounded">
                      {story.courseTaken.split(' ')[0]} Track
                    </span>
                    <span className="flex items-center gap-1 bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 text-[10px] font-black px-2 py-0.5 rounded">
                      <FaAngleDoubleUp /> {story.salaryHike} Hike
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 mt-3 text-xs text-slate-700 dark:text-slate-200">
                    <FaBuilding className="text-orange-500 w-3.5 h-3.5" />
                    <span className="font-bold">Placed at:</span>
                    <span className="font-extrabold text-orange-500">{story.currentCompany}</span>
                    <span className="text-slate-400">({story.currentRole})</span>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-450 mt-3.5 leading-relaxed italic">
                    "{story.details}"
                  </p>
                </div>

                <div className="flex items-center gap-2 text-[10px] text-slate-450 dark:text-slate-500 border-t border-slate-50 dark:border-slate-800/60 pt-3">
                  <FaGraduationCap className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-semibold">{story.courseTaken}</span>
                </div>
              </div>

            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty State */}
      {filteredStories.length === 0 && (
        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-12 text-center flex flex-col items-center justify-center gap-4 mt-8">
          <span className="text-4xl">🔎</span>
          <h3 className="font-bold text-slate-850 dark:text-white">No stories found matching your filter</h3>
          <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
            Try resetting filters or changing the search keyword.
          </p>
          <button
            onClick={resetAllFilters}
            className="px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold shadow transition-colors cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      )}

    </div>
  );
}
