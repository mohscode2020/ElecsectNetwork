import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryItem {
  id: string;
  projectTitle: string;
  category: string;
  url: string;
  alt: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: '1',
    projectTitle: 'Commercial MEP Installation',
    category: 'MEP Engineering',
    url: 'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Commercial building MEP installation'
  },
  {
    id: '2',
    projectTitle: 'Commercial MEP Installation',
    category: 'MEP Engineering',
    url: 'https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Construction site electrical work'
  },
  {
    id: '3',
    projectTitle: 'Fiber Optic Network Deployment',
    category: 'Telecommunications',
    url: 'https://images.pexels.com/photos/2881229/pexels-photo-2881229.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Fiber optic network installation'
  },
  {
    id: '4',
    projectTitle: 'Fiber Optic Network Deployment',
    category: 'Telecommunications',
    url: 'https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Network infrastructure cables'
  },
  {
    id: '5',
    projectTitle: 'Solar Power Installation',
    category: 'Renewable Energy',
    url: 'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Solar panel installation'
  },
  {
    id: '6',
    projectTitle: 'Solar Power Installation',
    category: 'Renewable Energy',
    url: 'https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Solar power system'
  },
  {
    id: '7',
    projectTitle: 'CCTV Security System',
    category: 'Security Systems',
    url: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'CCTV camera installation'
  },
  {
    id: '8',
    projectTitle: 'Industrial Building Construction',
    category: 'Construction',
    url: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Industrial building construction'
  },
  {
    id: '9',
    projectTitle: 'Smart Building Automation',
    category: 'Automation',
    url: 'https://images.pexels.com/photos/3916606/pexels-photo-3916606.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Smart building control system'
  },
  {
    id: '10',
    projectTitle: 'Water Treatment Plant',
    category: 'Civil Engineering',
    url: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Water treatment infrastructure'
  },
  {
    id: '11',
    projectTitle: 'Commercial MEP Installation',
    category: 'MEP Engineering',
    url: 'https://images.pexels.com/photos/3862627/pexels-photo-3862627.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Electrical panel installation'
  },
  {
    id: '12',
    projectTitle: 'Solar Power Installation',
    category: 'Renewable Energy',
    url: 'https://images.pexels.com/photos/2552661/pexels-photo-2552661.jpeg?auto=compress&cs=tinysrgb&w=1200',
    alt: 'Renewable energy installation'
  }
];

const categories = ['All', ...Array.from(new Set(galleryItems.map(item => item.category)))];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredItems = galleryItems.filter(
    item => selectedCategory === 'All' || item.category === selectedCategory
  );

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const goToPrevious = () => {
    setCurrentIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  const goToNext = () => {
    setCurrentIndex(prev => (prev + 1) % filteredItems.length);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            Project <span className="text-yellow-500">Gallery</span>
          </h1>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Browse through our complete collection of project images and installations
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-slate-900 mb-6">Filter by Category</h3>
          <div className="flex flex-wrap gap-3">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setCurrentIndex(0);
                }}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-yellow-500 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-600 mt-6">
            Showing {filteredItems.length} image{filteredItems.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer h-64"
              onClick={() => openLightbox(index)}
            >
              <img
                src={item.url}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end p-4">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300 text-white w-full">
                  <div className="text-sm font-semibold text-yellow-400 mb-1">{item.category}</div>
                  <div className="text-lg font-bold">{item.projectTitle}</div>
                </div>
              </div>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white rounded-full p-3">
                  <svg className="w-8 h-8 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-gray-600">No images found in this category</p>
          </div>
        )}
      </div>

      {lightboxOpen && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-8 right-8 text-white hover:text-yellow-500 transition-colors z-10"
          >
            <X size={40} />
          </button>

          <button
            onClick={goToPrevious}
            className="absolute left-8 top-1/2 -translate-y-1/2 text-white hover:text-yellow-500 transition-colors"
          >
            <ChevronLeft size={40} />
          </button>

          <div className="max-w-4xl max-h-[80vh] flex flex-col">
            <img
              src={filteredItems[currentIndex].url}
              alt={filteredItems[currentIndex].alt}
              className="w-full h-full object-contain"
            />
            <div className="bg-black/80 text-white p-6 text-center">
              <div className="text-yellow-400 font-semibold mb-2">
                {filteredItems[currentIndex].category}
              </div>
              <div className="text-xl font-bold mb-4">
                {filteredItems[currentIndex].projectTitle}
              </div>
              <div className="text-gray-400 text-sm">
                Image {currentIndex + 1} of {filteredItems.length}
              </div>
            </div>
          </div>

          <button
            onClick={goToNext}
            className="absolute right-8 top-1/2 -translate-y-1/2 text-white hover:text-yellow-500 transition-colors"
          >
            <ChevronRight size={40} />
          </button>
        </div>
      )}
    </div>
  );
}
