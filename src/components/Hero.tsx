import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100);
  }, []);

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <div className="absolute inset-0">
        <img
          src="/5wIvSqSGS4PFnHVhoL-ur9rzFZFgGVn9vdSBN70jjnyW0KaeAhjm20wbfcTHJCa6R7vzfnbXvZ3QLCl71Twj_FUX4oVJHsi3wK4KYiEHL3E.jpeg"
          alt="Lara"
          className={`h-full w-full object-cover grayscale transition-transform duration-[3000ms] ${
            isVisible ? 'scale-105' : 'scale-100'
          }`}
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 grain-overlay" />
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-white">
        <div
          className={`transition-all duration-700 ease-out ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <h1 className="mb-4 font-serif text-7xl font-light tracking-wider md:text-9xl">
            Lara
          </h1>
        </div>

        <div
          className={`transition-all delay-300 duration-700 ease-out ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="mb-12 text-center text-sm font-light tracking-[0.3em] md:text-base">
            FASHION MODEL • EDITORIAL • RUNWAY • COMMERCIAL
          </p>
        </div>

        <button
          onClick={scrollToPortfolio}
          className={`group border border-white px-8 py-3 text-sm font-light tracking-widest transition-all delay-500 duration-700 ease-out hover:bg-white hover:text-black ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          VIEW PORTFOLIO
        </button>

        <div
          className={`absolute bottom-8 animate-bounce transition-opacity delay-700 duration-700 ${
            isVisible ? 'opacity-50' : 'opacity-0'
          }`}
        >
          <ChevronDown className="h-8 w-8" />
        </div>
      </div>
    </section>
  );
}
