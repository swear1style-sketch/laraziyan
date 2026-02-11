import { useEffect, useRef, useState } from 'react';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-black px-4 py-24 text-white md:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div
            className={`transition-all duration-700 ease-out ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'
            }`}
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src="https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Lara Portrait"
                loading="lazy"
                className="h-full w-full object-cover grayscale"
              />
            </div>
          </div>

          <div
            className={`transition-all delay-200 duration-700 ease-out ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
            }`}
          >
            <h2 className="mb-8 font-serif text-5xl font-light tracking-wide md:text-6xl">
              About Lara
            </h2>

            <p className="mb-8 text-lg font-light leading-relaxed text-gray-300">
              Lara is a fashion model known for her presence, elegance, and cinematic
              expression. Her work blends editorial drama with runway precision, making her a
              prominent face for luxury fashion campaigns. She has collaborated with leading
              photographers, designers, and fashion houses, delivering striking visual stories
              with every frame.
            </p>

            <div className="space-y-4 border-t border-gray-700 pt-8">
              <div className="flex justify-between border-b border-gray-800 pb-4">
                <span className="text-sm tracking-widest text-gray-400">HEIGHT</span>
                <span className="font-light">5'9"</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-4">
                <span className="text-sm tracking-widest text-gray-400">EXPERIENCE</span>
                <span className="font-light">4+ Years</span>
              </div>
              <div className="flex justify-between pb-4">
                <span className="text-sm tracking-widest text-gray-400">FOCUS</span>
                <span className="font-light text-right">
                  Editorial, Runway, Commercial, Luxury Campaigns
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
