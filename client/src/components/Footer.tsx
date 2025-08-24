import React from "react";

const Footer: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <footer className="bg-brand-blue text-white py-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 font-montserrat">ООО МИР ПОДОКОННИКОВ</h3>
            <p className="mb-4">
              Производство и установка подоконников из литьевого мрамора, столешниц и других изделий высочайшего качества.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-brand-orange transition duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.11.02-1.98 1.26-5.58 3.7-.53.37-.98.55-1.37.53-.45-.02-1.32-.26-1.96-.47-.79-.26-1.42-.4-1.37-.85.03-.23.36-.47.98-.72 3.85-1.68 6.43-2.79 7.73-3.34 3.68-1.52 4.45-1.78 4.95-1.78.11 0 .36.03.52.17.13.12.17.27.19.38-.01.06-.01.24-.01.24z"/>
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4 font-montserrat">Продукция</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection("products")} className="hover:text-brand-orange transition duration-300">
                  Литьевые подоконники
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("products")} className="hover:text-brand-orange transition duration-300">
                  Столешницы для ванной
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("products")} className="hover:text-brand-orange transition duration-300">
                  Кухонные столешницы
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("products")} className="hover:text-brand-orange transition duration-300">
                  Интегрированные мойки
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("products")} className="hover:text-brand-orange transition duration-300">
                  Каталог цветов
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4 font-montserrat">Услуги</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection("services")} className="hover:text-brand-orange transition duration-300">
                  Бесплатный замер
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("services")} className="hover:text-brand-orange transition duration-300">
                  Изготовление на заказ
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("services")} className="hover:text-brand-orange transition duration-300">
                  Профессиональный монтаж
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("services")} className="hover:text-brand-orange transition duration-300">
                  Гарантийное обслуживание
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("services")} className="hover:text-brand-orange transition duration-300">
                  Консультации специалистов
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4 font-montserrat">Контакты</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2 text-brand-orange"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>+7 (3452) 732-900</span>
              </li>
              <li className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2 text-brand-orange"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <span>+7 (3452) 38-38-38</span>
              </li>
              <li className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2 text-brand-orange"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span>mp900@bk.ru</span>
              </li>
              <li className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2 text-brand-orange"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>г.Тюмень, ул. Малыгина, 84/1 оф. 307</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p>&copy; {new Date().getFullYear()} МИР ПОДОКОННИКОВ. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
