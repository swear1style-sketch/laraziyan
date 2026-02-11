import { useEffect, useRef, useState } from 'react';
import { Award, Camera, Users, Sparkles } from 'lucide-react';

const highlights = [
  {
    icon: Award,
    title: 'Luxury Fashion Shows',
    description: 'Walked for multiple luxury fashion shows',
  },
  {
    icon: Camera,
    title: 'Editorial Campaigns',
    description: 'Featured in editorial campaigns',
  },
  {
    icon: Users,
    title: 'Premium Brands',
    description: 'Worked with premium clothing brands',
  },
  {
    icon: Sparkles,
    title: 'Commercial & Beauty',
    description: 'Experienced in commercial shoots & beauty ads',
  },
];

export default function Highlights() {
  const [visibleItems, setVisibleItems] = useState<boolean[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            highlights.forEach((_, index) => {
              setTimeout(() => {
                setVisibleItems((prev) => {
                  const newVisible = [...prev];
                  newVisible[index] = true;
                  return newVisible;
                });
              }, index * 200);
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
    <section ref={sectionRef} className="bg-white px-4 py-24 md:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-serif text-5xl font-light tracking-wide md:text-6xl">
            Highlights
          </h2>
          <div className="mx-auto h-px w-24 bg-black" />
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, index) => (
            <div
              key={index}
              className={`text-center transition-all duration-700 ease-out ${
                visibleItems[index]
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-12 opacity-0'
              }`}
            >
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center border border-black">
                <item.icon className="h-8 w-8 stroke-1" />
              </div>
              <h3 className="mb-3 text-xl font-light tracking-wide">{item.title}</h3>
              <p className="text-sm font-light leading-relaxed text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
