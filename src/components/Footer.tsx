import { useEffect, useRef, useState } from 'react';
import { Instagram, Youtube, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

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

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <footer ref={footerRef} className="bg-white px-4 py-16 md:px-8 lg:px-16">
      <div
        className={`mx-auto max-w-7xl transition-all duration-700 ease-out ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
        }`}
      >
        <div className="mb-12 text-center">
          <h2 className="mb-8 font-serif text-6xl font-light tracking-wider md:text-8xl">
            Lara
          </h2>

          <div className="mb-8 flex items-center justify-center gap-8">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform duration-500 hover:scale-110"
            >
              <Instagram className="h-6 w-6 stroke-1" />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform duration-500 hover:scale-110"
            >
              <Youtube className="h-6 w-6 stroke-1" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform duration-500 hover:scale-110"
            >
              <Twitter className="h-6 w-6 stroke-1" />
            </a>
            <a
              href="mailto:contact@lara.com"
              className="transition-transform duration-500 hover:scale-110"
            >
              <Mail className="h-6 w-6 stroke-1" />
            </a>
          </div>

          <div className="mx-auto mb-8 h-px w-24 bg-black" />

          <p className="text-xs font-light tracking-widest text-gray-500">
            © 2024 LARA. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
