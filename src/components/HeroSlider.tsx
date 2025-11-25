import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: 'ELECSET NETWORK',
    subtitle: 'Delivering excellence in Mechanical, Electrical & Plumbing (MEP) Engineering',
    highlight: '10+ Years of Experience | Certified by Ministry of Works',
    image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1920',
    buttons: [
      { text: 'Request a Quote', href: '#contact', primary: true },
      { text: 'WhatsApp Us', href: 'https://wa.me/233243245198', primary: false }
    ]
  },
  {
    id: 2,
    title: 'Telecommunication & Fiber Optic Networking',
    subtitle: 'Reliable high-speed network infrastructure for homes, offices & telecom companies.',
    highlight: 'Expert in Fiber Optic Installation, Testing & Termination',
    image: 'https://images.pexels.com/photos/1148820/pexels-photo-1148820.jpeg?auto=compress&cs=tinysrgb&w=1920',
    buttons: [
      { text: 'View Projects', href: '#projects', primary: true },
      { text: 'Contact an Engineer', href: '#contact', primary: false }
    ]
  },
  {
    id: 3,
    title: 'Solar Power & Renewable Energy',
    subtitle: 'Efficient, affordable and sustainable solar power systems for all industries.',
    highlight: 'Partnering with TANFON Solar & Europe\'s top brands',
    image: 'https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg?auto=compress&cs=tinysrgb&w=1920',
    buttons: [
      { text: 'Go Solar', href: '#services', primary: true },
      { text: 'Free Energy Assessment', href: '#contact', primary: false }
    ]
  },
  {
    id: 4,
    title: 'Fire & Security Systems',
    subtitle: 'Protect your home, business & assets with smart security & safety systems.',
    highlight: 'CCTV • Access Control • Fire Alarms • Intruder Systems',
    image: 'https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=1920',
    buttons: [
      { text: 'Explore Security Solutions', href: '#services', primary: true },
      { text: 'Talk to a Specialist', href: '#contact', primary: false }
    ]
  },
  {
    id: 5,
    title: 'Training & Capacity Building',
    subtitle: 'Building the next generation of engineers & technicians.',
    highlight: 'Telecom • Fiber Optic • Electrical • Construction Training',
    image: 'https://images.pexels.com/photos/5905857/pexels-photo-5905857.jpeg?auto=compress&cs=tinysrgb&w=1920',
    buttons: [
      { text: 'Register for a Course', href: '#training', primary: true },
      { text: 'Download Course Brochure', href: '#contact', primary: false }
    ]
  }
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev + 1) % slides.length);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[currentSlide];

  return (
    <div className="relative h-screen">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={slide.image}
          alt={slide.title}
          className="w-full h-full object-cover transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/60"></div>
      </div>

      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="text-white max-w-3xl">
          <div className="space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              {slide.title}
            </h1>
            <p className="text-xl md:text-2xl text-gray-200">
              {slide.subtitle}
            </p>
            <div className="inline-block bg-yellow-500 text-white px-6 py-3 rounded-lg font-semibold">
              {slide.highlight}
            </div>
            <div className="flex flex-wrap gap-4 pt-4">
              {slide.buttons.map((button, index) => (
                <a
                  key={index}
                  href={button.href}
                  className={`px-8 py-4 rounded-lg font-semibold transition-all duration-200 ${
                    button.primary
                      ? 'bg-yellow-500 text-white hover:bg-yellow-600 shadow-lg hover:shadow-xl'
                      : 'bg-white text-slate-900 hover:bg-gray-100 shadow-lg hover:shadow-xl'
                  }`}
                >
                  {button.text}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full backdrop-blur-sm transition"
      >
        <ChevronLeft size={32} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full backdrop-blur-sm transition"
      >
        <ChevronRight size={32} />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              currentSlide === index
                ? 'bg-yellow-500 w-12 h-3'
                : 'bg-white/50 w-3 h-3 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
