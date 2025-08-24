import React, { useState } from "react";
import PdfViewer from './PdfViewer';

const HeroSection: React.FC = () => {
  const [isPdfOpen, setIsPdfOpen] = useState(false);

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
    <section className="relative">
      {/* Большое главное фото во всю ширину */}
      <div className="relative h-screen md:h-[80vh] min-h-[400px] w-full overflow-hidden">
        <img
          src="/Обновление фото/1.jpg"
          alt="Современный интерьер с наливными подоконниками"
          className="w-full h-full object-contain"
        />
        
        {/* Полупрозрачный оверлей */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/70"></div>
        
        {/* Контент поверх изображения */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-white text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-montserrat leading-tight drop-shadow-lg">
              Элегантные подоконники из искуственного камня
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto drop-shadow-md">
              Идеальное сочетание красоты, экологичности и долговечности для вашего интерьера. 
              Индивидуальное изготовление по вашим размерам.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6 mt-8 md:mt-12">
              <button
                onClick={() => scrollToSection("contact")}
                className="bg-brand-orange hover:bg-[var(--brand-dark-orange)] text-white font-bold py-4 px-10 rounded-lg shadow-lg transition duration-300 text-center text-lg"
              >
                Заказать бесплатный замер
              </button>
              <button
                onClick={() => setIsPdfOpen(true)}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white text-white font-bold py-4 px-10 rounded-lg transition duration-300 text-center text-lg"
              >
                Прайс лист
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <PdfViewer 
        isOpen={isPdfOpen} 
        onClose={() => setIsPdfOpen(false)} 
      />
    </section>
  );
};

export default HeroSection;
