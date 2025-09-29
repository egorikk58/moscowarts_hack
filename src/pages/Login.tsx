import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, LoginFormValues } from '@/schemas/auth.schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { AuthService } from '@/services';
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const pathname = location.pathname;
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setIsLoading(true);
    const { success } = await AuthService.login(values);
    setIsLoading(false);

    if (success) navigate('/');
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
          className={`px-6 py-2 transition-all duration-300 rounded-full ${
            pathname === '/login'
              ? 'bg-white text-black font-semibold shadow-md'
              : 'text-white hover:bg-white/10'
          }`}
        >
          Вход
        </Link>
        <Link
          to="/register"
          className={`px-6 py-2 transition-all duration-300 rounded-full ${
            pathname === '/register'
              ? 'bg-white text-black font-semibold shadow-md'
              : 'text-white hover:bg-white/10'
          }`}
        >
          Регистрация
        </Link>
      </div>

      {/* Карточка формы */}
      <div className="w-full max-w-[527px] text-white rounded-xl p-8 sm:p-10 shadow-2xl bg-[#1f1f2a] border border-white/10">
        <h1 className="text-3xl font-bold mb-1">Вход</h1>
        <p className="text-gray-300 mb-6">Введите свои данные для входа</p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-purple-500">Email</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="email"
                      placeholder="Введите email"
                      className="mt-1 border-purple-500 text-purple-500 placeholder:text-purple-400 focus:ring-purple-500"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Пароль */}
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-300">Пароль</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      type="password"
                      placeholder="Введите пароль"
                      className="mt-1"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              disabled={isLoading}
              className="mt-6 bg-button-purple hover:bg-purple-600 text-white font-semibold rounded-md py-3 w-full"
            >
              {isLoading ? 'Вход...' : 'Войти'}
            </Button>
          </form>
        </Form>

        {/* Разделитель */}
        <div className="flex items-center my-6 text-white/50">
          <div className="flex-grow border-t border-white/20"></div>
          <span className="mx-4 text-sm">or</span>
          <div className="flex-grow border-t border-white/20"></div>
        </div>

        {/* Ссылка Регистрация */}
        <div className="text-center text-sm text-white/70">
          Нет аккаунта?{' '}
          <Link to="/register" className="font-medium text-primary-purple hover:underline">
            Зарегистрироваться
          </Link>
        </div>
      </div>
    </div>
  );
}
