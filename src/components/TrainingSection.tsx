import { Book, Award, Users, Clock } from 'lucide-react';

export default function TrainingSection() {
  const courses = [
    {
      title: 'Fiber Optic Broadband Installation',
      duration: '4 Weeks',
      level: 'Intermediate',
      image: 'https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Building Electrical Wiring',
      duration: '6 Weeks',
      level: 'Beginner',
      image: 'https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Solar PV Installation',
      duration: '3 Weeks',
      level: 'Intermediate',
      image: 'https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'CCTV & Surveillance Systems',
      duration: '2 Weeks',
      level: 'Beginner',
      image: 'https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Smart Home Automation',
      duration: '3 Weeks',
      level: 'Advanced',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Basic Building Construction',
      duration: '8 Weeks',
      level: 'Beginner',
      image: 'https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const features = [
    {
      icon: <Book size={40} />,
      title: 'Hands-on Practice',
      description: 'Real equipment and project-based learning'
    },
    {
      icon: <Award size={40} />,
      title: 'Certification',
      description: 'Industry-recognized certificates upon completion'
    },
    {
      icon: <Users size={40} />,
      title: 'Small Classes',
      description: 'Maximum 15 students per session'
    },
    {
      icon: <Clock size={40} />,
      title: 'Flexible Schedule',
      description: 'Weekend and weekday classes available'
    }
  ];

  return (
    <section id="training" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Elecset <span className="text-yellow-500">Technical Academy</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We provide practical, industry-focused training that prepares participants for careers in Electrical Engineering, Fiber Optic Networking, Smart Home Automation, CCTV & Security Systems, Solar Installation, and Construction Technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl hover:shadow-lg transition-shadow"
            >
              <div className="text-yellow-500 flex justify-center mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <span className="bg-yellow-500 text-white text-sm px-3 py-1 rounded-full">
                    {course.level}
                  </span>
                  <span className="text-gray-600 text-sm font-semibold">{course.duration}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{course.title}</h3>
                <a
                  href="#contact"
                  className="block text-center bg-slate-900 text-white py-3 rounded-lg font-semibold hover:bg-slate-800 transition-colors"
                >
                  Enroll Now
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h3>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join hundreds of successful graduates who are now working professionals in the engineering and construction industry
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="bg-yellow-500 text-white px-10 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-600 transition-colors shadow-lg"
            >
              Register for a Course
            </a>
            <a
              href="#contact"
              className="bg-white text-slate-900 px-10 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Download Brochure
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
