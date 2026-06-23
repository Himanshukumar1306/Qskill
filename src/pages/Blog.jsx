import React, { useState, useEffect } from 'react';
import { BLOGS } from '../services/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch, FaCalendarAlt, FaClock, FaTag, FaUndo } from 'react-icons/fa';

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedTag, setSelectedTag] = useState('');
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  useEffect(() => {
    let result = [...BLOGS];

    // Category Filter
    if (selectedCategory !== 'All') {
      result = result.filter(blog => blog.category === selectedCategory);
    }

    // Tag Filter
    if (selectedTag) {
      result = result.filter(blog => blog.tags.includes(selectedTag));
    }

    // Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(blog => 
        blog.title.toLowerCase().includes(q) ||
        blog.excerpt.toLowerCase().includes(q) ||
        blog.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    setFilteredBlogs(result);
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, selectedTag]);

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedTag('');
  };

  // Pagination calculation
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentBlogs = filteredBlogs.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredBlogs.length / itemsPerPage);

  const categories = ['All', ...new Set(BLOGS.map(b => b.category))];
  const allTags = [...new Set(BLOGS.flatMap(b => b.tags))];

  // The very first blog in mockData serves as the 'Featured Article' if no filter is active
  const featuredBlog = BLOGS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-3 mb-12">
        <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">Tech Insights</span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
          Coding Ninjas Blog
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Stay updated with programming tutorials, career roadmaps, and system architecture blueprints.
        </p>
      </div>

      {/* FEATURED BLOG BANNER (Only shows on Page 1 when no search/tag filter is applied) */}
      {!searchQuery && selectedCategory === 'All' && !selectedTag && currentPage === 1 && featuredBlog && (
        <div className="mb-14 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center text-left">
          <div className="lg:col-span-7 h-64 lg:h-96 relative overflow-hidden bg-slate-100 dark:bg-slate-800">
            <img
              src={featuredBlog.coverImage}
              alt={featuredBlog.title}
              className="w-full h-full object-cover hover:scale-102 transition-transform duration-500"
            />
            <span className="absolute top-4 left-4 bg-orange-500 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-lg">
              Featured Post
            </span>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col gap-4">
            <span className="text-[10px] font-extrabold uppercase tracking-wide text-orange-500">
              {featuredBlog.category}
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-snug">
              {featuredBlog.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {featuredBlog.excerpt}
            </p>

            <div className="flex items-center gap-4 text-[10px] text-slate-400 font-semibold mt-2">
              <span className="flex items-center gap-1.5"><FaCalendarAlt /> {featuredBlog.date}</span>
              <span className="flex items-center gap-1.5"><FaClock /> {featuredBlog.readTime}</span>
            </div>

            <div className="flex items-center gap-2.5 mt-4 pt-4 border-t border-slate-50 dark:border-slate-800/60">
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs uppercase text-slate-700">
                {featuredBlog.author.charAt(0)}
              </div>
              <div className="leading-none text-left">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{featuredBlog.author}</p>
                <p className="text-[10px] text-slate-400 mt-1">Instructor</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MAIN LAYOUT: Sidebar (Filters) + Grid (Blogs) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: FILTERS & SEARCH SIDEBAR */}
        <aside className="lg:col-span-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl p-5 flex flex-col gap-6 text-left">
          
          {/* Header */}
          <div className="flex justify-between items-center pb-3 border-b border-slate-200/50 dark:border-slate-800">
            <h3 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">Filter Blogs</h3>
            <button
              onClick={resetAllFilters}
              className="text-[10px] font-bold text-slate-500 dark:text-slate-400 hover:text-orange-500 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <FaUndo className="w-2.5 h-2.5" /> Clear
            </button>
          </div>

          {/* Search bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 pl-9 pr-4 py-2 rounded-xl text-xs font-semibold focus:outline-none focus:border-orange-500"
            />
            <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-3 h-3" />
          </div>

          {/* Category List */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">Categories</h4>
            <div className="flex flex-col gap-1.5">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setSelectedTag(''); // Clear tag on category change
                  }}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-orange-500 text-white font-bold shadow-sm'
                      : 'text-slate-650 dark:text-slate-350 hover:bg-slate-200/40 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Tag Cloud */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">Tag Cloud</h4>
            <div className="flex flex-wrap gap-1.5">
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(selectedTag === tag ? '' : tag)}
                  className={`px-2.5 py-1 rounded-md text-[10px] font-bold border transition-colors cursor-pointer flex items-center gap-1 ${
                    selectedTag === tag
                      ? 'bg-orange-500 border-orange-500 text-white shadow-sm'
                      : 'bg-white dark:bg-slate-850 border-slate-200/60 dark:border-slate-750 text-slate-600 dark:text-slate-350 hover:bg-slate-150'
                  }`}
                >
                  <FaTag className="w-2 h-2 shrink-0 text-slate-400 group-hover:text-white" />
                  <span>{tag}</span>
                </button>
              ))}
            </div>
          </div>

        </aside>

        {/* RIGHT COLUMN: BLOG CARDS LIST */}
        <main className="lg:col-span-9 flex flex-col gap-8 w-full">
          
          {currentBlogs.length === 0 ? (
            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl p-12 text-center flex flex-col items-center justify-center gap-4">
              <span className="text-4xl">📚</span>
              <h3 className="font-bold text-slate-950 dark:text-white">No articles matched your filters</h3>
              <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                Try resetting or clearing query terms to reload posts.
              </p>
              <button
                onClick={resetAllFilters}
                className="px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold shadow transition-colors cursor-pointer"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              {/* Blogs Card Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentBlogs.map(blog => (
                  <motion.div
                    layout
                    key={blog.id}
                    className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col text-left h-full"
                  >
                    <div className="aspect-video w-full relative overflow-hidden bg-slate-100 dark:bg-slate-800">
                      <img
                        src={blog.coverImage}
                        alt={blog.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute bottom-3 left-3 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm px-2 py-0.5 rounded text-[9px] font-extrabold uppercase text-orange-500">
                        {blog.category}
                      </span>
                    </div>

                    <div className="p-5 flex flex-col flex-grow gap-3 justify-between">
                      <div className="flex flex-col gap-2.5">
                        <div className="flex items-center gap-3 text-[9px] text-slate-400 font-semibold leading-none">
                          <span className="flex items-center gap-1"><FaCalendarAlt /> {blog.date}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1"><FaClock /> {blog.readTime}</span>
                        </div>
                        
                        <h3 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-2 leading-snug">
                          {blog.title}
                        </h3>
                        
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                          {blog.excerpt}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-50 dark:border-slate-800/50">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center font-bold text-[10px] uppercase text-slate-700 dark:text-slate-300">
                            {blog.author.charAt(0)}
                          </div>
                          <span className="text-[10px] font-bold text-slate-800 dark:text-slate-250">{blog.author}</span>
                        </div>

                        {/* Tag list */}
                        <div className="flex items-center gap-1">
                          <span className="text-[9px] font-bold text-slate-400">#{blog.tags[0]}</span>
                        </div>
                      </div>
                    </div>

                  </motion.div>
                ))}
              </div>

              {/* Pagination Rows */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-6">
                  <button
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                      currentPage === 1 
                        ? 'border-slate-150 text-slate-350 dark:border-slate-800 dark:text-slate-600 cursor-not-allowed' 
                        : 'border-slate-200 text-slate-700 dark:border-slate-800 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer'
                    }`}
                  >
                    Prev
                  </button>

                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`w-8 h-8 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        currentPage === i + 1
                          ? 'bg-orange-500 text-white font-extrabold shadow'
                          : 'border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                      currentPage === totalPages 
                        ? 'border-slate-150 text-slate-350 dark:border-slate-800 dark:text-slate-600 cursor-not-allowed' 
                        : 'border-slate-200 text-slate-700 dark:border-slate-800 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer'
                    }`}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}

        </main>
      </div>

    </div>
  );
}
