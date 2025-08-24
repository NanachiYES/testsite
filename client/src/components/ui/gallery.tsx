import * as React from "react";
import { cn } from "@/lib/utils";

export interface GalleryProps extends React.HTMLAttributes<HTMLDivElement> {
  images: { src: string; alt: string }[];
  imageSizes?: string;
}

const Gallery = React.forwardRef<HTMLDivElement, GalleryProps>(
  ({ className, images, imageSizes = "48", ...props }, ref) => {
    const [selectedImage, setSelectedImage] = React.useState<number | null>(null);

    const closeModal = () => {
      setSelectedImage(null);
    };

    return (
      <div
        ref={ref}
        className={cn("grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6", className)}
        {...props}
      >
        {images.map((image, index) => (
          <div
            key={index}
            className="gallery-item overflow-hidden rounded-lg shadow-md hover:shadow-xl transition duration-300 cursor-pointer group bg-white"
            onClick={() => setSelectedImage(index)}
          >
            <div className="relative aspect-square overflow-hidden">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white text-sm font-medium">{image.alt}</p>
              </div>
            </div>
          </div>
        ))}

        {selectedImage !== null && (
          <div
            className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <div 
              className="relative max-w-4xl max-h-[90vh] w-full" 
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-2 right-2 bg-white rounded-full p-2 shadow-lg z-10"
                onClick={closeModal}
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
              <div className="overflow-hidden rounded-lg bg-white p-1">
                <img
                  src={images[selectedImage].src}
                  alt={images[selectedImage].alt}
                  className="max-h-[85vh] max-w-full mx-auto rounded-lg shadow-inner"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
);

Gallery.displayName = "Gallery";

export { Gallery };
