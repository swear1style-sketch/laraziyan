import { useEffect, useRef, useState } from 'react';

const portfolioImages = [
  {
    url: 'https://images.pexels.com/photos/1036622/pexels-photo-1036622.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Editorial',
  },
  {
    url: 'https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Runway',
  },
  {
    url: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Commercial',
  },
  {
    url: 'https://images.pexels.com/photos/1382731/pexels-photo-1382731.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Glamour',
  },
];

export default function PortfolioPreview() {
  const [visibleItems, setVisibleItems] = useState<boolean[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            portfolioImages.forEach((_, index) => {
              setTimeout(() => {
                setVisibleItems((prev) => {
                  const newVisible = [...prev];
                  newVisible[index] = true;
                  return newVisible;
                });
              }, index * 150);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="bg-white px-4 py-24 md:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-serif text-5xl font-light tracking-wide md:text-6xl">
            Portfolio
          </h2>
          <div className="mx-auto h-px w-24 bg-black" />
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {portfolioImages.map((item, index) => (
            <div
              key={index}
              className={`group transition-all duration-700 ease-out ${
                visibleItems[index]
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-12 opacity-0'
              }`}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                <img
                  src={item.url}
                  alt={item.category}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
              <p className="mt-4 text-center text-sm font-light tracking-[0.2em]">
                {item.category.toUpperCase()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
