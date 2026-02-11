import { useEffect, useRef, useState } from 'react';
import { Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
  });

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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      ref={sectionRef}
      className="bg-black px-4 py-24 text-white md:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-4xl">
        <div
          className={`transition-all duration-700 ease-out ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
          }`}
        >
          <div className="mb-16 text-center">
            <h2 className="mb-4 font-serif text-5xl font-light tracking-wide md:text-6xl">
              Book Lara
            </h2>
            <div className="mx-auto mb-6 h-px w-24 bg-white" />
            <p className="text-lg font-light text-gray-400">
              For campaigns, editorials, shows, and collaborations.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="NAME"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border-b border-gray-700 bg-transparent px-0 py-3 text-sm tracking-wider placeholder:text-gray-600 focus:border-white focus:outline-none"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="EMAIL"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border-b border-gray-700 bg-transparent px-0 py-3 text-sm tracking-wider placeholder:text-gray-600 focus:border-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="PHONE"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border-b border-gray-700 bg-transparent px-0 py-3 text-sm tracking-wider placeholder:text-gray-600 focus:border-white focus:outline-none"
                />
              </div>
              <div>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  required
                  className="w-full border-b border-gray-700 bg-transparent px-0 py-3 text-sm tracking-wider text-gray-400 focus:border-white focus:text-white focus:outline-none"
                >
                  <option value="" disabled>
                    PROJECT TYPE
                  </option>
                  <option value="editorial">Editorial</option>
                  <option value="runway">Runway</option>
                  <option value="commercial">Commercial</option>
                  <option value="beauty">Beauty Campaign</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <textarea
                name="message"
                placeholder="MESSAGE"
                value={formData.message}
                onChange={handleChange}
                required
                rows={6}
                className="w-full border-b border-gray-700 bg-transparent px-0 py-3 text-sm tracking-wider placeholder:text-gray-600 focus:border-white focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-4 pt-8 sm:flex-row">
              <button
                type="submit"
                className="group flex items-center justify-center gap-2 border border-white px-8 py-4 text-sm tracking-widest transition-all duration-500 hover:bg-white hover:text-black"
              >
                <Send className="h-4 w-4" />
                SEND INQUIRY
              </button>
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center gap-2 border border-white bg-white px-8 py-4 text-sm tracking-widest text-black transition-all duration-500 hover:bg-transparent hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WHATSAPP LARA
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
