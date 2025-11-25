import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ProjectCarouselItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

const featuredProjects: ProjectCarouselItem[] = [
  {
    id: '1',
    title: 'Commercial MEP Installation',
    category: 'MEP Engineering',
    image: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '2',
    title: 'Fiber Optic Network Deployment',
    category: 'Telecommunications',
    image: 'https://images.pexels.com/photos/2881229/pexels-photo-2881229.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '3',
    title: 'Solar Power Installation',
    category: 'Renewable Energy',
    image: 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '4',
    title: 'CCTV Security System',
    category: 'Security Systems',
    image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '5',
    title: 'Electrical Testing & Commissioning',
    category: 'Electrical',
    image: 'https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: '6',
    title: 'Industrial Building Construction',
    category: 'Construction',
    image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

export default function FeaturedProjectsCarousel() {
  const [startIndex, setStartIndex] = useState(0);
  const itemsPerView = 3;

  const visibleProjects = featuredProjects.slice(startIndex, startIndex + itemsPerView);
  const hasNext = startIndex + itemsPerView < featuredProjects.length;
  const hasPrev = startIndex > 0;

  const nextSlide = () => {
    if (hasNext) setStartIndex(startIndex + 1);
  };

  const prevSlide = () => {
    if (hasPrev) setStartIndex(startIndex - 1);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Featured <span className="text-yellow-500">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our latest and most impactful engineering and construction projects
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleProjects.map((project) => (
              <div
                key={project.id}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-video overflow-hidden bg-gray-200">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6 group-hover:bg-gradient-to-t group-hover:from-black/90 transition-all duration-300">
                  <span className="inline-block bg-yellow-500 text-white text-xs px-3 py-1 rounded-full font-semibold w-fit mb-3">
                    {project.category}
                  </span>
                  <h3 className="text-white text-lg font-bold group-hover:text-yellow-400 transition-colors">
                    {project.title}
                  </h3>
                </div>

                <div className="absolute inset-0 bg-yellow-500/0 group-hover:bg-yellow-500/5 transition-colors duration-300"></div>
              </div>
            ))}
          </div>

          {(hasPrev || hasNext) && (
            <>
              <button
                onClick={prevSlide}
                disabled={!hasPrev}
                className={`absolute -left-6 top-1/2 -translate-y-1/2 z-10 transition-all duration-300 ${
                  hasPrev
                    ? 'opacity-100 hover:scale-110 cursor-pointer'
                    : 'opacity-30 cursor-not-allowed'
                }`}
              >
                <div className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-400 text-white p-3 rounded-full shadow-lg">
                  <ChevronLeft size={24} />
                </div>
              </button>

              <button
                onClick={nextSlide}
                disabled={!hasNext}
                className={`absolute -right-6 top-1/2 -translate-y-1/2 z-10 transition-all duration-300 ${
                  hasNext
                    ? 'opacity-100 hover:scale-110 cursor-pointer'
                    : 'opacity-30 cursor-not-allowed'
                }`}
              >
                <div className="bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-400 text-white p-3 rounded-full shadow-lg">
                  <ChevronRight size={24} />
                </div>
              </button>
            </>
          )}
        </div>

        <div className="text-center mt-16">
          <a
            href="#projects"
            className="inline-block bg-yellow-500 text-white px-12 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-600 transition-colors shadow-lg hover:shadow-xl"
          >
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
}
