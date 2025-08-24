import React from "react";
import { Gallery } from "@/components/ui/gallery";
import { useQuery } from "@tanstack/react-query";
import { GALLERY_IMAGES } from "@/lib/constants";

interface ColorSampleType {
  src: string;
  alt: string;
}

const ColorSamplesSection: React.FC = () => {
  const { data: colorSamples = [] as ColorSampleType[] } = useQuery<ColorSampleType[]>({
    queryKey: ["/api/color-samples"],
  });

  // Используем все фотографии из папки ОБРАЗЦЫ ФОТО с сервера
  const samples = colorSamples.length > 0 ? colorSamples : GALLERY_IMAGES;

  return (
    <section id="color-samples" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 font-montserrat">
          Примеры цветов
        </h2>
        <p className="text-lg text-center text-brand-dark mb-12 max-w-3xl mx-auto">
          Широкая палитра цветов и текстур для литьевых подоконников. 
          Выберите подходящий вариант для вашего интерьера из множества доступных образцов.
        </p>
        <div className="max-w-7xl mx-auto">
          <Gallery images={samples} />
        </div>
      </div>
    </section>
  );
};

export default ColorSamplesSection;