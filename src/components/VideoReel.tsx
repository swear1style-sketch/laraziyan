import { useEffect, useRef, useState } from 'react';
import { Play, X } from 'lucide-react';

export default function VideoReel() {
  const [isVisible, setIsVisible] = useState(false);
  const [showModal, setShowModal] = useState(false);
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

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [showModal]);

  return (
    <>
      <section ref={sectionRef} className="bg-black px-4 py-24 md:px-8 lg:px-16">
        <div className="mx-auto max-w-5xl">
          <div
            className={`transition-all duration-700 ease-out ${
              isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
            }`}
          >
            <div className="mb-12 text-center text-white">
              <h2 className="mb-4 font-serif text-5xl font-light tracking-wide md:text-6xl">
                Video Reel
              </h2>
              <div className="mx-auto h-px w-24 bg-white" />
            </div>

            <button
              onClick={() => setShowModal(true)}
              className="group relative aspect-video w-full overflow-hidden bg-gray-900"
            >
              <img
                src="https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Video Thumbnail"
                className="h-full w-full object-cover grayscale transition-transform duration-500 ease-out group-hover:scale-95"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 transition-all duration-500 group-hover:bg-black/60">
                <div className="flex flex-col items-center gap-4">
                  <div className="flex h-20 w-20 items-center justify-center border-2 border-white transition-transform duration-500 group-hover:scale-110">
                    <Play className="h-8 w-8 fill-white text-white" />
                  </div>
                  <span className="text-sm font-light tracking-[0.3em] text-white">
                    PLAY REEL
                  </span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </section>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 animate-fadeIn">
          <button
            onClick={() => setShowModal(false)}
            className="absolute right-8 top-8 text-white transition-transform hover:scale-110"
          >
            <X className="h-8 w-8" />
          </button>

          <div className="w-full max-w-5xl">
            <div className="aspect-video w-full bg-black">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Video Reel"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
