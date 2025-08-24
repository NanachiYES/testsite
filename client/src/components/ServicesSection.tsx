import React from "react";

const ServicesSection: React.FC = () => {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section id="services" className="py-16 bg-brand-gray">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg overflow-hidden shadow-xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 font-montserrat text-brand-orange">
                Бесплатный замер и расчёт
              </h2>
              <p className="text-lg mb-6">
                Быстро и в кратчайшее сроки изготовим ваши индивидуальные подоконники, а также произведем качественный монтаж.
              </p>
              <button
                onClick={scrollToContact}
                className="inline-block bg-brand-orange text-white font-medium py-3 px-6 rounded-lg hover:bg-orange-600 transition duration-300 shadow-md"
              >
                Заказать бесплатный замер
              </button>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12"
                alt="Процесс замера"
                className="rounded-lg shadow-md"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
