import { z } from 'zod';

// Логин
export const loginSchema = z.object({
  email: z.string().email('Неверный email'),
  password: z.string().min(6, 'Пароль должен быть не менее 6 символов'),
});

// Регистрация
export const registerSchema = z.object({
  username: z.string().min(1, 'Обязательное поле'),
  password: z.string().min(6, 'Минимум 6 символов'),
  fullname: z.string().min(1, 'Обязательное поле'),
  email: z.string().email('Неверный email'),
  phone: z.string().min(1, 'Обязательное поле'),
  role: z.enum(['Foreman', 'ControlService', 'Inspector', 'Admin']),
  organization: z.string().min(1, 'Обязательное поле'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
