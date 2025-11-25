import { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will contact you shortly.');
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: <Phone size={28} />,
      title: 'Phone Numbers',
      details: ['024 324 5198', '026 190 7692', '024 215 4511']
    },
    {
      icon: <Mail size={28} />,
      title: 'Email Address',
      details: ['elecsetnetwork@elecsetnetwork.com']
    },
    {
      icon: <MapPin size={28} />,
      title: 'Location',
      details: ['Ghana & Nigeria', 'Accra | Lagos']
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="text-yellow-500">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to start your project? Contact us today for a free consultation and quote
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm p-8 rounded-xl hover:bg-white/20 transition-all duration-300 border border-white/20"
            >
              <div className="text-yellow-500 mb-4">{info.icon}</div>
              <h3 className="text-xl font-bold mb-3">{info.title}</h3>
              {info.details.map((detail, idx) => (
                <p key={idx} className="text-gray-300">{detail}</p>
              ))}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 bg-gradient-to-br from-yellow-500 to-orange-500 text-white">
              <h3 className="text-3xl font-bold mb-6">Let's Build Something Great Together</h3>
              <p className="text-lg mb-8">
                Whether you need electrical installations, solar systems, security solutions, or technical training, we're here to help.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="font-semibold">Call Us Now</p>
                    <p className="text-sm">024 324 5198</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="font-semibold">Email Us</p>
                    <p className="text-sm">elecsetnetwork@elecsetnetwork.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-slate-900 font-semibold mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 outline-none transition text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-slate-900 font-semibold mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 outline-none transition text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-slate-900 font-semibold mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 outline-none transition text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-slate-900 font-semibold mb-2">Service Needed</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 outline-none transition text-slate-900"
                  >
                    <option value="">Select a service</option>
                    <option value="electrical">Electrical Engineering</option>
                    <option value="telecom">Telecommunications</option>
                    <option value="solar">Solar Power Systems</option>
                    <option value="security">Fire & Security Systems</option>
                    <option value="construction">Construction</option>
                    <option value="training">Training & Consultancy</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-900 font-semibold mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200 outline-none transition text-slate-900"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-yellow-500 text-white py-4 rounded-lg font-semibold text-lg hover:bg-yellow-600 transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                >
                  <Send size={20} />
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center mb-16">
          <a
            href="https://wa.me/233243245198"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-green-500 text-white px-10 py-4 rounded-lg font-semibold text-lg hover:bg-green-600 transition-colors shadow-lg hover:shadow-xl"
          >
            WhatsApp Us Now
          </a>
        </div>

        <div className="rounded-2xl overflow-hidden shadow-2xl">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3969.8315466266054!2d-0.1584920268884459!3d5.737383531802986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9d14d25c7bf3%3A0x5f9d159ade9ba52f!2sAdenta%20-%20Dodowa%20Rd%2C%20Ghana!5e0!3m2!1sen!2sae!4v1763834342656!5m2!1sen!2sae"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
