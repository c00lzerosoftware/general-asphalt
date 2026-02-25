import Link from 'next/link';
import { FaStar, FaCheckCircle, FaHardHat, FaUsers, FaAward } from 'react-icons/fa';

const basePath = process.env.NODE_ENV === 'production' ? '/general-asphalt' : '';

export default function Home() {
  const services = [
    {
      title: 'New Asphalt Paving',
      description: 'Professional installation of new asphalt driveways and parking lots',
      icon: '🛣️'
    },
    {
      title: 'Asphalt Overlays',
      description: 'Cost-effective solution to restore aging asphalt surfaces',
      icon: '📐'
    },
    {
      title: 'Driveway Repairs',
      description: 'Expert repairs for cracks, potholes, and surface damage',
      icon: '🔧'
    },
    {
      title: 'Hot Crack Fill',
      description: 'Professional crack sealing to prevent water damage',
      icon: '🌡️'
    },
    {
      title: 'Sealcoating',
      description: 'Protect and extend the life of your asphalt investment',
      icon: '🎨'
    },
    {
      title: 'Parking Lot Striping',
      description: 'ADA-compliant striping for commercial properties',
      icon: '🅿️'
    }
  ];

  const whyChooseUs = [
    '37 years of experience serving Denham Springs',
    'Family owned and operated',
    '5.0 star customer rating',
    'Licensed and insured',
    'Free estimates',
    'Commercial and residential projects',
    'Quality materials and workmanship',
    'Competitive pricing'
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-black via-primary-gray to-primary-black text-white py-20">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span className="bg-accent-orange text-white px-4 py-1 rounded-full text-sm font-bold">37 YEARS IN BUSINESS</span>
              <div className="flex items-center gap-1 text-yellow-400">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Denham Springs' Trusted Asphalt Paving Experts
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              Family-owned. Quality-driven. From driveways to parking lots.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={`${basePath}/quote`} className="btn-primary text-lg">
                Get Your Free Quote
              </Link>
              <Link href={`${basePath}/gallery`} className="btn-secondary text-lg">
                View Our Projects
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Asphalt Services</h2>
            <p className="text-xl text-gray-600">Professional paving solutions for every need</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link href={`${basePath}/services`} className="text-accent-orange font-semibold hover:underline">
                  Learn More →
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href={`${basePath}/services`} className="btn-primary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-primary-black text-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl mb-2">37</div>
              <div className="text-accent-orange font-semibold text-lg">Years Experience</div>
            </div>
            <div>
              <div className="flex justify-center text-yellow-400 text-3xl mb-2">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
              <div className="text-accent-orange font-semibold text-lg">5.0 Star Rating</div>
            </div>
            <div>
              <FaUsers className="text-5xl mx-auto mb-2 text-accent-orange" />
              <div className="text-white font-semibold text-lg">Family Owned</div>
            </div>
            <div>
              <FaAward className="text-5xl mx-auto mb-2 text-accent-orange" />
              <div className="text-white font-semibold text-lg">Licensed & Insured</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Why Choose General Asphalt?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {whyChooseUs.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <FaCheckCircle className="text-green-500 text-xl mt-1 flex-shrink-0" />
                  <span className="text-lg">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Serving Denham Springs & Surrounding Areas</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Proudly serving Denham Springs, Baton Rouge, Walker, Watson, and all of Livingston Parish with quality asphalt paving services.
          </p>
          <Link href={`${basePath}/contact`} className="btn-primary">
            Check Your Service Area
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-accent-orange to-orange-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Get your free, no-obligation quote today. Our experienced team is ready to help with your asphalt paving project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={`${basePath}/quote`} className="bg-white text-accent-orange hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition">
              Request Free Quote
            </Link>
            <a href="tel:2256679165" className="bg-primary-black hover:bg-gray-900 text-white font-bold py-4 px-8 rounded-lg text-lg transition">
              Call (225) 667-9165
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
