import Link from 'next/link';
import { FaCheckCircle } from 'react-icons/fa';

const basePath = process.env.NODE_ENV === 'production' ? '/general-asphalt' : '';

export const metadata = {
  title: 'Asphalt Paving Services | General Asphalt Denham Springs',
  description: 'Professional asphalt services including paving, overlays, repairs, sealcoating, and striping in Denham Springs, LA.',
};

export default function Services() {
  const services = [
    {
      id: 'paving',
      title: 'New Asphalt Paving',
      description: 'Professional installation of new asphalt surfaces for driveways, parking lots, and roadways.',
      benefits: [
        'Durable, long-lasting asphalt surfaces',
        'Proper grading and drainage',
        'Quality base preparation',
        'Smooth, professional finish'
      ],
      process: 'Site preparation → Base installation → Grading → Asphalt application → Compaction → Finishing'
    },
    {
      id: 'overlays',
      title: 'Asphalt Overlays',
      description: 'Cost-effective solution to restore aging asphalt by applying a new layer over existing pavement.',
      benefits: [
        'More affordable than complete replacement',
        'Quick installation process',
        'Extends pavement life 8-15 years',
        'Improves appearance and functionality'
      ],
      process: 'Surface inspection → Crack repair → Cleaning → Tack coat → New asphalt layer → Compaction'
    },
    {
      id: 'repairs',
      title: 'Driveway & Parking Lot Repairs',
      description: 'Expert repair services for cracks, potholes, and deteriorated asphalt surfaces.',
      benefits: [
        'Prevents further damage',
        'Improves safety',
        'Extends surface life',
        'Cost-effective maintenance'
      ],
      process: 'Damage assessment → Cleaning → Pothole filling → Crack sealing → Surface leveling → Compaction'
    },
    {
      id: 'crack-fill',
      title: 'Hot Crack Fill',
      description: 'Professional crack sealing using hot rubberized asphalt to prevent water infiltration and damage.',
      benefits: [
        'Prevents water damage',
        'Stops crack expansion',
        'Flexible, weather-resistant seal',
        'Extends pavement life'
      ],
      process: 'Crack cleaning → Routing (if needed) → Heating sealant → Application → Cooling'
    },
    {
      id: 'sealcoating',
      title: 'Asphalt Sealcoating',
      description: 'Protective coating that shields asphalt from sun, water, and chemical damage while improving appearance.',
      benefits: [
        'Protects from UV and weather damage',
        'Prevents water penetration',
        'Restores rich black appearance',
        'Doubles pavement life'
      ],
      process: 'Surface cleaning → Crack filling → Edge work → Two coats of sealer → Curing time'
    },
    {
      id: 'striping',
      title: 'Parking Lot Striping',
      description: 'Professional line striping for parking lots, including ADA-compliant handicap spaces and directional markings.',
      benefits: [
        'ADA compliance',
        'Improved traffic flow',
        'Enhanced safety',
        'Professional appearance'
      ],
      process: 'Layout planning → Surface cleaning → Line marking → Stencil work → Symbol painting'
    }
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary-black to-primary-gray text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Asphalt Services</h1>
          <p className="text-xl text-gray-300">Comprehensive paving solutions for residential and commercial properties</p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-16">
        <div className="container-custom">
          <div className="space-y-16">
            {services.map((service, index) => (
              <div key={service.id} id={service.id} className={`${index % 2 === 1 ? 'bg-gray-50' : ''} p-8 rounded-lg`}>
                <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
                <p className="text-lg text-gray-700 mb-6">{service.description}</p>

                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold mb-4">Benefits</h3>
                    <ul className="space-y-2">
                      {service.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-4">Our Process</h3>
                    <p className="text-gray-700 leading-relaxed">{service.process}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-accent-orange text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Which Service Do You Need?</h2>
          <p className="text-xl mb-8">Not sure? We'll help you determine the best solution for your project.</p>
          <Link href={`${basePath}/quote`} className="bg-white text-accent-orange hover:bg-gray-100 font-bold py-4 px-8 rounded-lg text-lg transition">
            Get Free Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
