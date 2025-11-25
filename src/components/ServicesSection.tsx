import { Pencil, TestTube, ClipboardCheck, Sun, Shield, GraduationCap } from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      icon: <Pencil size={48} />,
      title: 'Electrical Design & Drafting',
      description: 'We provide accurate and industry-standard electrical designs using AutoCAD Electrical. Our drawings include circuit layouts, load schedules, panel board designs, and "As-Built" updates. Every design meets regulatory codes and project specifications, ensuring safe and efficient installations.'
    },
    {
      icon: <TestTube size={48} />,
      title: 'Electrical Testing & Auditing',
      description: 'Our team conducts insulation testing, earth resistance measurements, polarity checks, fault detection, and full system diagnostics. We ensure your electrical installations meet international safety standards and operate at peak performance.'
    },
    {
      icon: <ClipboardCheck size={48} />,
      title: 'Project Management',
      description: 'We offer professional project supervision including BOQ review, material inspection, installation scheduling, site reporting, risk management, and quality control. Our effective coordination ensures projects are delivered on time and within budget.'
    },
    {
      icon: <Sun size={48} />,
      title: 'Solar Power Systems',
      description: 'We design and install high-performance solar PV systems for homes, businesses, and institutions. Our solutions maximize energy efficiency and reduce operational costs. Supported by global brands in China and Europe.'
    },
    {
      icon: <Shield size={48} />,
      title: 'Fire & Security Systems',
      description: 'We install CCTV surveillance, access control systems, fire alarm systems, and intruder alarms. Our modern security solutions protect lives, property, and critical assets with quick response capabilities.'
    },
    {
      icon: <GraduationCap size={48} />,
      title: 'Training & Consultancy',
      description: 'Our training programs equip individuals and organizations with hands-on skills in fiber broadband installation, smart home systems, electrical building systems, security installations, and building construction engineering.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our Key <span className="text-yellow-500">Services</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive engineering solutions tailored to meet your specific needs with excellence and precision
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-xl hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-white/20"
            >
              <div className="text-yellow-500 mb-6">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-300 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a
            href="#contact"
            className="inline-block bg-yellow-500 text-white px-10 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-600 transition-colors shadow-lg hover:shadow-xl"
          >
            Request a Custom Solution
          </a>
        </div>
      </div>
    </section>
  );
}
