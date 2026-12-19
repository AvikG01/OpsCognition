import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { instructorCoursesApi } from '../api/courses';
import type { Course } from '../types';
import {
  BookOpen,
  Plus,
  Layers,
  Edit,
  Trash2,
  Users,
  Star,
  Search,
  Globe2,
  RotateCcw,
  AlertTriangle
} from 'lucide-react';

const InstructorCourses: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAppSelector(state => state.auth);

  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [courseToDelete, setCourseToDelete] = useState<Course | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'INSTRUCTOR') {
      navigate('/login');
      return;
    }

    fetchCourses();
  }, [isAuthenticated, user, navigate]);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await instructorCoursesApi.getMyCourses(0, 50);
      setCourses(response?.content || []);
    } catch (err: any) {
      console.error('Error fetching courses:', err);
      setError('Failed to synchronize authored courses.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCourse = async () => {
    if (!courseToDelete) return;

    try {
      setDeleting(true);
      await instructorCoursesApi.deleteCourse(courseToDelete.id);
      setCourses(courses.filter(course => course.id !== courseToDelete.id));
      setDeleteModalOpen(false);
      setCourseToDelete(null);
    } catch (err: any) {
      console.error('Error deleting course:', err);
      setError('Failed to decommission course record.');
    } finally {
      setDeleting(false);
    }
  };

  const filteredCourses = courses.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 pb-20">
      {/* Header */}
      <div className="border-b border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950/40 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-un-blue/15 border border-un-blue/30 text-xs font-semibold text-un-blue tracking-wide uppercase mb-2">
                <Globe2 className="w-3.5 h-3.5 text-cyber-cyan" />
                Authored Curriculum Registry
              </div>
              <h1 className="text-3xl font-extrabold text-white">Course Repository</h1>
              <p className="text-sm text-slate-400 mt-1">
                Oversee lesson structures, curriculum content, and student accessibility.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/instructor/courses/new"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-un-blue hover:bg-blue-600 text-white font-medium text-sm transition-all shadow-lg shadow-un-blue/20"
              >
                <Plus className="w-4 h-4" />
                Create New Course
              </Link>
              <button
                onClick={fetchCourses}
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 transition-colors"
                title="Refresh courses"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Search bar */}
          <div className="mt-8 max-w-md relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter courses by title or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-800/80 border border-slate-700 rounded-xl text-white placeholder-slate-400 text-sm focus:outline-none focus:border-un-blue transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm flex items-center justify-between">
            <span>{error}</span>
            <button onClick={fetchCourses} className="underline text-xs">Retry</button>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(n => (
              <div key={n} className="h-64 rounded-2xl bg-slate-800/50 animate-pulse border border-slate-700/50" />
            ))}
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="glass-card-dark p-12 rounded-2xl border border-slate-800 text-center max-w-lg mx-auto">
            <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white">No courses match your criteria</h3>
            <p className="text-sm text-slate-400 mt-1 mb-6">
              {searchTerm ? 'Try adjusting your search query.' : 'Get started by creating your first global course.'}
            </p>
            {!searchTerm && (
              <Link
                to="/instructor/courses/new"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-un-blue hover:bg-blue-600 text-white font-medium text-sm transition-all"
              >
                <Plus className="w-4 h-4" />
                Create Course
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <div
                key={course.id}
                className="glass-card-dark rounded-2xl border border-slate-800 hover:border-slate-700/80 p-5 flex flex-col justify-between transition-all group hover:shadow-xl hover:shadow-un-blue/5"
              >
                <div>
                  <div className="aspect-video rounded-xl bg-slate-800/80 border border-slate-700/60 overflow-hidden mb-4 relative">
                    {course.thumbnailUrl ? (
                      <img
                        src={course.thumbnailUrl}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 bg-gradient-to-br from-slate-900 to-slate-800">
                        <BookOpen className="w-10 h-10 text-slate-600 mb-1" />
                        <span className="text-[11px] text-slate-400">OpsCognition Courseware</span>
                      </div>
                    )}
                    <span className="absolute top-2 left-2 px-2.5 py-1 rounded-md bg-slate-900/85 backdrop-blur-md border border-slate-700 text-[11px] font-semibold text-cyber-cyan">
                      {course.category}
                    </span>
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md text-[11px] font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      Active
                    </span>
                  </div>

                  <h3 className="font-bold text-white text-base group-hover:text-cyber-cyan transition-colors line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>

                  <div className="flex items-center justify-between text-xs text-slate-400 mt-4 pt-3 border-t border-slate-800">
                    <span className="flex items-center gap-1 text-slate-300">
                      <Users className="w-3.5 h-3.5 text-un-blue" />
                      {course.enrollmentCount || 0} Scholars
                    </span>
                    <span className="flex items-center gap-1 text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      {course.rating ? course.rating.toFixed(1) : '5.0'}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-5 pt-3 border-t border-slate-800 flex items-center gap-2">
                  <Link
                    to={`/instructor/courses/${course.id}/content`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-un-blue hover:bg-blue-600 text-white text-xs font-semibold transition-all shadow-sm"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    Curriculum Studio
                  </Link>
                  <Link
                    to={`/instructor/courses/${course.id}/edit`}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 transition-colors"
                    title="Edit Metadata"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    onClick={() => {
                      setCourseToDelete(course);
                      setDeleteModalOpen(true);
                    }}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-red-950/40 border border-slate-700 hover:border-red-500/40 text-slate-400 hover:text-red-400 transition-colors"
                    title="Delete Course"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && courseToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="glass-card-dark p-6 rounded-2xl border border-red-500/30 max-w-md w-full">
            <div className="flex items-center gap-3 text-red-400 mb-3">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h3 className="text-lg font-bold text-white">Decommission Course</h3>
            </div>
            <p className="text-sm text-slate-300 mb-6">
              Are you sure you want to delete <span className="font-semibold text-white">"{courseToDelete.title}"</span>? This will permanently remove all associated modules, lessons, and enrollment linkages.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setDeleteModalOpen(false)}
                disabled={deleting}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteCourse}
                disabled={deleting}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-medium transition-colors disabled:opacity-50"
              >
                {deleting ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstructorCourses;
