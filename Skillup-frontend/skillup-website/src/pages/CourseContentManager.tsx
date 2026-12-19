import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { instructorCoursesApi } from '../api/courses';
import type { Course, Module, Lesson, CreateModuleData, CreateLessonData, UpdateModuleData, UpdateLessonData } from '../types';
import { 
  ArrowLeft, 
  Layers, 
  Plus, 
  Edit3, 
  Trash2, 
  Play, 
  Clock, 
  Video, 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const CourseContentManager: React.FC = () => {
  const navigate = useNavigate();
  const { courseId } = useParams<{ courseId: string }>();
  const { user, isAuthenticated } = useAppSelector(state => state.auth);
  
  const [course, setCourse] = useState<Course | null>(null);
  const [modules, setModules] = useState<Module[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Accordion state: module IDs currently expanded
  const [expandedModules, setExpandedModules] = useState<number[]>([]);

  // Modal states
  const [moduleModalOpen, setModuleModalOpen] = useState(false);
  const [lessonModalOpen, setLessonModalOpen] = useState(false);
  const [videoPreviewLesson, setVideoPreviewLesson] = useState<Lesson | null>(null);
  const [editingModule, setEditingModule] = useState<Module | null>(null);
  const [editingLesson, setEditingLesson] = useState<Lesson | null>(null);
  const [selectedModuleId, setSelectedModuleId] = useState<number | null>(null);
  
  // Form states
  const [moduleFormData, setModuleFormData] = useState({
    title: '',
    moduleOrder: 1
  });
  
  const [lessonFormData, setLessonFormData] = useState({
    title: '',
    videoUrl: '',
    durationSeconds: 0,
    lessonOrder: 1
  });
  
  const [saving, setSaving] = useState(false);

  const fetchCourseContent = useCallback(async () => {
    if (!courseId) return;

    try {
      setLoading(true);
      setError('');
      
      const courseResponse = await instructorCoursesApi.getCourseDetails(parseInt(courseId));
      setCourse(courseResponse);
      
      const modulesResponse = await instructorCoursesApi.getCourseModules(parseInt(courseId));
      
      const modulesWithLessons = await Promise.all(
        modulesResponse.map(async (mod) => {
          try {
            const lessons = await instructorCoursesApi.getModuleLessons(mod.id);
            return { ...mod, lessons };
          } catch (err) {
            console.warn(`Error fetching lessons for module ${mod.id}:`, err);
            return { ...mod, lessons: [] };
          }
        })
      );
      
      setModules(modulesWithLessons);
      // Auto-expand all modules initially
      setExpandedModules(modulesWithLessons.map(m => m.id));
      
    } catch (err) {
      console.error('Error fetching curriculum content:', err);
      setError('Failed to load course modules from backend API.');
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'INSTRUCTOR') {
      navigate('/login');
      return;
    }

    if (courseId) {
      fetchCourseContent();
    }
  }, [isAuthenticated, user, navigate, courseId, fetchCourseContent]);

  const toggleModuleAccordion = (modId: number) => {
    setExpandedModules(prev => 
      prev.includes(modId) ? prev.filter(id => id !== modId) : [...prev, modId]
    );
  };

  // Module actions
  const openModuleModal = (moduleToEdit?: Module) => {
    if (moduleToEdit) {
      setEditingModule(moduleToEdit);
      setModuleFormData({
        title: moduleToEdit.title,
        moduleOrder: moduleToEdit.moduleOrder
      });
    } else {
      setEditingModule(null);
      setModuleFormData({
        title: '',
        moduleOrder: modules.length + 1
      });
    }
    setModuleModalOpen(true);
  };

  const handleModuleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseId) return;

    try {
      setSaving(true);
      if (editingModule) {
        const updateData: UpdateModuleData = {
          title: moduleFormData.title,
          moduleOrder: moduleFormData.moduleOrder,
          courseId: parseInt(courseId)
        };
        await instructorCoursesApi.updateModule(editingModule.id, updateData);
      } else {
        const createData: CreateModuleData = {
          title: moduleFormData.title,
          courseId: parseInt(courseId),
          moduleOrder: moduleFormData.moduleOrder
        };
        await instructorCoursesApi.createModule(parseInt(courseId), createData);
      }
      
      setModuleModalOpen(false);
      setEditingModule(null);
      await fetchCourseContent();
    } catch (err) {
      console.error('Error saving module:', err);
      setError(`Failed to save module.`);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteModule = async (moduleId: number) => {
    if (!window.confirm('Confirm module deletion? All associated lessons will be permanently removed.')) {
      return;
    }

    try {
      await instructorCoursesApi.deleteModule(moduleId);
      await fetchCourseContent();
    } catch (err) {
      console.error('Error deleting module:', err);
      setError('Failed to delete module.');
    }
  };

  // Lesson actions
  const openLessonModal = (moduleId: number, lessonToEdit?: Lesson) => {
    setSelectedModuleId(moduleId);
    
    if (lessonToEdit) {
      setEditingLesson(lessonToEdit);
      setLessonFormData({
        title: lessonToEdit.title,
        videoUrl: lessonToEdit.videoUrl || '',
        durationSeconds: lessonToEdit.durationSeconds || 0,
        lessonOrder: lessonToEdit.lessonOrder
      });
    } else {
      setEditingLesson(null);
      const mod = modules.find(m => m.id === moduleId);
      const lessonCount = mod?.lessons?.length || 0;
      setLessonFormData({
        title: '',
        videoUrl: '',
        durationSeconds: 0,
        lessonOrder: lessonCount + 1
      });
    }
    setLessonModalOpen(true);
  };

  const handleLessonSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedModuleId) return;

    try {
      setSaving(true);
      if (editingLesson) {
        const updateData: UpdateLessonData = {
          title: lessonFormData.title,
          moduleId: selectedModuleId,
          videoUrl: lessonFormData.videoUrl || undefined,
          durationSeconds: Number(lessonFormData.durationSeconds) || undefined,
          lessonOrder: Number(lessonFormData.lessonOrder)
        };
        await instructorCoursesApi.updateLesson(editingLesson.id, updateData);
      } else {
        const createData: CreateLessonData = {
          title: lessonFormData.title,
          moduleId: selectedModuleId,
          videoUrl: lessonFormData.videoUrl || undefined,
          durationSeconds: Number(lessonFormData.durationSeconds) || undefined,
          lessonOrder: Number(lessonFormData.lessonOrder)
        };
        await instructorCoursesApi.createLesson(selectedModuleId, createData);
      }
      
      setLessonModalOpen(false);
      setEditingLesson(null);
      setSelectedModuleId(null);
      await fetchCourseContent();
    } catch (err) {
      console.error('Error saving lesson:', err);
      setError(`Failed to save lesson.`);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteLesson = async (lessonId: number) => {
    if (!window.confirm('Delete this lesson from the curriculum?')) {
      return;
    }

    try {
      await instructorCoursesApi.deleteLesson(lessonId);
      await fetchCourseContent();
    } catch (err) {
      console.error('Error deleting lesson:', err);
      setError('Failed to delete lesson.');
    }
  };

  const totalLessons = modules.reduce((sum, m) => sum + (m.lessons?.length || 0), 0);
  const totalSeconds = modules.reduce((sum, m) => 
    sum + (m.lessons?.reduce((lSum, l) => lSum + (l.durationSeconds || 0), 0) || 0), 0);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center space-y-3">
          <div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-semibold text-slate-500">Loading OpsCognition Curriculum Studio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Breadcrumb & Actions */}
        <div className="flex items-center justify-between">
          <Link
            to="/instructor/courses"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 hover:text-brand-700 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Educator Dashboard
          </Link>
          <div className="flex items-center gap-2">
            <span className="badge-unesco">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-500" /> Curriculum Studio
            </span>
          </div>
        </div>

        {/* Course Header Banner */}
        <div className="glass-panel p-6 sm:p-8 border border-white/80 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-50 text-brand-700 border border-brand-200">
                  {course?.category || 'General'}
                </span>
                <span className="text-xs text-slate-400 font-mono">Course ID #{courseId}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {course?.title || 'Course Content Architecture'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                {course?.description}
              </p>
            </div>

            <button
              onClick={() => openModuleModal()}
              className="btn-primary text-xs font-bold !py-2.5 !px-5 self-start md:self-auto shrink-0"
            >
              <Plus className="w-4 h-4" /> Add Academic Module
            </button>
          </div>

          {/* Curriculum Telemetry Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-100 text-xs">
            <div className="p-3 rounded-xl bg-brand-50/60 border border-brand-100">
              <span className="text-slate-500 font-medium">Modules</span>
              <p className="text-lg font-extrabold text-brand-800">{modules.length}</p>
            </div>
            <div className="p-3 rounded-xl bg-cyan-50/60 border border-cyan-100">
              <span className="text-slate-500 font-medium">Total Lessons</span>
              <p className="text-lg font-extrabold text-cyan-800">{totalLessons}</p>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100">
              <span className="text-slate-500 font-medium">Duration Hours</span>
              <p className="text-lg font-extrabold text-emerald-800">
                {(totalSeconds / 3600).toFixed(1)} hrs
              </p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-500 font-medium">Accreditation</span>
              <p className="text-xs font-bold text-slate-700 flex items-center gap-1 mt-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> SDG 4 Ready
              </p>
            </div>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex justify-between items-center">
            <span>{error}</span>
            <button onClick={() => setError('')} className="font-bold">&times;</button>
          </div>
        )}

        {/* Modules & Lessons Hierarchy Studio */}
        <div className="space-y-4">
          {modules.length === 0 ? (
            <div className="glass-panel p-16 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center mx-auto">
                <Layers className="w-8 h-8" />
              </div>
              <h3 className="text-base font-bold text-slate-800">No Curriculum Modules Yet</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Begin designing your pedagogical pathway by creating your first academic module.
              </p>
              <button
                onClick={() => openModuleModal()}
                className="btn-primary text-xs"
              >
                <Plus className="w-4 h-4" /> Create First Module
              </button>
            </div>
          ) : (
            modules.map((module, idx) => {
              const isExpanded = expandedModules.includes(module.id);
              return (
                <div key={module.id} className="glass-panel border border-white/80 overflow-hidden transition-all">
                  {/* Module Header Bar */}
                  <div className="p-5 bg-slate-50/80 border-b border-slate-100 flex items-center justify-between gap-4">
                    <div 
                      onClick={() => toggleModuleAccordion(module.id)}
                      className="flex items-center gap-3 cursor-pointer flex-1 select-none"
                    >
                      <button className="text-slate-400 hover:text-slate-600">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                      <div className="w-7 h-7 rounded-lg bg-brand-600 text-white font-bold text-xs flex items-center justify-center">
                        {idx + 1}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">{module.title}</h3>
                        <p className="text-[11px] text-slate-500">
                          Order #{module.moduleOrder} &bull; {module.lessons?.length || 0} Lessons
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openLessonModal(module.id)}
                        className="btn-secondary !py-1.5 !px-3 text-xs font-bold"
                        title="Add Lesson to this Module"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Lesson
                      </button>
                      <button
                        onClick={() => openModuleModal(module)}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-brand-600 hover:bg-slate-100"
                        title="Edit Module"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteModule(module.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                        title="Delete Module"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Lessons Accordion Content */}
                  {isExpanded && (
                    <div className="p-5 space-y-3 bg-white/40">
                      {module.lessons && module.lessons.length > 0 ? (
                        <div className="space-y-2">
                          {module.lessons.map((lesson, lIdx) => (
                            <div
                              key={lesson.id}
                              className="p-3.5 rounded-xl border border-slate-200/80 bg-white/90 hover:border-brand-300 transition-all flex items-center justify-between gap-4"
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-xs font-mono font-bold text-slate-400">
                                  {idx + 1}.{lIdx + 1}
                                </span>
                                <div>
                                  <h4 className="text-xs font-bold text-slate-800">{lesson.title}</h4>
                                  <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-0.5">
                                    <span className="flex items-center gap-1">
                                      <Clock className="w-3 h-3 text-slate-400" />
                                      {lesson.durationSeconds
                                        ? `${Math.ceil(lesson.durationSeconds / 60)} min`
                                        : 'Universal'}
                                    </span>
                                    {lesson.videoUrl && (
                                      <span className="flex items-center gap-1 text-brand-600 font-mono text-[10px]">
                                        <Video className="w-3 h-3" /> Stream Linked
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                {lesson.videoUrl && (
                                  <button
                                    onClick={() => setVideoPreviewLesson(lesson)}
                                    className="p-1.5 rounded-lg text-cyan-600 hover:bg-cyan-50 font-semibold text-xs flex items-center gap-1"
                                    title="Test Player"
                                  >
                                    <Play className="w-3.5 h-3.5" /> Preview
                                  </button>
                                )}
                                <button
                                  onClick={() => openLessonModal(module.id, lesson)}
                                  className="p-1.5 rounded-lg text-slate-500 hover:text-brand-600 hover:bg-slate-100"
                                  title="Edit Lesson"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteLesson(lesson.id)}
                                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                                  title="Delete Lesson"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="p-4 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl">
                          No lessons in this module. Click "+ Add Lesson" to build this unit.
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Module Create/Edit Modal */}
      {moduleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="glass-panel w-full max-w-md bg-white p-6 rounded-2xl shadow-2xl border border-white space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                {editingModule ? 'Modify Module' : 'Create Academic Module'}
              </h3>
              <button onClick={() => setModuleModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleModuleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Module Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Module 1: Foundational Architecture"
                  value={moduleFormData.title}
                  onChange={(e) => setModuleFormData({ ...moduleFormData, title: e.target.value })}
                  className="form-input text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Sequence Order</label>
                <input
                  type="number"
                  min="1"
                  value={moduleFormData.moduleOrder}
                  onChange={(e) => setModuleFormData({ ...moduleFormData, moduleOrder: parseInt(e.target.value) || 1 })}
                  className="form-input text-xs"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setModuleModalOpen(false)}
                  className="btn-secondary text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary text-xs"
                >
                  {saving ? 'Saving...' : editingModule ? 'Save Updates' : 'Publish Module'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Lesson Create/Edit Modal */}
      {lessonModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="glass-panel w-full max-w-lg bg-white p-6 rounded-2xl shadow-2xl border border-white space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                {editingLesson ? 'Edit Lesson Session' : 'Add New Lesson'}
              </h3>
              <button onClick={() => setLessonModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleLessonSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Lesson Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Lesson 1.1: Introduction to Distributed Systems"
                  value={lessonFormData.title}
                  onChange={(e) => setLessonFormData({ ...lessonFormData, title: e.target.value })}
                  className="form-input text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Video Stream or Embed URL</label>
                <input
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=... or direct MP4"
                  value={lessonFormData.videoUrl}
                  onChange={(e) => setLessonFormData({ ...lessonFormData, videoUrl: e.target.value })}
                  className="form-input text-xs"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Supports YouTube, Vimeo, and direct cloud video streams.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Duration (Seconds)</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="e.g., 600 for 10 min"
                    value={lessonFormData.durationSeconds}
                    onChange={(e) => setLessonFormData({ ...lessonFormData, durationSeconds: parseInt(e.target.value) || 0 })}
                    className="form-input text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Lesson Order</label>
                  <input
                    type="number"
                    min="1"
                    value={lessonFormData.lessonOrder}
                    onChange={(e) => setLessonFormData({ ...lessonFormData, lessonOrder: parseInt(e.target.value) || 1 })}
                    className="form-input text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setLessonModalOpen(false)}
                  className="btn-secondary text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary text-xs"
                >
                  {saving ? 'Saving...' : editingLesson ? 'Save Changes' : 'Attach Lesson'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Video Preview Modal */}
      {videoPreviewLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="glass-panel w-full max-w-3xl bg-slate-950 text-white rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
            <div className="p-4 bg-slate-900 flex items-center justify-between border-b border-slate-800">
              <span className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
                <Play className="w-3.5 h-3.5" /> Video Preview: {videoPreviewLesson.title}
              </span>
              <button onClick={() => setVideoPreviewLesson(null)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              {videoPreviewLesson.videoUrl && (videoPreviewLesson.videoUrl.includes('youtube.com') || videoPreviewLesson.videoUrl.includes('youtu.be')) ? (
                <iframe
                  src={videoPreviewLesson.videoUrl.replace('watch?v=', 'embed/')}
                  title={videoPreviewLesson.title}
                  className="w-full h-full border-0"
                  allowFullScreen
                ></iframe>
              ) : videoPreviewLesson.videoUrl ? (
                <video src={videoPreviewLesson.videoUrl} controls autoPlay className="w-full h-full"></video>
              ) : (
                <div className="flex items-center justify-center h-full text-slate-500 text-xs">
                  No video URL attached.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CourseContentManager;
