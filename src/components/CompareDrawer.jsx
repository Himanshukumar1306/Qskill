import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { FaTrash, FaExchangeAlt, FaTimes, FaCheck, FaTimesCircle } from 'react-icons/fa';

export default function CompareDrawer() {
  const { compareList, removeFromCompare, clearCompare } = useApp();
  const [isOpenCompareModal, setIsOpenCompareModal] = useState(false);

  if (compareList.length === 0) return null;

  return (
    <>
      {/* Sticky Bottom Compare Bar */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 200 }}
        className="fixed bottom-0 left-0 right-0 z-45 bg-slate-900 border-t border-slate-800 text-white shadow-2xl py-4 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4"
      >
        <div className="flex items-center gap-4 flex-wrap justify-center">
          <div className="flex items-center gap-2">
            <FaExchangeAlt className="text-orange-500 w-5 h-5 animate-pulse" />
            <span className="font-semibold text-sm">Compare Courses ({compareList.length}/3)</span>
          </div>
          
          <div className="flex items-center gap-3">
            {compareList.map(course => (
              <div 
                key={course.id} 
                className="flex items-center gap-2 bg-slate-800 border border-slate-700/80 px-3 py-1.5 rounded-lg text-xs font-medium"
              >
                <span className="truncate max-w-[120px]">{course.title}</span>
                <button 
                  onClick={() => removeFromCompare(course.id)}
                  className="text-slate-400 hover:text-rose-500 cursor-pointer"
                  title="Remove"
                >
                  <FaTimes />
                </button>
              </div>
            ))}
            
            {compareList.length < 3 && (
              <div className="text-xs text-slate-400 border border-dashed border-slate-700 px-3 py-1.5 rounded-lg">
                + Add up to {3 - compareList.length} more
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={clearCompare}
            className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg cursor-pointer transition-colors"
          >
            Clear All
          </button>
          
          <button
            onClick={() => setIsOpenCompareModal(true)}
            disabled={compareList.length < 2}
            className={`px-5 py-2 text-xs font-semibold rounded-lg shadow-md transition-all cursor-pointer flex items-center gap-1.5 ${
              compareList.length >= 2 
                ? 'bg-orange-500 hover:bg-orange-600 text-white hover:scale-105 active:scale-95' 
                : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
            }`}
          >
            Compare Now
          </button>
        </div>
      </motion.div>

      {/* Side-by-Side Comparison Modal */}
      <AnimatePresence>
        {isOpenCompareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-6xl shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800"
            >
              {/* Modal Header */}
              <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-slate-950 dark:text-white">Compare Programs</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Side-by-side analysis to help you pick the right track.
                  </p>
                </div>
                <button
                  onClick={() => setIsOpenCompareModal(false)}
                  className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full cursor-pointer text-slate-600 dark:text-slate-300 transition-colors"
                >
                  <FaTimes className="w-5 h-5" />
                </button>
              </div>

              {/* Comparison Grid Table */}
              <div className="p-6 overflow-x-auto max-h-[70vh] no-scrollbar">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr>
                      <th className="p-4 bg-slate-50 dark:bg-slate-950 rounded-tl-xl text-slate-600 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider w-[220px]">
                        Attribute
                      </th>
                      {compareList.map(course => (
                        <th 
                          key={course.id}
                          className="p-4 bg-slate-50 dark:bg-slate-950 text-slate-950 dark:text-white font-bold text-sm"
                        >
                          <div className="flex flex-col gap-2">
                            <span className="text-orange-500 text-xs font-semibold uppercase">{course.category}</span>
                            <span className="line-clamp-2 text-base leading-snug">{course.title}</span>
                          </div>
                        </th>
                      ))}
                      {/* Empty headers for padding up to 3 columns */}
                      {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                        <th key={i} className="p-4 bg-slate-50 dark:bg-slate-950 text-slate-400 font-medium text-sm italic">
                          Empty slot
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {/* Level */}
                    <tr>
                      <td className="p-4 font-semibold text-sm text-slate-500 dark:text-slate-400">Level</td>
                      {compareList.map(course => (
                        <td key={course.id} className="p-4 text-sm font-medium text-slate-800 dark:text-slate-200">
                          <span className={`px-2 py-0.5 rounded text-xs ${
                            course.level === 'Beginner' ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300' :
                            course.level === 'Intermediate' ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300' :
                            'bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300'
                          }`}>
                            {course.level}
                          </span>
                        </td>
                      ))}
                      {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                        <td key={i} className="p-4 text-sm text-slate-400">-</td>
                      ))}
                    </tr>

                    {/* Price */}
                    <tr>
                      <td className="p-4 font-semibold text-sm text-slate-500 dark:text-slate-400">Price</td>
                      {compareList.map(course => (
                        <td key={course.id} className="p-4 text-sm font-semibold text-slate-800 dark:text-slate-200">
                          <div className="flex flex-col">
                            <span className="text-lg font-bold text-orange-500">₹{course.price.toLocaleString()}</span>
                            <span className="text-xs text-slate-400 line-through">₹{course.originalPrice.toLocaleString()}</span>
                          </div>
                        </td>
                      ))}
                      {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                        <td key={i} className="p-4 text-sm text-slate-400">-</td>
                      ))}
                    </tr>

                    {/* Duration */}
                    <tr>
                      <td className="p-4 font-semibold text-sm text-slate-500 dark:text-slate-400">Duration</td>
                      {compareList.map(course => (
                        <td key={course.id} className="p-4 text-sm font-medium text-slate-800 dark:text-slate-200">
                          {course.duration}
                        </td>
                      ))}
                      {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                        <td key={i} className="p-4 text-sm text-slate-400">-</td>
                      ))}
                    </tr>

                    {/* Lessons */}
                    <tr>
                      <td className="p-4 font-semibold text-sm text-slate-500 dark:text-slate-400">Total Lessons</td>
                      {compareList.map(course => (
                        <td key={course.id} className="p-4 text-sm font-medium text-slate-800 dark:text-slate-200">
                          {course.lessons} lectures
                        </td>
                      ))}
                      {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                        <td key={i} className="p-4 text-sm text-slate-400">-</td>
                      ))}
                    </tr>

                    {/* Rating */}
                    <tr>
                      <td className="p-4 font-semibold text-sm text-slate-500 dark:text-slate-400">Rating</td>
                      {compareList.map(course => (
                        <td key={course.id} className="p-4 text-sm font-semibold text-slate-800 dark:text-slate-200">
                          <div className="flex items-center gap-1 text-amber-500">
                            <span>★</span>
                            <span>{course.rating}</span>
                            <span className="text-slate-400 text-xs font-normal">({course.reviewsCount})</span>
                          </div>
                        </td>
                      ))}
                      {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                        <td key={i} className="p-4 text-sm text-slate-400">-</td>
                      ))}
                    </tr>

                    {/* Certification */}
                    <tr>
                      <td className="p-4 font-semibold text-sm text-slate-500 dark:text-slate-400">Certification</td>
                      {compareList.map(course => (
                        <td key={course.id} className="p-4 text-sm font-semibold text-slate-800 dark:text-slate-200">
                          {course.certification === 'Yes' ? (
                            <div className="flex items-center gap-1 text-emerald-500">
                              <FaCheck /> <span>Available</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1 text-rose-500">
                              <FaTimesCircle /> <span>No</span>
                            </div>
                          )}
                        </td>
                      ))}
                      {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                        <td key={i} className="p-4 text-sm text-slate-400">-</td>
                      ))}
                    </tr>

                    {/* Instructor */}
                    <tr>
                      <td className="p-4 font-semibold text-sm text-slate-500 dark:text-slate-400">Instructor</td>
                      {compareList.map(course => (
                        <td key={course.id} className="p-4 text-sm font-medium text-slate-800 dark:text-slate-200">
                          <div className="flex items-center gap-2">
                            <img src={course.instructor.avatar} className="w-8 h-8 rounded-full object-cover" alt="" />
                            <div>
                              <p className="font-bold text-xs">{course.instructor.name}</p>
                              <p className="text-[10px] text-slate-400 truncate max-w-[150px]">{course.instructor.role}</p>
                            </div>
                          </div>
                        </td>
                      ))}
                      {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                        <td key={i} className="p-4 text-sm text-slate-400">-</td>
                      ))}
                    </tr>

                    {/* Key Features */}
                    <tr>
                      <td className="p-4 font-semibold text-sm text-slate-500 dark:text-slate-400 rounded-bl-xl">Highlights</td>
                      {compareList.map(course => (
                        <td key={course.id} className="p-4 text-sm font-medium text-slate-800 dark:text-slate-200">
                          <ul className="flex flex-col gap-1.5 list-disc list-inside text-xs">
                            {course.features.map((feat, idx) => (
                              <li key={idx} className="truncate max-w-[200px]" title={feat}>{feat}</li>
                            ))}
                          </ul>
                        </td>
                      ))}
                      {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                        <td key={i} className="p-4 text-sm text-slate-400">-</td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Footer */}
              <div className="p-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <button
                  onClick={() => setIsOpenCompareModal(false)}
                  className="px-6 py-2 bg-slate-850 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                >
                  Close Comparison
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
