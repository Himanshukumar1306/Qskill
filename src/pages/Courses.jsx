import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { COURSES } from '../services/mockData';
import CourseCard from '../components/CourseCard';
import SkeletonLoader from '../components/SkeletonLoader';
import { FaFilter, FaSearch, FaTimes, FaUndo } from 'react-icons/fa';

export default function Courses() {
  const { wishlist } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  
  // States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedDuration, setSelectedDuration] = useState('All');
  const [selectedCert, setSelectedCert] = useState('All');
  const [sortBy, setSortBy] = useState('Popular');
  
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  // Sync state with URL search param if present
  useEffect(() => {
    const searchVal = searchParams.get('search');
    if (searchVal) {
      setSearchQuery(searchVal);
    }
  }, [searchParams]);

  // Handle all filtering, sorting, and simulation of loading state
  useEffect(() => {
    setLoading(true);
    const filterTimer = setTimeout(() => {
      let result = [...COURSES];

      // 1. Check if we only want wishlist items
      const filterType = searchParams.get('filter');
      if (filterType === 'wishlist') {
        result = result.filter(course => wishlist.includes(course.id));
      }

      // 2. Search query filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        result = result.filter(course => 
          course.title.toLowerCase().includes(query) ||
          course.category.toLowerCase().includes(query) ||
          course.instructor.name.toLowerCase().includes(query)
        );
      }

      // 3. Category sidebar filter
      if (selectedCategory !== 'All') {
        result = result.filter(course => course.category === selectedCategory);
      }

      // 4. Level sidebar filter
      if (selectedLevel !== 'All') {
        result = result.filter(course => course.level === selectedLevel);
      }

      // 5. Duration sidebar filter
      if (selectedDuration !== 'All') {
        result = result.filter(course => course.duration === selectedDuration);
      }

      // 6. Certification sidebar filter
      if (selectedCert !== 'All') {
        result = result.filter(course => course.certification === selectedCert);
      }

      // 7. Sorting
      if (sortBy === 'Popular') {
        result.sort((a, b) => b.enrolledStudents - a.enrolledStudents);
      } else if (sortBy === 'Rating') {
        result.sort((a, b) => b.rating - a.rating);
      } else if (sortBy === 'PriceLowHigh') {
        result.sort((a, b) => a.price - b.price);
      } else if (sortBy === 'PriceHighLow') {
        result.sort((a, b) => b.price - a.price);
      }

      setFilteredCourses(result);
      setCurrentPage(1); // Reset page to 1 on filter
      setLoading(false);
    }, 600); // 600ms latency to showcase skeleton loaders

    return () => clearTimeout(filterTimer);
  }, [
    searchQuery,
    selectedCategory,
    selectedLevel,
    selectedDuration,
    selectedCert,
    sortBy,
    searchParams,
    wishlist
  ]);

  // Reset all states
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedLevel('All');
    setSelectedDuration('All');
    setSelectedCert('All');
    setSortBy('Popular');
    setSearchParams({});
  };

  // Pagination indexing
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredCourses.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredCourses.length / itemsPerPage);

  const handlePageChange = (pageNo) => {
    setCurrentPage(pageNo);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Categories & metadata unique lists
  const categoriesList = ['All', ...new Set(COURSES.map(c => c.category))];
  const levelsList = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const durationsList = ['All', ...new Set(COURSES.map(c => c.duration))];

  const filterUrlType = searchParams.get('filter');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
            {filterUrlType === 'wishlist' ? '❤️ My Wishlisted Programs' : '📚 Explore Tech bootcamps'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {filterUrlType === 'wishlist' 
              ? `Displaying ${wishlist.length} programs you saved for later.`
              : `Showing ${filteredCourses.length} professional courses to level up your career.`}
          </p>
        </div>

        {/* Sorting Dropdown */}
        <div className="flex items-center gap-2.5 w-full md:w-auto self-stretch md:self-auto justify-end">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold px-3 py-2 rounded-xl focus:outline-none focus:border-orange-500 cursor-pointer"
          >
            <option value="Popular">Most Popular</option>
            <option value="Rating">Highest Rated</option>
            <option value="PriceLowHigh">Price: Low to High</option>
            <option value="PriceHighLow">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Main Grid: Sidebar + Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: FILTERS SIDEBAR */}
        <aside className="lg:col-span-3 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl p-5 flex flex-col gap-6">
          <div className="flex justify-between items-center pb-3 border-b border-slate-200/50 dark:border-slate-800">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <FaFilter className="text-orange-500 w-3.5 h-3.5" /> Filters
            </h3>
            <button
              onClick={handleResetFilters}
              className="text-[10px] font-bold text-slate-500 dark:text-slate-400 hover:text-orange-500 flex items-center gap-1 cursor-pointer transition-colors"
              title="Reset All"
            >
              <FaUndo className="w-2.5 h-2.5" /> Clear
            </button>
          </div>

          {/* Search Sub-bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search title, teacher..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 pl-9 pr-4 py-2 rounded-xl text-xs font-semibold focus:outline-none focus:border-orange-500"
            />
            <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-3 h-3" />
          </div>

          {/* Category Filter */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2.5">Category</h4>
            <div className="flex flex-col gap-1.5">
              {categoriesList.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-orange-500 text-white font-semibold shadow-sm'
                      : 'text-slate-600 dark:text-slate-350 hover:bg-slate-200/40 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Level Filter */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2.5">Difficulty</h4>
            <div className="flex flex-col gap-1.5">
              {levelsList.map(lvl => (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    selectedLevel === lvl
                      ? 'bg-orange-500 text-white font-semibold shadow-sm'
                      : 'text-slate-600 dark:text-slate-350 hover:bg-slate-200/40 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Duration Filter */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2.5">Duration</h4>
            <div className="flex flex-col gap-1.5">
              {durationsList.map(dur => (
                <button
                  key={dur}
                  onClick={() => setSelectedDuration(dur)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    selectedDuration === dur
                      ? 'bg-orange-500 text-white font-semibold shadow-sm'
                      : 'text-slate-600 dark:text-slate-350 hover:bg-slate-200/40 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {dur}
                </button>
              ))}
            </div>
          </div>

          {/* Certification Filter */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2.5">Certification</h4>
            <div className="flex flex-col gap-1.5">
              {['All', 'Yes', 'No'].map(cert => (
                <button
                  key={cert}
                  onClick={() => setSelectedCert(cert)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    selectedCert === cert
                      ? 'bg-orange-500 text-white font-semibold shadow-sm'
                      : 'text-slate-600 dark:text-slate-350 hover:bg-slate-200/40 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {cert === 'All' ? 'All' : cert === 'Yes' ? 'With Certification' : 'No Certification'}
                </button>
              ))}
            </div>
          </div>

        </aside>

        {/* RIGHT COLUMN: RESULTS GRID */}
        <main className="lg:col-span-9 flex flex-col gap-8 w-full">
          
          {loading ? (
            <SkeletonLoader type="course" count={3} />
          ) : filteredCourses.length === 0 ? (
            <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl p-12 text-center flex flex-col items-center justify-center gap-4">
              <span className="text-4xl">🔍</span>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">No courses matched your filters</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 max-w-sm leading-relaxed">
                Try clearing search terms or selecting different tags from the sidebar filters.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-2 px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold shadow transition-colors cursor-pointer"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <>
              {/* Courses Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentItems.map(course => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>

              {/* Pagination Row */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-6">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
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
                      onClick={() => handlePageChange(i + 1)}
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
                    onClick={() => handlePageChange(currentPage + 1)}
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
