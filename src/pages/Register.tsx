import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, RegisterFormValues } from '@/schemas/auth.schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { AuthService } from '@/services';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export function Register() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: '',
      password: '',
      fullname: '',
      email: '',
      phone: '',
      role: 'Foreman',
      organization: '',
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    setIsLoading(true);
    try {
      const { success } = await AuthService.register(values);
      if (success) navigate('/login');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex flex-col items-center min-h-screen  overflow-hidden">
      {/* Логотип в левом верхнем углу */}
      <img
        src="/logo.svg"
        alt="Логотип"
        className="absolute top-8 left-8 w-[226px] h-[100px]"
      />

      {/* Переключатель вход/регистрация */}
      <div className="mt-[60px] mb-8 flex p-1 rounded-full shadow-lg border border-white/10 bg-black/30">
        <Link
          to="/login"
          className="px-6 py-2 text-white rounded-full transition duration-300 hover:bg-white/10"
        >
          Вход
        </Link>
        <div className="px-6 py-2 bg-white text-black font-semibold rounded-full shadow-md">
          Регистрация
        </div>
      </div>

      {/* Карточка формы */}
      <div className="w-full max-w-[527px] text-white rounded-xl p-8 sm:p-10 shadow-2xl bg-[#1f1f2a] border border-white/10">
        <h1 className="text-3xl font-bold mb-1">Регистрация</h1>
        <p className="text-gray-300 mb-6">Зарегистрировать аккаунт</p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Имя пользователя */}
            <FormField
  control={form.control}
  name="username"
  render={({ field }) => (
    <FormItem>
      <label className="text-gray-300">Имя пользователя</label>
      <FormControl>
        <Input
          {...field}
          placeholder="Введите имя пользователя"
          className="border border-white/30 focus:border-purple-500 focus:ring-purple-500 rounded-lg text-white"
        />
      </FormControl>
      <FormMessage />
    </FormItem>
  )}
/>
  
      <FormField
        control={form.control}
        name="fullname"
        render={({ field }) => (
          <FormItem>
            <label className="text-gray-300">Фамилия</label>
            <FormControl>
              <Input
                {...field}
                placeholder="Введите фамилию"
                className="border border-white/30 focus:border-purple-500 focus:ring-purple-500 rounded-lg text-white"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="phone"
        render={({ field }) => (
          <FormItem>
            <label className="text-gray-300">Номер телефона</label>
            <FormControl>
              <Input
                {...field}
                placeholder="+7 (___) ___-__-__"
                type="tel"
                className="border border-white/30 focus:border-purple-500 focus:ring-purple-500 rounded-lg text-white"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="email"
        render={({ field }) => (
          <FormItem>
            <label className="text-purple-500">Email</label>
            <FormControl>
              <Input
                {...field}
                placeholder="example@mail.com"
                type="email"
                className="border border-white/30 focus:border-purple-500 focus:ring-purple-500 rounded-lg text-white placeholder:text-purple-400"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="password"
        render={({ field }) => (
          <FormItem>
            <label className="text-gray-300">Пароль</label>
            <FormControl>
              <Input
                {...field}
                placeholder="Введите пароль"
                type="password"
                className="border border-white/30 focus:border-purple-500 focus:ring-purple-500 rounded-lg text-white"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full py-6 text-lg font-semibold rounded-lg transition duration-300 shadow-xl bg-[#8B00FF] hover:bg-purple-600 text-white"
            >
              {isLoading ? 'Регистрация...' : 'Зарегистрироваться'}
            </Button>
          </form>
        </Form>

        {/* Разделитель */}
        <div className="flex items-center my-6 text-white/50">
          <div className="flex-grow border-t border-white/20"></div>
          <span className="mx-4 text-sm">or</span>
          <div className="flex-grow border-t border-white/20"></div>
        </div>

        {/* Ссылка Войти */}
        <div className="text-center text-sm text-white/70">
          У вас уже есть аккаунт?{' '}
          <Link to="/login" className="font-medium text-purple-400 hover:underline">
            Войти
          </Link>
        </div>
      </div>
    </div>
  );
}
