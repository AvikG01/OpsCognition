import apiClient from './client.js';
import { instructorCoursesApi } from './courses.js';

export interface InstructorDashboardStats {
  totalCourses: number;
  totalStudents: number;
  activeStudents: number;
  completedCourses: number;
}

export const instructorApi = {
  ...instructorCoursesApi,

  getDashboardStats: async (): Promise<InstructorDashboardStats> => {
    const response = await apiClient.get('/api/instructor/dashboard/stats');
    return response.data?.data || {
      totalCourses: 0,
      totalStudents: 0,
      activeStudents: 0,
      completedCourses: 0
    };
  }
};

export default instructorApi;
