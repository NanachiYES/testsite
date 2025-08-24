import React, { useState } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      closeMobileMenu();
    }
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <Link href="/">
              <div className="flex items-center cursor-pointer">
                <span className="text-2xl font-bold text-brand-orange font-montserrat">ООО МИР ПОДОКОННИКОВ</span>
              </div>
            </Link>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection("benefits")} 
              className="text-brand-dark hover:text-brand-orange font-medium transition duration-300"
            >
              Преимущества
            </button>
            <button 
              onClick={() => scrollToSection("products")} 
              className="text-brand-dark hover:text-brand-orange font-medium transition duration-300"
            >
              Продукция
            </button>
            <button 
              onClick={() => scrollToSection("services")} 
              className="text-brand-dark hover:text-brand-orange font-medium transition duration-300"
            >
              Услуги
            </button>
            <button 
              onClick={() => scrollToSection("gallery")} 
              className="text-brand-dark hover:text-brand-orange font-medium transition duration-300"
            >
              Галерея
            </button>
            <button 
              onClick={() => scrollToSection("color-samples")} 
              className="text-brand-dark hover:text-brand-orange font-medium transition duration-300"
            >
              Примеры цветов
            </button>
            <button 
              onClick={() => scrollToSection("contact")} 
              className="text-brand-dark hover:text-brand-orange font-medium transition duration-300"
            >
              Контакты
            </button>
          </nav>
          
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              type="button"
              className="text-brand-dark hover:text-brand-orange"
              aria-label={isMobileMenuOpen ? "Закрыть меню" : "Открыть меню"}
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
        
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="py-2 space-y-2">
              <button
                onClick={() => scrollToSection("benefits")}
                className="block w-full text-left px-4 py-2 text-brand-dark hover:text-brand-orange hover:bg-gray-50"
              >
                Преимущества
              </button>
              <button
                onClick={() => scrollToSection("products")}
                className="block w-full text-left px-4 py-2 text-brand-dark hover:text-brand-orange hover:bg-gray-50"
              >
                Продукция
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="block w-full text-left px-4 py-2 text-brand-dark hover:text-brand-orange hover:bg-gray-50"
              >
                Услуги
              </button>
              <button
                onClick={() => scrollToSection("gallery")}
                className="block w-full text-left px-4 py-2 text-brand-dark hover:text-brand-orange hover:bg-gray-50"
              >
                Галерея
              </button>
              <button
                onClick={() => scrollToSection("color-samples")}
                className="block w-full text-left px-4 py-2 text-brand-dark hover:text-brand-orange hover:bg-gray-50"
              >
                Примеры цветов
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left px-4 py-2 text-brand-dark hover:text-brand-orange hover:bg-gray-50"
              >
                Контакты
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
