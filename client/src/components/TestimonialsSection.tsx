import React from "react";
import { Star } from "lucide-react";

const testimonialsData = [
  {
    id: 1,
    text: "Заказывали подоконники в новую квартиру. Качество идеальное, установили быстро и аккуратно. Очень довольны результатом!",
    author: "Елена С.",
    location: "Тюмень",
    rating: 5,
  },
  {
    id: 2,
    text: "Столешница для ванной комнаты с интегрированной раковиной выглядит просто потрясающе. Качество материала на высоте, никаких пятен даже после года использования.",
    author: "Александр К.",
    location: "Тюмень",
    rating: 5,
  },
  {
    id: 3,
    text: "Заказывали кухонную столешницу. Сделали все точно в срок, помогли с выбором цвета. Уже 3 года пользуемся - выглядит как новая. Рекомендую!",
    author: "Ирина и Дмитрий М.",
    location: "Тюмень",
    rating: 4.5,
  },
];

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex text-yellow-400">
      {[...Array(5)].map((_, i) => (
        <span key={i}>
          {i < Math.floor(rating) ? (
            <Star className="fill-current" size={18} />
          ) : i < rating ? (
            <div className="relative">
              <Star className="text-gray-300" size={18} />
              <div className="absolute top-0 overflow-hidden" style={{ width: `${(rating - Math.floor(rating)) * 100}%` }}>
                <Star className="fill-current" size={18} />
              </div>
            </div>
          ) : (
            <Star className="text-gray-300" size={18} />
          )}
        </span>
      ))}
    </div>
  );
};

const TestimonialCard: React.FC<{
  text: string;
  author: string;
  location: string;
  rating: number;
}> = ({ text, author, location, rating }) => (
  <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
    <div className="flex items-center mb-4">
      <StarRating rating={rating} />
    </div>
    <p className="text-gray-600 mb-4">"{text}"</p>
    <div className="flex items-center">
      <div className="mr-4 w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-gray-600">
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
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>
      </div>
      <div>
        <h4 className="font-bold">{author}</h4>
        <p className="text-sm text-gray-500">{location}</p>
      </div>
    </div>
  </div>
);

const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 font-montserrat">
          Отзывы наших клиентов
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              text={testimonial.text}
              author={testimonial.author}
              location={testimonial.location}
              rating={testimonial.rating}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
