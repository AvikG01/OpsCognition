import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import { LoadingSpinner } from './Loading';
import type { Course, CreateCourseRequest } from '../types';
import { apiService } from '../services/apiService';

interface CourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (courseData: CreateCourseRequest) => Promise<void>;
  course?: Course | null;
}

const CourseModal: React.FC<CourseModalProps> = ({ isOpen, onClose, onSave, course }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    thumbnailUrl: '',
  });
  const [categories, setCategories] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loadingCategories, setLoadingCategories] = useState(false);

  const isEditing = !!course;

  useEffect(() => {
    if (isOpen) {
      fetchCategories();
    }
  }, [isOpen]);

  useEffect(() => {
    if (course) {
      setFormData({
        title: course.title || '',
        description: course.description || '',
        category: course.category || '',
        thumbnailUrl: course.thumbnailUrl || '',
      });
    } else {
      setFormData({
        title: '',
        description: '',
        category: '',
        thumbnailUrl: '',
      });
    }
    setErrors({});
  }, [course, isOpen]);

  const fetchCategories = async () => {
    setLoadingCategories(true);
    try {
      const data = await apiService.getCategories();
      setCategories(data);
    } catch (error) {
      console.warn('Using standard domain categories:', error);
      setCategories([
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
      ]);
    } finally {
      setLoadingCategories(false);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Course title is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Course description is required';
    }

    if (!formData.category) {
      newErrors.category = 'Please select a domain category';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await onSave(formData);
      onClose();
    } catch (error) {
      console.error('Error saving course:', error);
      setErrors({ submit: 'Failed to record course in registry.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Modify Curriculum Record' : 'Provision Global Curriculum'}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {errors.submit && (
          <div className="bg-red-500/15 border border-red-500/30 text-red-300 p-3 rounded-xl text-xs">
            {errors.submit}
          </div>
        )}

        <div>
          <label htmlFor="title" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
            Course Title *
          </label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-un-blue"
            placeholder="e.g., Open Source Climate Data Analytics"
          />
          {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title}</p>}
        </div>

        <div>
          <label htmlFor="category" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
            Domain Category *
          </label>
          {loadingCategories ? (
            <div className="flex items-center space-x-2 text-slate-400 text-xs py-2">
              <LoadingSpinner size="sm" />
              <span>Synchronizing categories...</span>
            </div>
          ) : (
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-un-blue"
            >
              <option value="">Select a domain category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          )}
          {errors.category && <p className="text-red-400 text-xs mt-1">{errors.category}</p>}
        </div>

        <div>
          <label htmlFor="description" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
            Curriculum Objectives & Overview *
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-un-blue resize-none"
            placeholder="Detailed course description and learning objectives..."
          />
          {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description}</p>}
        </div>

        <div>
          <label htmlFor="thumbnailUrl" className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
            Cover Artwork URL (Optional)
          </label>
          <input
            type="url"
            id="thumbnailUrl"
            name="thumbnailUrl"
            value={formData.thumbnailUrl}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-un-blue"
            placeholder="https://images.unsplash.com/... or image link"
          />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 text-xs font-medium transition-colors"
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-un-blue hover:bg-blue-600 text-white text-xs font-semibold transition-all shadow-md shadow-un-blue/20 flex items-center gap-2 disabled:opacity-50"
            disabled={isSubmitting}
          >
            {isSubmitting && <LoadingSpinner size="sm" />}
            {isEditing ? 'Save Changes' : 'Provision Course'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default CourseModal;
