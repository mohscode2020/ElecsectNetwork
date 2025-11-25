import { Award, Users, Wrench, CheckCircle } from 'lucide-react';

export default function AboutSection() {
  const features = [
    {
      icon: <Award size={40} />,
      title: 'Certified MEP & Construction Company',
      description: 'Officially registered and certified by Ministry of Works'
    },
    {
      icon: <Users size={40} />,
      title: 'Over a Decade of Experience',
      description: '10+ years delivering high-quality engineering solutions'
    },
    {
      icon: <Wrench size={40} />,
      title: 'Modern Tools & Technology',
      description: 'Advanced engineering equipment and latest methodologies'
    },
    {
      icon: <CheckCircle size={40} />,
      title: 'Reliable Project Delivery',
      description: 'On-time completion with unmatched quality standards'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            About <span className="text-yellow-500">Elecset Network</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Elecset Network is a professional MEP, Telecommunication, Electrical Engineering, Solar, and Construction company with over 10 years of experience delivering high-quality engineering solutions across Ghana and Nigeria. We specialize in electrical installations, networking, solar systems, project management, security systems, and industry-focused technical training.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-50 to-gray-100 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="text-yellow-500 mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="/public/rooftop.jpeg"
              alt="Engineering Excellence"
              className="rounded-2xl shadow-2xl"
            />
          </div>
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-slate-900">
              Why Choose Elecset Network?
            </h3>
            <div className="space-y-4">
              {[
                'Certified MEP & Construction Company',
                'Over a decade of technical experience',
                'Modern tools & advanced engineering technology',
                'Highly trained engineers & technicians',
                'Reliable project delivery',
                'Excellent customer relationship management',
                'Strong industry partnerships (ITR Spain, Bliss Innovations, TANFON Solar China)'
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="text-yellow-500 flex-shrink-0 mt-1" size={24} />
                  <p className="text-gray-700 text-lg">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
