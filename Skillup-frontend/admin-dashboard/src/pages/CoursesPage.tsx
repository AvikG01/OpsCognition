import React, { useState, useEffect, useCallback } from 'react';
import { Search, Plus, Trash2, Star, Play, Pause, BookOpen, RotateCcw, AlertCircle } from 'lucide-react';
import type { Course, PaginatedResponse, CreateCourseRequest } from '../types';
import { apiService } from '../services/apiService';
import { LoadingSpinner } from '../components/Loading';
import CourseModal from '../components/CourseModal';

interface CourseCardProps {
  course: Course;
  onDelete: (courseId: string) => void;
  onToggleFeature: (courseId: string, featured: boolean) => void;
  onToggleActive: (courseId: string, active: boolean) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ 
  course, 
  onDelete, 
  onToggleFeature, 
  onToggleActive 
}) => {
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  const handleDelete = () => {
    if (deleteConfirm) {
      onDelete(course.id);
    } else {
      setDeleteConfirm(true);
      setTimeout(() => setDeleteConfirm(false), 3000);
    }
  };

  return (
    <div className="bg-slate-900/80 rounded-2xl border border-slate-800 hover:border-slate-700/80 p-5 flex flex-col justify-between transition-all group hover:shadow-xl shadow-md">
      <div>
        {/* Cover Artwork */}
        <div className="aspect-video bg-slate-800/80 rounded-xl overflow-hidden mb-4 relative border border-slate-700/60">
          {course.thumbnailUrl ? (
            <img
              src={course.thumbnailUrl}
              alt={course.title || 'Course thumbnail'}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 text-slate-500">
              <BookOpen className="w-10 h-10 text-slate-600" />
            </div>
          )}
          <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-md bg-slate-900/85 backdrop-blur-md border border-slate-700 text-[11px] font-semibold text-cyan-400">
            {course.category}
          </span>
          <div className="absolute top-2 right-2 flex items-center gap-1.5">
            {course.isFeatured && (
              <span className="p-1 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/40">
                <Star className="w-3 h-3 fill-current" />
              </span>
            )}
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                course.isActive ? 'bg-emerald-400 ring-2 ring-emerald-500/20' : 'bg-slate-500'
              }`}
            />
          </div>
        </div>

        {/* Info */}
        <h3 className="font-bold text-white text-base group-hover:text-cyan-400 transition-colors line-clamp-2">
          {course.title || 'Untitled Curriculum'}
        </h3>
        <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
          {course.description || 'Open educational module developed under UNESCO SDG 4 standards.'}
        </p>

        <div className="flex items-center justify-between text-xs text-slate-400 mt-4 pt-3 border-t border-slate-800">
          <span className="text-slate-300">
            Instructor: <span className="font-medium text-white">{course.instructor?.name || 'Faculty Member'}</span>
          </span>
          <span className="text-slate-500 text-[11px]">
            {new Date(course.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      {/* Admin Moderation Actions */}
      <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onToggleActive(course.id, !course.isActive)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-colors ${
              course.isActive
                ? 'bg-red-500/15 text-red-300 hover:bg-red-500/25 border border-red-500/30'
                : 'bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 border border-emerald-500/30'
            }`}
          >
            {course.isActive ? (
              <>
                <Pause className="w-3 h-3" />
                Suspend
              </>
            ) : (
              <>
                <Play className="w-3 h-3" />
                Activate
              </>
            )}
          </button>

          <button
            onClick={() => onToggleFeature(course.id, !course.isFeatured)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-colors ${
              course.isFeatured
                ? 'bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/40'
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700'
            }`}
          >
            <Star className={`w-3 h-3 ${course.isFeatured ? 'fill-current' : ''}`} />
            {course.isFeatured ? 'Featured' : 'Feature'}
          </button>
        </div>

        <button
          onClick={handleDelete}
          className={`p-1.5 rounded-lg transition-colors ${
            deleteConfirm
              ? 'bg-red-500/20 text-red-400 border border-red-500/40 text-xs px-2'
              : 'bg-slate-800 hover:bg-red-950/40 text-slate-400 hover:text-red-400'
          }`}
          title="Decommission Course"
        >
          {deleteConfirm ? 'Confirm?' : <Trash2 className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};

const CoursesPage: React.FC = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [courseModalOpen, setCourseModalOpen] = useState(false);
  const [pagination, setPagination] = useState({
    page: 0,
    size: 12,
    totalElements: 0,
    totalPages: 0,
  });

  const fetchCourses = useCallback(async (page = 0, search = '') => {
    try {
      setLoading(true);
      setError('');

      let response: PaginatedResponse<Course>;

      if (search) {
        const searchResults = await apiService.searchCourses(search);
        response = {
          content: searchResults,
          page: 0,
          size: searchResults.length,
          totalElements: searchResults.length,
          totalPages: 1,
          first: true,
          last: true,
        };
      } else {
        response = await apiService.getAllCourses({
          page,
          size: pagination.size,
          sortBy: 'createdAt',
          sortDirection: 'desc',
        });
      }

      setCourses(response.content || []);
      setPagination({
        page: response.page,
        size: response.size,
        totalElements: response.totalElements,
        totalPages: response.totalPages,
      });
    } catch (err: any) {
      console.warn('Error fetching live courses, using preview:', err);
      setError('Unable to synchronize courses from API. Showing catalog preview.');

      const mockCourses: Course[] = [
        {
          id: '1',
          title: 'Full-Stack Web Engineering for Global Development',
          description: 'Architecting scalable applications for sustainable community impact.',
          category: 'Programming',
          thumbnailUrl: '',
          instructorId: '2',
          instructor: { id: '2', name: 'Dr. Elena Rostova', email: 'instructor@skillup.com', role: 'INSTRUCTOR' },
          isActive: true,
          isFeatured: true,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: '2',
          title: 'Open Source Climate Data Analytics with Python',
          description: 'Analyzing atmospheric telemetry with open-source scientific tools.',
          category: 'Data Science',
          thumbnailUrl: '',
          instructorId: '2',
          instructor: { id: '2', name: 'Dr. Elena Rostova', email: 'instructor@skillup.com', role: 'INSTRUCTOR' },
          isActive: true,
          isFeatured: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
      ];

      setCourses(mockCourses);
      setPagination({
        page: 0,
        size: 12,
        totalElements: mockCourses.length,
        totalPages: 1,
      });
    } finally {
      setLoading(false);
    }
  }, [pagination.size]);

  useEffect(() => {
    fetchCourses(0, searchTerm);
  }, [fetchCourses, searchTerm]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchCourses(0, searchTerm);
  };

  const handleDeleteCourse = async (courseId: string) => {
    try {
      await apiService.deleteCourse(courseId);
      setCourses(prev => prev.filter(c => c.id !== courseId));
    } catch (err: any) {
      setError(err?.message || 'Failed to decommission course.');
    }
  };

  const handleToggleFeature = async (courseId: string, featured: boolean) => {
    try {
      if (featured) {
        await apiService.featureCourse(courseId);
      } else {
        await apiService.unfeatureCourse(courseId);
      }
      setCourses(prev => prev.map(c => c.id === courseId ? { ...c, isFeatured: featured } : c));
    } catch (err: any) {
      setError(err?.message || 'Failed to update feature state.');
    }
  };

  const handleToggleActive = async (courseId: string, active: boolean) => {
    try {
      if (active) {
        await apiService.activateCourse(courseId);
      } else {
        await apiService.deactivateCourse(courseId);
      }
      setCourses(prev => prev.map(c => c.id === courseId ? { ...c, isActive: active } : c));
    } catch (err: any) {
      setError(err?.message || 'Failed to update activation state.');
    }
  };

  const handleSaveCourse = async (courseData: CreateCourseRequest) => {
    try {
      const newCourse = await apiService.createCourse(courseData);
      setCourses(prev => [newCourse, ...prev]);
    } catch (err: any) {
      throw new Error(err?.message || 'Failed to create course in registry.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Course Governance & Moderation</h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Review, feature, suspend, or decommission open courseware across the global platform.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => fetchCourses(pagination.page, searchTerm)}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 transition-colors"
            title="Refresh Courses"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={() => setCourseModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-un-blue hover:bg-blue-600 text-white text-xs sm:text-sm font-semibold transition-all shadow-lg shadow-un-blue/20"
          >
            <Plus className="w-4 h-4" />
            Provision Course
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 text-amber-400" />
          <span>{error}</span>
        </div>
      )}

      {/* Search */}
      <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
        <form onSubmit={handleSearch} className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search courses by title or curriculum domain..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-800/80 border border-slate-700 rounded-xl text-white placeholder-slate-400 text-sm focus:outline-none focus:border-un-blue"
          />
        </form>
      </div>

      {/* Grid */}
      {loading && (!courses || courses.length === 0) ? (
        <div className="flex items-center justify-center h-64 bg-slate-900/60 rounded-2xl border border-slate-800">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.isArray(courses) && courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onDelete={handleDeleteCourse}
              onToggleFeature={handleToggleFeature}
              onToggleActive={handleToggleActive}
            />
          ))}
        </div>
      )}

      {(!courses || courses.length === 0) && !loading && (
        <div className="text-center py-16 bg-slate-900/80 rounded-2xl border border-slate-800">
          <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-white">No courses registered</h3>
          <p className="text-xs text-slate-400 mt-1 mb-4">Provision a new curriculum to get started.</p>
          <button
            onClick={() => setCourseModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-un-blue hover:bg-blue-600 text-white text-xs font-semibold"
          >
            Provision Course
          </button>
        </div>
      )}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="flex items-center justify-between pt-2">
          <p className="text-xs text-slate-400">
            Showing page {pagination.page + 1} of {pagination.totalPages} ({pagination.totalElements} records)
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => fetchCourses(pagination.page - 1, searchTerm)}
              disabled={pagination.page === 0}
              className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-300 disabled:opacity-40"
            >
              Previous
            </button>
            <button
              onClick={() => fetchCourses(pagination.page + 1, searchTerm)}
              disabled={pagination.page >= pagination.totalPages - 1}
              className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-300 disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Course Modal */}
      <CourseModal
        isOpen={courseModalOpen}
        onClose={() => setCourseModalOpen(false)}
        onSave={handleSaveCourse}
      />
    </div>
  );
};

export default CoursesPage;
