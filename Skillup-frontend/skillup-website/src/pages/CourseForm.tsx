import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { instructorCoursesApi } from '../api/courses';
import type { CreateCourseData, UpdateCourseData } from '../types';
import {
  Layers,
  ArrowLeft,
  AlertCircle
} from 'lucide-react';

const CourseForm: React.FC = () => {
  const navigate = useNavigate();
  const { courseId } = useParams<{ courseId: string }>();
  const { user, isAuthenticated } = useAppSelector(state => state.auth);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    thumbnailUrl: ''
  });

  const isEditing = Boolean(courseId);

  const fetchCourse = useCallback(async () => {
    if (!courseId) return;

    try {
      setLoading(true);
      const response = await instructorCoursesApi.getCourseDetails(parseInt(courseId));
      setFormData({
        title: response.title || '',
        description: response.description || '',
        category: response.category || '',
        thumbnailUrl: response.thumbnailUrl || ''
      });
    } catch (err: any) {
      console.error('Error fetching course:', err);
      setError('Failed to load course details from server.');
    } finally {
      setLoading(false);
    }
  }, [courseId]);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'INSTRUCTOR') {
      navigate('/login');
      return;
    }

    if (isEditing && courseId) {
      fetchCourse();
    }
  }, [isAuthenticated, user, navigate, isEditing, courseId, fetchCourse]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim() || !formData.category.trim()) {
      setError('Please provide title, category, and a comprehensive description.');
      return;
    }

    try {
      setSaving(true);
      setError('');

      if (isEditing && courseId) {
        const updateData: UpdateCourseData = {
          title: formData.title.trim(),
          description: formData.description.trim(),
          category: formData.category.trim(),
          thumbnailUrl: formData.thumbnailUrl.trim() || undefined
        };
        await instructorCoursesApi.updateCourse(parseInt(courseId), updateData);
        navigate(`/instructor/courses/${courseId}/content`);
      } else {
        const createData: CreateCourseData = {
          title: formData.title.trim(),
          description: formData.description.trim(),
          category: formData.category.trim(),
          thumbnailUrl: formData.thumbnailUrl.trim() || undefined
        };
        const created = await instructorCoursesApi.createCourse(createData);
        // Automatically open Curriculum Studio for the newly created course!
        if (created && created.id) {
          navigate(`/instructor/courses/${created.id}/content`);
        } else {
          navigate('/instructor/courses');
        }
      }
    } catch (err: any) {
      console.error('Error saving course:', err);
      setError(`Failed to ${isEditing ? 'update' : 'create'} course on the network.`);
    } finally {
      setSaving(false);
    }
  };

  const categories = [
    'Programming',
    'Data Science',
    'Web Development',
    'Machine Learning & AI',
    'Climate & Sustainability Telemetry',
    'Digital Literacy & Human Rights',
    'Cybersecurity & Ethics',
    'DevOps & Cloud Architecture',
    'UI/UX Design',
    'Global Public Policy'
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center">
        <div className="text-slate-400 text-sm">Loading course details...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 pb-20">
      {/* Header */}
      <div className="border-b border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950/40 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/instructor/courses"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-cyber-cyan transition-colors mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Course Repository
          </Link>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-extrabold text-white">
                {isEditing ? 'Edit Curriculum Metadata' : 'Author New Curriculum'}
              </h1>
              <p className="text-sm text-slate-400 mt-1">
                {isEditing 
                  ? 'Update educational objectives, categories, and cover telemetry.' 
                  : 'Design an open-access course under the UNESCO SDG 4 education framework.'}
              </p>
            </div>

            {isEditing && courseId && (
              <Link
                to={`/instructor/courses/${courseId}/content`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-un-blue/20 hover:bg-un-blue/30 border border-un-blue/40 text-cyber-cyan font-medium text-xs transition-colors"
              >
                <Layers className="w-4 h-4" />
                Go to Curriculum Studio
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{error}</span>
          </div>
        )}

        <div className="glass-card-dark p-8 rounded-2xl border border-slate-800">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label htmlFor="title" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Course Title <span className="text-cyber-cyan">*</span>
              </label>
              <div className="relative">
                <input
                  id="title"
                  name="title"
                  type="text"
                  required
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="e.g., Fundamentals of Resilient Cloud Architecture"
                  className="w-full px-4 py-3 bg-slate-800/80 border border-slate-700 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:border-un-blue transition-colors"
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Knowledge Domain / Category <span className="text-cyber-cyan">*</span>
              </label>
              <div className="relative">
                <select
                  id="category"
                  name="category"
                  required
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-800/80 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-un-blue transition-colors"
                >
                  <option value="">Select a domain category</option>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Educational Description & Objectives <span className="text-cyber-cyan">*</span>
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows={5}
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Outline what scholars will understand, key learning outcomes, and technical prerequisites..."
                className="w-full px-4 py-3 bg-slate-800/80 border border-slate-700 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:border-un-blue transition-colors resize-none"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                {formData.description.length} characters • Detailed descriptions improve scholar enrollment matching.
              </p>
            </div>

            {/* Thumbnail URL */}
            <div>
              <label htmlFor="thumbnailUrl" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-2">
                Course Cover Artwork / Thumbnail URL
              </label>
              <input
                id="thumbnailUrl"
                name="thumbnailUrl"
                type="url"
                value={formData.thumbnailUrl}
                onChange={handleInputChange}
                placeholder="https://images.unsplash.com/... or CDN image URL"
                className="w-full px-4 py-3 bg-slate-800/80 border border-slate-700 rounded-xl text-white placeholder-slate-500 text-sm focus:outline-none focus:border-un-blue transition-colors"
              />
            </div>

            {/* Thumbnail Preview */}
            {formData.thumbnailUrl && (
              <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/60 flex items-center gap-4">
                <div className="w-32 aspect-video rounded-lg overflow-hidden bg-slate-900 border border-slate-700 shrink-0">
                  <img
                    src={formData.thumbnailUrl}
                    alt="Cover preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                </div>
                <div className="text-xs text-slate-400">
                  <p className="font-semibold text-white mb-0.5">Cover Telemetry Preview</p>
                  <p>Displayed in the UNESCO Global Course Catalog and Scholar Classrooms.</p>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="pt-6 border-t border-slate-800 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => navigate('/instructor/courses')}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 rounded-xl bg-un-blue hover:bg-blue-600 text-white text-sm font-semibold transition-all shadow-lg shadow-un-blue/20 disabled:opacity-50"
              >
                {saving 
                  ? (isEditing ? 'Updating...' : 'Publishing...') 
                  : (isEditing ? 'Save Changes' : 'Save & Open Curriculum Studio →')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CourseForm;
