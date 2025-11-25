export default function PartnersSection() {
  const partners = [
    {
      name: 'ITR Spain',
      description: 'European Engineering Excellence',
      logo: '/public/photovoltac.png'
    },
    {
      name: 'Bliss Innovations',
      description: 'Ghana Technology Leader',
      logo: '/public/bill.png'
    },
    {
      name: 'TANFON Solar',
      description: 'China Solar Power Systems',
      logo: '/public/tanfon_solar.png'
    }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Our Trusted <span className="text-yellow-500">Partners</span>
          </h2>
          <div className="w-24 h-1 bg-yellow-500 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600">
            Collaborating with industry leaders to deliver world-class solutions
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center"
            >
              <div className="mb-4 flex justify-center">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-20 object-contain"
                />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{partner.name}</h3>
              <p className="text-gray-600">{partner.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
