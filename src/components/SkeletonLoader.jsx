import React from 'react';

export function CourseCardSkeleton() {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 rounded-2xl overflow-hidden shadow-sm animate-pulse">
      {/* Thumbnail */}
      <div className="w-full h-48 bg-slate-200 dark:bg-slate-800" />
      
      {/* Content */}
      <div className="p-5 flex flex-col gap-4">
        {/* Category & Badge */}
        <div className="flex justify-between items-center">
          <div className="w-24 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
          <div className="w-16 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
        </div>
        
        {/* Title */}
        <div className="flex flex-col gap-2">
          <div className="w-full h-5 bg-slate-200 dark:bg-slate-800 rounded" />
          <div className="w-3/4 h-5 bg-slate-200 dark:bg-slate-800 rounded" />
        </div>
        
        {/* Instructor */}
        <div className="flex items-center gap-2 mt-2">
          <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800" />
          <div className="w-32 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
        </div>
        
        {/* Divider */}
        <div className="border-t border-slate-100 dark:border-slate-800/60 my-1" />
        
        {/* Info row */}
        <div className="flex justify-between items-center">
          <div className="w-16 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
          <div className="w-20 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
        </div>
        
        {/* Price & CTA */}
        <div className="flex justify-between items-center mt-2">
          <div className="w-20 h-6 bg-slate-200 dark:bg-slate-800 rounded" />
          <div className="w-24 h-9 bg-slate-200 dark:bg-slate-800 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function BlogCardSkeleton() {
  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 rounded-2xl overflow-hidden shadow-sm animate-pulse">
      <div className="w-full h-48 bg-slate-200 dark:bg-slate-800" />
      <div className="p-5 flex flex-col gap-4">
        <div className="flex justify-between">
          <div className="w-20 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
          <div className="w-16 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
        </div>
        <div className="w-full h-6 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="w-5/6 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="w-2/3 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="flex items-center gap-3 mt-2">
          <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800" />
          <div className="w-24 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
        </div>
      </div>
    </div>
  );
}

export default function SkeletonLoader({ type = 'course', count = 3 }) {
  const skeletons = Array.from({ length: count });

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {skeletons.map((_, idx) => (
        type === 'blog' ? <BlogCardSkeleton key={idx} /> : <CourseCardSkeleton key={idx} />
      ))}
    </div>
  );
}
