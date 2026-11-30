import { AxiosError } from 'axios';
import { axiosInstance } from '@/shared/lib/axiosInstance';
import type { LoginUser, NewUser } from '../model';

export default class UserApi {
  // метод для регистрации
  static async register(userData: NewUser) {
    try {
      const response = await axiosInstance.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError) {
        return error.response?.data;
      }
      return {
        statusCode: 500,
        message: 'Ошибка при регистрации',
      };
    }
  }

  // метод для входа
  static async login(userData: LoginUser) {
    try {
      const response = await axiosInstance.post('/auth/login', userData);
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError) {
        return error.response?.data;
      }
      return {
        statusCode: 500,
        message: 'Ошибка при входе',
      };
    }
  }
  // метод для продления сессии
  static async refresh() {
    try {
      const response = await axiosInstance.get('/auth/refresh');
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError) {
        return error.response?.data;
      }
      return {
        statusCode: 500,
        message: 'Ошибка при продлении сессии',
      };
    }
  }
  // метод для выхода
  static async logout() {
    try {
      const response = await axiosInstance.post('/auth/logout');
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError) {
        return error.response?.data;
      }
      return {
        statusCode: 500,
        message: 'Ошибка при выходе',
      };
    }
  }
}
