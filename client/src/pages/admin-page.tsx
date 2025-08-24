import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ContactSubmission } from "@shared/schema";
import { LogOut, Phone, MapPin, MessageCircle, User, Calendar, Mail } from "lucide-react";
import { format } from "date-fns";
import { ru } from "date-fns/locale";

export default function AdminPage() {
  const { user, logoutMutation } = useAuth();

  const { data: submissions, isLoading, error } = useQuery<ContactSubmission[]>({
    queryKey: ["/api/admin/submissions"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Загрузка данных...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle className="text-red-600">Ошибка загрузки</CardTitle>
            <CardDescription>Не удалось загрузить данные заявок</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-900">
                МИР ПОДОКОННИКОВ
              </h1>
              <Badge variant="secondary">Админ-панель</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600">
                <User className="inline h-4 w-4 mr-1" />
                {user?.username}
              </div>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleLogout}
                disabled={logoutMutation.isPending}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Выйти
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Всего заявок
                </CardTitle>
                <Mail className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{submissions?.length || 0}</div>
                <p className="text-xs text-muted-foreground">
                  за все время
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Сегодня
                </CardTitle>
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {submissions?.filter(s => {
                    const today = new Date();
                    const submissionDate = new Date(s.createdAt);
                    return submissionDate.toDateString() === today.toDateString();
                  }).length || 0}
                </div>
                <p className="text-xs text-muted-foreground">
                  новых заявок
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Статус системы
                </CardTitle>
                <div className="h-2 w-2 bg-green-500 rounded-full"></div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">Активна</div>
                <p className="text-xs text-muted-foreground">
                  система работает
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Submissions Table */}
          <Card>
            <CardHeader>
              <CardTitle>Заявки клиентов</CardTitle>
              <CardDescription>
                Все поступившие заявки на изготовление подоконников
              </CardDescription>
            </CardHeader>
            <CardContent>
              {submissions && submissions.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Клиент</TableHead>
                        <TableHead>Телефон</TableHead>
                        <TableHead>Адрес</TableHead>
                        <TableHead>Вопрос</TableHead>
                        <TableHead>Комментарий</TableHead>
                        <TableHead>Дата</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {submissions
                        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                        .map((submission) => (
                        <TableRow key={submission.id}>
                          <TableCell className="font-medium">
                            <div className="flex items-center space-x-2">
                              <User className="h-4 w-4 text-gray-400" />
                              <span>{submission.name}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Phone className="h-4 w-4 text-gray-400" />
                              <a 
                                href={`tel:${submission.phone}`}
                                className="text-blue-600 hover:underline"
                              >
                                {submission.phone}
                              </a>
                            </div>
                          </TableCell>
                          <TableCell>
                            {submission.address ? (
                              <div className="flex items-center space-x-2">
                                <MapPin className="h-4 w-4 text-gray-400" />
                                <span className="text-sm">{submission.address}</span>
                              </div>
                            ) : (
                              <span className="text-gray-400 text-sm">Не указан</span>
                            )}
                          </TableCell>
                          <TableCell>
                            {submission.question ? (
                              <div className="max-w-xs">
                                <p className="text-sm truncate" title={submission.question}>
                                  {submission.question}
                                </p>
                              </div>
                            ) : (
                              <span className="text-gray-400 text-sm">Нет вопроса</span>
                            )}
                          </TableCell>
                          <TableCell>
                            {submission.comment ? (
                              <div className="max-w-xs">
                                <div className="flex items-start space-x-2">
                                  <MessageCircle className="h-4 w-4 text-gray-400 mt-0.5" />
                                  <p className="text-sm truncate" title={submission.comment}>
                                    {submission.comment}
                                  </p>
                                </div>
                              </div>
                            ) : (
                              <span className="text-gray-400 text-sm">Нет комментария</span>
                            )}
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              {format(new Date(submission.createdAt), "d MMM yyyy", { locale: ru })}
                              <br />
                              <span className="text-gray-500">
                                {format(new Date(submission.createdAt), "HH:mm")}
                              </span>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Mail className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Пока нет заявок
                  </h3>
                  <p className="text-gray-500">
                    Новые заявки от клиентов будут отображаться здесь
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}