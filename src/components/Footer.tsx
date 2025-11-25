import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Training', href: '#training' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    'Electrical Design & Drafting',
    'Electrical Testing & Auditing',
    'Solar Power Systems',
    'Fire & Security Systems',
    'Project Management',
    'Training & Consultancy'
  ];

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              ELECSET <span className="text-yellow-500">NETWORK</span>
            </h3>
            <p className="text-gray-400 mb-6">
              Delivering Excellence in Electrical, MEP, Telecom & Construction Solutions
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center hover:bg-yellow-600 transition">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center hover:bg-yellow-600 transition">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center hover:bg-yellow-600 transition">
                <Linkedin size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center hover:bg-yellow-600 transition">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4 text-yellow-500">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-yellow-500 transition">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4 text-yellow-500">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <a href="#services" className="text-gray-400 hover:text-yellow-500 transition text-sm">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-4 text-yellow-500">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="text-yellow-500 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="text-gray-400">024 324 5198</p>
                  <p className="text-gray-400">026 190 7692</p>
                  <p className="text-gray-400">024 215 4511</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="text-yellow-500 flex-shrink-0 mt-1" size={20} />
                <p className="text-gray-400 break-all">elecsetnetwork@elecsetnetwork.com</p>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="text-yellow-500 flex-shrink-0 mt-1" size={20} />
                <p className="text-gray-400">Ghana & Nigeria</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-center md:text-left">
              © 2025 Elecset Network. All Rights Reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
              <span>Partners:</span>
              <a href="#" className="hover:text-yellow-500 transition">ITR Spain</a>
              <span>•</span>
              <a href="#" className="hover:text-yellow-500 transition">Bliss Innovations</a>
              <span>•</span>
              <a href="#" className="hover:text-yellow-500 transition">TANFON Solar</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
