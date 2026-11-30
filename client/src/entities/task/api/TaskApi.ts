import { axiosInstance } from '@/shared/lib/axiosInstance';
import type { NewTaskType } from '../model';

export default class TaskApi {
  static async getAllTasks() {
    const response = await axiosInstance.get('/tasks');
    return response.data;
  }

  static async getTaskById(id: number) {
    const response = await axiosInstance.get(`/tasks/${id}`);
    return response.data;
  }

  static async addTask(taskData: NewTaskType) {
    const response = await axiosInstance.post('/tasks', taskData);
    return response.data;
  }

  static async updateTask(id: number, taskData: NewTaskType) {
    const response = await axiosInstance.put(`/tasks/${id}`, taskData);
    return response.data;
  }

  static async deleteTask(id: number) {
    const response = await axiosInstance.delete(`/tasks/${id}`);

    return response.data;
  }
}
