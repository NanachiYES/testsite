import React from "react";

const productsData = [
  {
    id: "standard",
    title: "Стандартные подоконники",
    image: "/Обновление фото/5.jpg",
    description: "Изготовление подоконников любой формы и размера из высококачественного литьевого мрамора.",
  },
  {
    id: "custom",
    title: "Подоконники на заказ",
    image: "/Обновление фото/6.jpg",
    description: "Эксклюзивные подоконники любой сложности. Индивидуальный подбор формы и цвета.",
  },
  {
    id: "repair",
    title: "Реставрация подоконников",
    image: "/Обновление фото/7.jpg",
    description: "Восстановление и ремонт литьевых подоконников. Устранение сколов, трещин и царапин.",
  },
];

const ProductCard: React.FC<{
  title: string;
  image: string;
  description: string;
}> = ({ title, image, description }) => {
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
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 border border-gray-100 group">
      <div className="aspect-square overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-contain transform group-hover:scale-105 transition duration-500"
        />
      </div>
      <div className="p-8">
        <h3 className="text-2xl font-bold mb-3 font-montserrat text-brand-orange">{title}</h3>
        <p className="text-brand-dark text-lg mb-6">{description}</p>
        <button
          onClick={scrollToContact}
          className="inline-block bg-brand-orange text-white font-bold py-3 px-6 rounded-lg hover:bg-brand-dark-orange transition duration-300 shadow-md"
        >
          Заказать
        </button>
      </div>
    </div>
  );
};

const ProductsSection: React.FC = () => {
  return (
    <section id="products" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 font-montserrat">
          Наши подоконники
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {productsData.map((product) => (
            <ProductCard
              key={product.id}
              title={product.title}
              image={product.image}
              description={product.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
