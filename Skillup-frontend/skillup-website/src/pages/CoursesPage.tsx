import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchCourses, fetchCategories } from '../store/slices/coursesSlice';
import type { CourseFilters } from '../types/index';
import { 
  Search, 
  Filter, 
  BookOpen, 
  Award, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight,
  Layers,
  GraduationCap
} from 'lucide-react';

const CoursesPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { 
    courses = [], 
    coursesPagination = { page: 0, size: 9, totalElements: 0, totalPages: 0 }, 
    categories = [], 
    loading = false, 
    error = null 
  } = useAppSelector(state => state.courses) || {};

  const [filters, setFilters] = useState<CourseFilters>({
    page: 0,
    size: 9,
    sortBy: 'id',
    sortDirection: 'desc'
  });
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchInput, setSearchInput] = useState<string>('');
  const [debouncedKeyword, setDebouncedKeyword] = useState<string>('');
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Debounce search input (300ms delay)
  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      setDebouncedKeyword(searchInput);
      setFilters(prev => ({ ...prev, page: 0 }));
    }, 300);

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [searchInput]);

  // Initial load categories
  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  // Fetch courses on filter, category, or debouncedKeyword changes
  useEffect(() => {
    const currentFilters = {
      ...filters,
      ...(selectedCategory !== 'All' && { category: selectedCategory }),
      ...(debouncedKeyword.trim() && { keyword: debouncedKeyword.trim() })
    };
    dispatch(fetchCourses(currentFilters));
  }, [dispatch, filters, selectedCategory, debouncedKeyword]);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setFilters(prev => ({ ...prev, page: 0 }));
  };

  const handlePageChange = (newPage: number) => {
    setFilters(prev => ({ ...prev, page: newPage }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const [sortBy, sortDirection] = e.target.value.split('-');
    setFilters(prev => ({ ...prev, sortBy, sortDirection: sortDirection as 'asc' | 'desc', page: 0 }));
  };

  const clearAllFilters = () => {
    setSearchInput('');
    setDebouncedKeyword('');
    setSelectedCategory('All');
    setFilters({
      page: 0,
      size: 9,
      sortBy: 'id',
      sortDirection: 'desc'
    });
  };

  return (
    <div className="min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Breadcrumb & Mission Header */}
        <div className="mb-10 text-center sm:text-left space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-xs font-bold text-brand-700">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-500" />
            UN SDG 4 CERTIFIED CURRICULA
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Universal Knowledge Catalog
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
            Explore verified educational pathways designed for global learners. Every core course is freely accessible with full accredited certificates upon completion.
          </p>
        </div>

        {/* Search & Filtering Control Center */}
        <div className="glass-panel p-5 sm:p-6 mb-10 space-y-5 border border-white/80">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input with Icon */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search courses, skills, or topics..."
                className="w-full pl-10 pr-4 py-2.5 bg-white/90 border border-slate-200 rounded-xl text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all shadow-xs"
              />
              {searchInput && (
                <button
                  onClick={() => setSearchInput('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-600"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Sort & Quick Telemetry */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-end">
              <span className="text-xs text-slate-500 hidden sm:inline flex items-center gap-1 font-medium">
                <Filter className="w-3.5 h-3.5 text-slate-400" /> Sort By:
              </span>
              <select
                value={`${filters.sortBy}-${filters.sortDirection}`}
                onChange={handleSortChange}
                className="px-3.5 py-2.5 bg-white/90 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 shadow-xs cursor-pointer"
                aria-label="Sort courses"
              >
                <option value="id-desc">Newest Additions</option>
                <option value="id-asc">Foundational First</option>
                <option value="title-asc">Title: A &rarr; Z</option>
                <option value="title-desc">Title: Z &rarr; A</option>
              </select>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="pt-2 border-t border-slate-100 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => handleCategorySelect('All')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 ${
                selectedCategory === 'All'
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'bg-white/80 text-slate-600 border border-slate-200/80 hover:bg-brand-50 hover:text-brand-700'
              }`}
            >
              All Domains
            </button>
            {Array.isArray(categories) && categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategorySelect(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-brand-600 text-white shadow-xs'
                    : 'bg-white/80 text-slate-600 border border-slate-200/80 hover:bg-brand-50 hover:text-brand-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Error Notification */}
        {error && (
          <div className="p-4 mb-8 rounded-2xl bg-red-50 border border-red-200 text-red-700 flex justify-between items-center text-sm">
            <span>Unable to synchronize with catalog: {error}</span>
            <button
              onClick={() => dispatch(fetchCourses(filters))}
              className="px-3 py-1 bg-red-600 text-white rounded-lg text-xs font-bold hover:bg-red-700"
            >
              Retry
            </button>
          </div>
        )}

        {/* Courses Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((idx) => (
              <div key={idx} className="glass-card h-80 animate-pulse bg-slate-100/60 p-6 space-y-4">
                <div className="aspect-video bg-slate-200/80 rounded-xl"></div>
                <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                <div className="h-3 bg-slate-200 rounded w-full"></div>
              </div>
            ))}
          </div>
        ) : Array.isArray(courses) && courses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div
                key={course.id}
                onClick={() => navigate(`/courses/${course.id}`)}
                className="glass-card overflow-hidden flex flex-col group cursor-pointer border border-white/80"
              >
                {/* Visual Header / Banner */}
                <div className="aspect-video w-full bg-slate-800 relative overflow-hidden">
                  {course.thumbnailUrl ? (
                    <img
                      src={course.thumbnailUrl}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-brand-900 to-slate-800 text-slate-400">
                      <BookOpen className="w-12 h-12 text-white/30" />
                    </div>
                  )}

                  {/* Badges on Thumbnail */}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-brand-800 shadow-xs backdrop-blur-md">
                      {course.category}
                    </span>
                    {course.isFeatured && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-white shadow-xs">
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-3 right-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/95 text-white backdrop-blur-md shadow-xs flex items-center gap-1">
                      <Award className="w-3 h-3" /> Accredited
                    </span>
                  </div>
                </div>

                {/* Course Metadata */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  {/* Modules count & Educator pill */}
                  <div className="space-y-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <GraduationCap className="w-3.5 h-3.5 text-brand-500" />
                        Faculty ID #{course.instructorId}
                      </span>
                      <span className="flex items-center gap-1 text-slate-400 font-medium">
                        <Layers className="w-3.5 h-3.5 text-cyan-500" />
                        {course.modules?.length ? `${course.modules.length} Modules` : 'Self-Paced'}
                      </span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/courses/${course.id}`);
                      }}
                      className="w-full btn-secondary text-xs !py-2 justify-center font-bold group-hover:bg-brand-600 group-hover:text-white group-hover:border-transparent transition-all"
                    >
                      <span>View Syllabus &amp; Enroll</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div className="glass-panel p-16 text-center space-y-4 max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto">
              <BookOpen className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-800">No Courses Found</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              We couldn't find any certified courses matching "{debouncedKeyword || selectedCategory}".
            </p>
            <button
              onClick={clearAllFilters}
              className="btn-primary text-xs"
            >
              <Sparkles className="w-3.5 h-3.5" /> Reset All Filters
            </button>
          </div>
        )}

        {/* Pagination Controls */}
        {coursesPagination && coursesPagination.totalPages > 1 && (
          <div className="mt-14 flex items-center justify-center gap-2">
            <button
              disabled={coursesPagination.page === 0}
              onClick={() => handlePageChange(coursesPagination.page - 1)}
              className="p-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous Page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 bg-white/80 border border-slate-200">
              Page {coursesPagination.page + 1} of {coursesPagination.totalPages}
            </span>

            <button
              disabled={coursesPagination.page >= coursesPagination.totalPages - 1}
              onClick={() => handlePageChange(coursesPagination.page + 1)}
              className="p-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Next Page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CoursesPage;
