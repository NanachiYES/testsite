import { useAuth } from "@/hooks/use-auth";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { insertUserSchema } from "@shared/schema";
import { z } from "zod";
import { LogIn, Shield } from "lucide-react";

const loginSchema = insertUserSchema.pick({ username: true, password: true });

type LoginData = z.infer<typeof loginSchema>;

export default function AuthPage() {
  const { user, loginMutation } = useAuth();
  const [, setLocation] = useLocation();

  // Redirect if already logged in
  if (user) {
    setLocation("/admin");
  }

  const loginForm = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const handleLogin = async (data: LoginData) => {
    await loginMutation.mutateAsync(data);
    setLocation("/admin");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left side - Login Form */}
        <div className="flex items-center justify-center">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Shield className="h-12 w-12 text-blue-600" />
              </div>
              <CardTitle className="text-2xl font-bold">Панель администратора</CardTitle>
              <CardDescription>
                Войдите в систему для управления заявками клиентов
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...loginForm}>
                <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-4">
                  <FormField
                    control={loginForm.control}
                    name="username"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Имя пользователя</FormLabel>
                        <FormControl>
                          <Input placeholder="Введите имя пользователя" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={loginForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Пароль</FormLabel>
                        <FormControl>
                          <Input type="password" placeholder="Введите пароль" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={loginMutation.isPending}
                  >
                    {loginMutation.isPending ? (
                      "Вход..."
                    ) : (
                      <>
                        <LogIn className="mr-2 h-4 w-4" />
                        Войти
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        {/* Right side - Hero */}
        <div className="flex items-center justify-center">
          <div className="text-center max-w-md">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              МИР ПОДОКОННИКОВ
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Административная панель для управления заявками клиентов. 
              Отслеживайте новые заказы, контролируйте запросы и ведите 
              учет обращений по изготовлению подоконников из искусственного камня.
            </p>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4">Возможности панели:</h3>
              <ul className="text-sm text-gray-600 space-y-2 text-left">
                <li>• Просмотр всех заявок от клиентов</li>
                <li>• Управление контактными данными</li>
                <li>• Отслеживание новых запросов</li>
                <li>• Безопасная система аутентификации</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}