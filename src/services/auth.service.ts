import { api } from '@/lib/api/api';
import { handleServiceError } from '@/lib/api/error-handler';
import { toast } from 'sonner';
import { LoginFormValues, RegisterFormValues } from '@/schemas/auth.schema';

export const AuthService = {
  async login(values: LoginFormValues) {
    try {
      const { data } = await api.post('/api/auth/login', {
        email: values.email,
        password: values.password,
      });

      localStorage.setItem('accessToken', data.accessToken);

      return { success: true, data };
    } catch (error: any) {
      console.error('Ошибка при входе:', error);
      return handleServiceError(error);
    }
  },

async register(values: RegisterFormValues) {
    try {
      await api.post('/api/auth/register', {
        username: values.username,
        password: values.password,
        fullname: values.fullname,
        email: values.email,
        phone: values.phone,
        role: values.role,
        organization: values.organization,
      });

      toast.success('Регистрация прошла успешно!');
      return { success: true };
    } catch (error: any) {
      console.error('Ошибка регистрации:', error);
      return handleServiceError(error);
    }
  },

  checkAuth(): boolean {
    return !!localStorage.getItem('accessToken');
  },

  logout() {
    try {
      localStorage.removeItem('accessToken');
      toast.success('Вы вышли из системы');
      window.location.href = '/login';
    } catch (error) {
      toast.error('Не удалось корректно выйти');
      window.location.href = '/login';
    }
  },
};
