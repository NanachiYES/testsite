import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { contactFormSchema, type ContactFormData } from "@shared/schema";
import { Phone, Printer, Mail, Building, Factory, Globe } from "lucide-react";

const ContactSection: React.FC = () => {
  const { toast } = useToast();
  
  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      address: "",
      comment: "",
      question: "",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (data: ContactFormData) => {
      await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Заявка отправлена",
        description: "Спасибо за заявку! Наш специалист свяжется с вами в ближайшее время.",
      });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Ошибка",
        description: error.message || "Произошла ошибка при отправке заявки. Пожалуйста, попробуйте позже.",
        variant: "destructive",
      });
    },
  });

  function onSubmit(data: ContactFormData) {
    mutate(data);
  }

  return (
    <section id="contact" className="py-16 bg-brand-orange">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2 p-8 md:p-12">
              <h2 className="text-3xl font-bold mb-6 font-montserrat">
                Оставьте заявку на замер
              </h2>
              <p className="mb-8 text-gray-600">
                Наш специалист свяжется с вами для уточнения деталей и назначения удобного времени для бесплатного замера.
              </p>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Ваше имя *</FormLabel>
                        <FormControl>
                          <Input placeholder="Введите ваше имя" {...field} />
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
                        <FormLabel>Номер телефона *</FormLabel>
                        <FormControl>
                          <Input placeholder="+7 (___) ___-__-__" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Адрес</FormLabel>
                        <FormControl>
                          <Input placeholder="Введите адрес" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="comment"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Комментарий</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Напишите ваш комментарий"
                            rows={4}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="question"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Задать вопрос</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Напишите ваш вопрос"
                            rows={3}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full bg-brand-orange hover:bg-orange-600"
                    disabled={isPending}
                  >
                    {isPending ? "Отправка..." : "Отправить заявку"}
                  </Button>
                </form>
              </Form>
            </div>
            <div className="md:w-1/2 bg-brand-gray p-8 md:p-12">
              <h3 className="text-2xl font-bold mb-6 font-montserrat">
                Контактная информация
              </h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="mr-4 text-brand-orange text-xl mt-1">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="font-bold">Телефон:</p>
                    <p className="text-gray-600">+7 (3452) 732-900</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="mr-4 text-brand-orange text-xl mt-1">
                    <Printer size={20} />
                  </div>
                  <div>
                    <p className="font-bold">Факс:</p>
                    <p className="text-gray-600">+7 (3452) 38-38-38</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="mr-4 text-brand-orange text-xl mt-1">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="font-bold">Email:</p>
                    <p className="text-gray-600">mp900@bk.ru</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="mr-4 text-brand-orange text-xl mt-1">
                    <Building size={20} />
                  </div>
                  <div>
                    <p className="font-bold">Офис:</p>
                    <p className="text-gray-600">г.Тюмень, Малыгина, 84/1 оф. 307</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="mr-4 text-brand-orange text-xl mt-1">
                    <Factory size={20} />
                  </div>
                  <div>
                    <p className="font-bold">Производство:</p>
                    <p className="text-gray-600">г.Тюмень, Малышева, 2а строение 3</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="mr-4 text-brand-orange text-xl mt-1">
                    <Globe size={20} />
                  </div>
                  <div>
                    <p className="font-bold">Сайт:</p>
                    <p className="text-gray-600">mir-72.ru</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
