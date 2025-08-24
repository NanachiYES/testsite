import React from "react";
import { BENEFITS } from "@/lib/constants";

const benefitsData = BENEFITS;

const BenefitCard: React.FC<{
  title: string;
  image: string;
  description: string;
}> = ({ title, image, description }) => (
  <div className="bg-white rounded-lg overflow-hidden shadow-custom hover:shadow-xl transition duration-300">
    <div className="h-64 overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-contain transform hover:scale-105 transition duration-500"
      />
    </div>
    <div className="p-8">
      <h3 className="text-2xl font-bold mb-4 text-brand-orange font-montserrat">{title}</h3>
      <p className="text-brand-dark text-lg">{description}</p>

    </div>
  </div>
);

const BenefitsSection: React.FC = () => {
  return (
    <section id="benefits" className="py-24 bg-brand-gray">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 font-montserrat">
          Наши преимущества
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefitsData.map((benefit) => (
            <BenefitCard
              key={benefit.id}
              title={benefit.title}
              image={benefit.image}
              description={benefit.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
