import apiClient from './client.js';

export interface ModuleProgressItem {
  moduleId: number;
  moduleName: string;
  progress: number;
  completedLessons: number;
  totalLessons: number;
}

export interface StudentProgress {
  courseId?: number;
  userId?: number;
  overallProgress: number;
  progress: number; // normalized alias for overallProgress
  completedLessons?: number;
  totalLessons?: number;
  completedLessonIds?: number[];
  moduleProgress?: ModuleProgressItem[];
}

export interface RecentEnrollmentItem {
  course: {
    id: number;
    title: string;
    progress: number;
  };
  enrolledAt: string;
}

export interface StudentDashboardStats {
  enrolledCourses: number;
  completedCourses: number;
  totalLearningHours: number;
  recentEnrollments: RecentEnrollmentItem[];
  achievements: string[];
}

export const studentApi = {
  // Course Enrollment
  enroll: async (courseId: number) => {
    const response = await apiClient.post(`/api/student/enroll/${courseId}`);
    return response.data?.data || response.data;
  },
  
  unenroll: async (courseId: number) => {
    const response = await apiClient.delete(`/api/student/unenroll/${courseId}`);
    return response.data?.data || response.data;
  },
  
  getEnrollments: async () => {
    const response = await apiClient.get('/api/student/enrollments');
    return response.data?.data || [];
  },
  
  // Progress Tracking
  getCourseProgress: async (courseId: number): Promise<StudentProgress> => {
    const response = await apiClient.get(`/api/student/courses/${courseId}/progress`);
    const data = response.data?.data || {};
    const val = typeof data.overallProgress === 'number' 
      ? data.overallProgress 
      : (typeof data.progress === 'number' ? data.progress : 0);
    return {
      ...data,
      overallProgress: val,
      progress: val
    };
  },
  
  completeLesson: async (lessonId: number) => {
    const response = await apiClient.post(`/api/student/lessons/${lessonId}/complete`);
    return response.data?.data;
  },
  
  // Course Content Access for Enrolled Students
  getCourseModules: async (courseId: number) => {
    const response = await apiClient.get(`/api/student/courses/${courseId}/modules`);
    return response.data?.data || [];
  },

  getModuleLessons: async (moduleId: number) => {
    const response = await apiClient.get(`/api/student/modules/${moduleId}/lessons`);
    return response.data?.data || [];
  },

  getLesson: async (lessonId: number) => {
    const response = await apiClient.get(`/api/student/lessons/${lessonId}`);
    return response.data?.data;
  },

  // Student Dashboard Summary
  getDashboardStats: async (): Promise<StudentDashboardStats> => {
    const response = await apiClient.get('/api/student/dashboard');
    const data = response.data?.data || {};
    return {
      enrolledCourses: data.enrolledCourses ?? (data.enrolledCount || 0),
      completedCourses: data.completedCourses ?? (data.completedCount || 0),
      totalLearningHours: data.totalLearningHours ?? 0,
      recentEnrollments: Array.isArray(data.recentEnrollments) ? data.recentEnrollments : [],
      achievements: Array.isArray(data.achievements) ? data.achievements : []
    };
  }
};
