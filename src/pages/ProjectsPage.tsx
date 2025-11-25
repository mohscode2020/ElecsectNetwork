import { useState } from 'react';
import { Filter, MapPin, Calendar, ExternalLink } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: string;
  location: string;
  year: number;
  description: string;
  status: 'completed' | 'ongoing';
  images: string[];
}

const allProjects: Project[] = [
  {
    id: '1',
    title: 'Commercial MEP Installation',
    category: 'MEP Engineering',
    location: 'Accra, Ghana',
    year: 2024,
    description: 'Complete mechanical, electrical and plumbing systems installation for premium commercial complex.',
    status: 'completed',
    images: [
      'https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '2',
    title: 'Fiber Optic Network Deployment',
    category: 'Telecommunications',
    location: 'Lagos, Nigeria',
    year: 2024,
    description: 'High-speed fiber optic network infrastructure deployment across 50km service area.',
    status: 'completed',
    images: [
      'https://images.pexels.com/photos/2881229/pexels-photo-2881229.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '3',
    title: 'Solar Power Installation',
    category: 'Renewable Energy',
    location: 'Kumasi, Ghana',
    year: 2024,
    description: '500kW solar PV system installation providing sustainable energy solution.',
    status: 'completed',
    images: [
      'https://images.pexels.com/photos/433308/pexels-photo-433308.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '4',
    title: 'CCTV Security System',
    category: 'Security Systems',
    location: 'Abuja, Nigeria',
    year: 2024,
    description: 'Comprehensive CCTV surveillance and access control system installation.',
    status: 'completed',
    images: [
      'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '5',
    title: 'Electrical Testing & Commissioning',
    category: 'Electrical',
    location: 'Tema, Ghana',
    year: 2024,
    description: 'Complete electrical testing, auditing and commissioning services.',
    status: 'completed',
    images: [
      'https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '6',
    title: 'Industrial Building Construction',
    category: 'Construction',
    location: 'Port Harcourt, Nigeria',
    year: 2024,
    description: 'Full-scale industrial building construction with MEP integration.',
    status: 'ongoing',
    images: [
      'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '7',
    title: 'Smart Building Automation',
    category: 'Automation',
    location: 'Accra, Ghana',
    year: 2024,
    description: 'IoT-based building automation system for smart office complex.',
    status: 'ongoing',
    images: [
      'https://images.pexels.com/photos/3916606/pexels-photo-3916606.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  },
  {
    id: '8',
    title: 'Water Treatment Plant',
    category: 'Civil Engineering',
    location: 'Tema, Ghana',
    year: 2025,
    description: 'Advanced water treatment and distribution system for industrial park.',
    status: 'ongoing',
    images: [
      'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=800'
    ]
  }
];

const categories = ['All', ...Array.from(new Set(allProjects.map(p => p.category)))];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'completed' | 'ongoing'>('all');

  const filteredProjects = allProjects.filter(project => {
    const categoryMatch = selectedCategory === 'All' || project.category === selectedCategory;
    const statusMatch = selectedStatus === 'all' || project.status === selectedStatus;
    return categoryMatch && statusMatch;
  });

  const completedCount = filteredProjects.filter(p => p.status === 'completed').length;
  const ongoingCount = filteredProjects.filter(p => p.status === 'ongoing').length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            Our <span className="text-yellow-500">Projects</span>
          </h1>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our portfolio of successful engineering and construction projects across West Africa
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <div className="text-3xl font-bold text-yellow-500">{allProjects.length}</div>
            <div className="text-gray-600 font-semibold">Total Projects</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <div className="text-3xl font-bold text-green-500">{allProjects.filter(p => p.status === 'completed').length}</div>
            <div className="text-gray-600 font-semibold">Completed Projects</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
            <div className="text-3xl font-bold text-blue-500">{allProjects.filter(p => p.status === 'ongoing').length}</div>
            <div className="text-gray-600 font-semibold">Ongoing Projects</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Filter size={24} className="text-yellow-500" />
            <h3 className="text-2xl font-bold text-slate-900">Filter Projects</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-slate-900 mb-4">By Category</h4>
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full font-semibold transition-all ${
                      selectedCategory === category
                        ? 'bg-yellow-500 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-slate-900 mb-4">By Status</h4>
              <div className="flex flex-wrap gap-2">
                {(['all', 'completed', 'ongoing'] as const).map(status => (
                  <button
                    key={status}
                    onClick={() => setSelectedStatus(status)}
                    className={`px-4 py-2 rounded-full font-semibold transition-all capitalize ${
                      selectedStatus === status
                        ? 'bg-yellow-500 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredProjects.length > 0 && (
            <div className="mt-6 pt-6 border-t border-gray-200 text-sm text-gray-600">
              Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''} ({completedCount} completed, {ongoingCount} ongoing)
            </div>
          )}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map(project => (
              <div
                key={project.id}
                className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col"
              >
                <div className="relative h-48 overflow-hidden bg-gray-200">
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className={`absolute top-4 right-4 px-4 py-2 rounded-full text-white font-semibold text-sm ${
                    project.status === 'completed'
                      ? 'bg-green-500'
                      : 'bg-blue-500'
                  }`}>
                    {project.status === 'completed' ? 'Completed' : 'Ongoing'}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <span className="inline-block bg-yellow-500 text-white text-xs px-3 py-1 rounded-full font-semibold w-fit mb-3">
                    {project.category}
                  </span>

                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-yellow-500 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4 flex-1">{project.description}</p>

                  <div className="space-y-2 pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <MapPin size={16} className="text-yellow-500" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <Calendar size={16} className="text-yellow-500" />
                      <span>{project.year}</span>
                    </div>
                    {project.images.length > 1 && (
                      <div className="flex items-center gap-2 text-gray-600 text-sm">
                        <ExternalLink size={16} className="text-yellow-500" />
                        <span>{project.images.length} images in gallery</span>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => window.location.hash = '#gallery'}
                    className="mt-4 w-full bg-yellow-500 text-white py-2 rounded-lg font-semibold hover:bg-yellow-600 transition-colors"
                  >
                    View Gallery
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600">No projects match your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
