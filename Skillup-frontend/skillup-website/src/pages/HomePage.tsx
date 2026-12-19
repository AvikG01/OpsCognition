import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { coursesApi } from '../api/courses';
import type { Course } from '../types';
import { 
  Globe, 
  BookOpen, 
  Award, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Compass, 
  HeartHandshake, 
  Users, 
  ExternalLink,
  GraduationCap
} from 'lucide-react';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAppSelector(state => state.auth);
  const [featuredCourses, setFeaturedCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFeatured = async () => {
      try {
        setLoading(true);
        const res = await coursesApi.getAllCourses({ page: 0, size: 6, sortBy: 'id', sortDirection: 'desc' });
        setFeaturedCourses(res.content || []);
      } catch (err) {
        console.error('Failed to load featured courses:', err);
      } finally {
        setLoading(false);
      }
    };
    loadFeatured();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section with Ambient Glow */}
      <section className="relative pt-12 pb-24 overflow-hidden">
        {/* Ambient background orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-brand-500/10 via-cyan-400/15 to-transparent rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            {/* UNESCO Mission Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-50/80 border border-brand-200/80 shadow-xs backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
              <span className="text-xs font-bold text-brand-700 tracking-wide">
                UNESCO SDG 4 INITIATIVE
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-xs font-medium text-slate-600">
                Universal Quality Education
              </span>
            </div>

            {/* Futuristic Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Democratizing Knowledge for a{' '}
              <span className="bg-gradient-to-r from-brand-600 via-cyan-500 to-brand-700 bg-clip-text text-transparent">
                Sustainable Future
              </span>
            </h1>

            {/* Sub-text */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              OpsCognition is a non-profit open educational architecture providing certified, borderless learning pathways. In formal solidarity with the United Nations Sustainable Development Goals, core curricula are 100% free with zero paywalls.
            </p>

            {/* Call to Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                to="/courses"
                className="w-full sm:w-auto btn-primary !py-3.5 !px-7 text-sm font-semibold shadow-lg shadow-brand-500/25"
              >
                <Compass className="w-4 h-4 text-cyan-200" />
                Explore Global Catalog
                <ArrowRight className="w-4 h-4" />
              </Link>

              {isAuthenticated ? (
                <Link
                  to={user?.role === 'INSTRUCTOR' ? '/instructor/dashboard' : '/student/dashboard'}
                  className="w-full sm:w-auto btn-secondary !py-3.5 !px-6 text-sm font-semibold"
                >
                  <GraduationCap className="w-4 h-4 text-brand-600" />
                  Access Scholar Portal
                </Link>
              ) : (
                <Link
                  to="/register"
                  className="w-full sm:w-auto btn-secondary !py-3.5 !px-6 text-sm font-semibold"
                >
                  <Sparkles className="w-4 h-4 text-brand-600" />
                  Join as Global Scholar
                </Link>
              )}
            </div>

            {/* Social Service Trust Badges */}
            <div className="pt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Zero Tuition Paywalls</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-brand-500" />
                <span>190+ Countries Supported</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-cyan-500" />
                <span>Verifiable Digital Credentials</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Impact Telemetry Strip */}
      <section className="border-y border-slate-200/80 bg-white/60 backdrop-blur-md py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="space-y-1">
              <div className="text-3xl font-extrabold text-brand-700 tracking-tight">100%</div>
              <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Open Access Rate</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-extrabold text-cyan-600 tracking-tight">SDG 4</div>
              <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Education Benchmark</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-extrabold text-emerald-600 tracking-tight">Instant</div>
              <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Verified Credential Issuance</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-extrabold text-indigo-600 tracking-tight">190+</div>
              <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Nations Connected</div>
            </div>
          </div>
        </div>
      </section>

      {/* Certified Course Showcase */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 text-xs font-semibold text-brand-700 mb-2">
                <BookOpen className="w-3.5 h-3.5 text-cyan-500" />
                VERIFIED CURRICULUM
              </div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Accredited Knowledge Pathways
              </h2>
              <p className="text-slate-600 text-sm mt-1 max-w-xl">
                Peer-reviewed courses structured with hierarchical modules and verified completion certificates.
              </p>
            </div>

            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-cyan-600 transition-colors"
            >
              Browse all accredited courses <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Cards Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="glass-card h-72 animate-pulse bg-slate-100/50"></div>
              ))}
            </div>
          ) : featuredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCourses.slice(0, 6).map((course) => (
                <div
                  key={course.id}
                  onClick={() => navigate(`/courses/${course.id}`)}
                  className="glass-card overflow-hidden flex flex-col group cursor-pointer"
                >
                  {/* Thumbnail / Header */}
                  <div className="aspect-video w-full bg-gradient-to-tr from-brand-900 to-slate-800 relative overflow-hidden">
                    {course.thumbnailUrl ? (
                      <img
                        src={course.thumbnailUrl}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <BookOpen className="w-12 h-12 text-white/30" />
                      </div>
                    )}
                    
                    {/* Floating Badges */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/90 text-brand-800 backdrop-blur-md shadow-xs">
                        {course.category}
                      </span>
                      {course.isFeatured && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-white shadow-xs">
                          Featured
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3 right-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/90 text-white backdrop-blur-md shadow-xs">
                        Free &bull; SDG 4
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1">
                        {course.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                        {course.description}
                      </p>
                    </div>

                    {/* Footer Info */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-slate-400" />
                        <span>Faculty ID #{course.instructorId}</span>
                      </div>
                      <span className="font-semibold text-brand-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        Explore <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-panel p-12 text-center text-slate-500 space-y-3">
              <BookOpen className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm">Connecting to OpsCognition catalog...</p>
            </div>
          )}
        </div>
      </section>

      {/* UNESCO Social Service Pillars */}
      <section className="py-20 bg-gradient-to-b from-white/70 to-slate-50/70 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="badge-unesco">SOCIAL IMPACT MISSION</span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Pillars of the Global Education Network
            </h2>
            <p className="text-sm text-slate-600">
              Transforming global learning infrastructure through verifiable open standards and universal access guarantees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-panel p-8 space-y-4 hover:border-brand-300/80 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-600 flex items-center justify-center shadow-xs">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Universal Inclusion</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                No geographic boundaries, tuition barriers, or discrimination. High-speed content delivery optimized for low-bandwidth educational environments.
              </p>
            </div>

            <div className="glass-panel p-8 space-y-4 hover:border-emerald-300/80 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shadow-xs">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Verifiable Credentials</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Cryptographically signed completion certificates with global unique identifiers (UUIDs) recognized by institutional and academic partners worldwide.
              </p>
            </div>

            <div className="glass-panel p-8 space-y-4 hover:border-cyan-300/80 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-600 flex items-center justify-center shadow-xs">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Social Service Governance</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Governed by transparent moderation mechanisms ensuring verified curriculum accuracy, academic ethics, and community contribution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-r from-brand-900 via-brand-700 to-cyan-600 p-8 sm:p-14 text-white overflow-hidden shadow-2xl shadow-brand-500/20">
            <div className="absolute right-0 top-0 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-2xl space-y-5 relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-cyan-200 border border-white/20">
                <Sparkles className="w-3.5 h-3.5" />
                START TODAY WITHOUT FEES
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Begin Your Journey Toward Global Certification
              </h2>
              <p className="text-brand-100 text-sm sm:text-base leading-relaxed">
                Join thousands of scholars and educators collaborating on the OpsCognition network. Access open courses, build digital portfolios, and earn accredited credentials.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-brand-900 font-bold text-sm hover:bg-cyan-50 transition-colors shadow-md"
                >
                  Enroll in Open Pathways
                </Link>
                <a
                  href="http://localhost:5174"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/10 text-white font-semibold text-sm hover:bg-white/20 border border-white/20 transition-colors"
                >
                  Governance Console <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
