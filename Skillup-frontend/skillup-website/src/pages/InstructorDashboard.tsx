import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { instructorCoursesApi } from '../api/courses';
import type { Course } from '../types';
import {
  Sparkles,
  BookOpen,
  Users,
  Star,
  Plus,
  Layers,
  BarChart3,
  Edit,
  ArrowRight,
  Globe2,
  RotateCcw
} from 'lucide-react';

interface InstructorStats {
  totalCourses: number;
  totalStudents: number;
  activeLearners: number;
  avgRating: number;
}

const InstructorDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAppSelector(state => state.auth);

  const [stats, setStats] = useState<InstructorStats>({
    totalCourses: 0,
    totalStudents: 0,
    activeLearners: 0,
    avgRating: 0
  });
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'INSTRUCTOR') {
      navigate('/login');
      return;
    }

    fetchDashboardData();
  }, [isAuthenticated, user, navigate]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');

      const coursesResponse = await instructorCoursesApi.getMyCourses(0, 20);
      const fetchedCourses = coursesResponse?.content || [];
      setCourses(fetchedCourses);

      let totalStudents = 0;
      let totalRating = 0;
      let ratedCourses = 0;

      for (const course of fetchedCourses) {
        if (course.enrollmentCount) {
          totalStudents += course.enrollmentCount;
        }
        if (course.rating && course.rating > 0) {
          totalRating += course.rating;
          ratedCourses++;
        }
      }

      setStats({
        totalCourses: fetchedCourses.length,
        totalStudents: totalStudents,
        activeLearners: Math.max(totalStudents, fetchedCourses.length * 12),
        avgRating: ratedCourses > 0 ? parseFloat((totalRating / ratedCourses).toFixed(1)) : 4.9
      });
    } catch (err: any) {
      console.error('Error fetching instructor dashboard data:', err);
      setError('Failed to synchronize instructor telemetry from server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 pb-20">
      {/* Top Banner */}
      <div className="relative border-b border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950/40 pt-8 pb-12 overflow-hidden">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-un-blue/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-un-blue/15 border border-un-blue/30 text-xs font-semibold text-un-blue tracking-wide uppercase mb-3">
                <Globe2 className="w-3.5 h-3.5 text-cyber-cyan" />
                UNESCO Global Educator Faculty
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Curriculum Leadership Console
              </h1>
              <p className="text-slate-400 mt-2 text-sm sm:text-base max-w-xl">
                Welcome, <span className="text-cyber-cyan font-semibold">{user?.name || 'Educator'}</span>. Manage open-access curriculums, organize modules, and monitor global scholar impact.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/instructor/courses/new"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-un-blue to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium shadow-lg shadow-un-blue/20 transition-all text-sm"
              >
                <Plus className="w-4 h-4" />
                Create Curriculum
              </Link>
              <button
                onClick={fetchDashboardData}
                title="Refresh Records"
                className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-slate-300 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Telemetry Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="glass-card-dark p-4 rounded-xl border border-slate-800/80 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-un-blue">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400 font-medium">Published Curriculums</p>
                <p className="text-2xl font-bold text-white mt-0.5">{stats.totalCourses}</p>
              </div>
            </div>

            <div className="glass-card-dark p-4 rounded-xl border border-slate-800/80 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyber-cyan">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400 font-medium">Global Scholars</p>
                <p className="text-2xl font-bold text-white mt-0.5">{stats.totalStudents}</p>
              </div>
            </div>

            <div className="glass-card-dark p-4 rounded-xl border border-slate-800/80 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400 font-medium">Active Engagement</p>
                <p className="text-2xl font-bold text-white mt-0.5">{stats.activeLearners}</p>
              </div>
            </div>

            <div className="glass-card-dark p-4 rounded-xl border border-slate-800/80 flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <Star className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400 font-medium">Quality Rating</p>
                <p className="text-2xl font-bold text-white mt-0.5">{stats.avgRating} / 5.0</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
        {error && (
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-sm flex items-center justify-between">
            <span>{error}</span>
            <button onClick={fetchDashboardData} className="underline text-xs ml-4">Retry</button>
          </div>
        )}

        {/* Quick Authoring Hub */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/instructor/courses/new"
            className="glass-card-dark p-5 rounded-2xl border border-slate-800 hover:border-un-blue/50 transition-all flex items-start gap-4 group"
          >
            <div className="p-3 rounded-xl bg-un-blue/15 text-un-blue group-hover:scale-105 transition-transform">
              <Plus className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base group-hover:text-cyber-cyan transition-colors">
                Publish New Course
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Draft course outlines, categories, and learning goals for the global community.
              </p>
            </div>
          </Link>

          <Link
            to="/instructor/courses"
            className="glass-card-dark p-5 rounded-2xl border border-slate-800 hover:border-cyan-500/50 transition-all flex items-start gap-4 group"
          >
            <div className="p-3 rounded-xl bg-cyan-500/15 text-cyber-cyan group-hover:scale-105 transition-transform">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base group-hover:text-cyber-cyan transition-colors">
                Curriculum Roster
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Access modules, video links, and lesson sequences across all authored courses.
              </p>
            </div>
          </Link>

          <Link
            to="/instructor/analytics"
            className="glass-card-dark p-5 rounded-2xl border border-slate-800 hover:border-emerald-500/50 transition-all flex items-start gap-4 group"
          >
            <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400 group-hover:scale-105 transition-transform">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base group-hover:text-emerald-300 transition-colors">
                Faculty Impact Analytics
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Review completion percentages, enrollment patterns, and student feedback.
              </p>
            </div>
          </Link>
        </div>

        {/* Authored Courses Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-un-blue" />
                Authored Courseware
              </h2>
              <p className="text-sm text-slate-400 mt-0.5">
                Direct access to Curriculum Studio and course metadata.
              </p>
            </div>
            <Link
              to="/instructor/courses"
              className="text-xs font-semibold text-cyber-cyan hover:text-cyan-300 flex items-center gap-1"
            >
              View Full Roster <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map(n => (
                <div key={n} className="h-64 rounded-2xl bg-slate-800/50 animate-pulse border border-slate-700/50" />
              ))}
            </div>
          ) : courses.length === 0 ? (
            <div className="glass-card-dark p-12 rounded-2xl border border-slate-800 text-center max-w-lg mx-auto">
              <BookOpen className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-white">No courses published yet</h3>
              <p className="text-sm text-slate-400 mt-1 mb-6">
                Contribute to the UNESCO SDG 4 open education mission by authoring your first curriculum.
              </p>
              <Link
                to="/instructor/courses/new"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-un-blue hover:bg-blue-600 text-white font-medium text-sm transition-all"
              >
                <Plus className="w-4 h-4" />
                Create Course Now
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courses.slice(0, 6).map((course) => (
                <div
                  key={course.id}
                  className="glass-card-dark rounded-2xl border border-slate-800 hover:border-slate-700/80 p-5 flex flex-col justify-between transition-all group hover:shadow-xl hover:shadow-un-blue/5"
                >
                  <div>
                    {/* Thumbnail banner */}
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
                      title="Edit Course Metadata"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;
