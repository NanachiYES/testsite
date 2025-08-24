import React from "react";
import { Gallery } from "@/components/ui/gallery";
import { useQuery } from "@tanstack/react-query";
import { GALLERY_IMAGES } from "@/lib/constants";
import { type GalleryImage } from "@shared/schema";

interface GalleryImageType {
  src: string;
  alt: string;
}

const GallerySection: React.FC = () => {
  const { data: galleryImages = [] as GalleryImageType[] } = useQuery<GalleryImageType[]>({
    queryKey: ["/api/gallery"],
  });

  // Используем все фотографии из папки ОБРАЗЦЫ ФОТО с сервера
  const images = galleryImages.length > 0 ? galleryImages : GALLERY_IMAGES;

  return (
    <section id="gallery" className="py-24 bg-brand-gray">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 font-montserrat">
          Галерея наших работ
        </h2>
        <div className="max-w-7xl mx-auto">
          <Gallery images={images} />
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
