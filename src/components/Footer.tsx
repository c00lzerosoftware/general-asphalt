import Link from 'next/link';
import { FaPhone, FaMapMarkerAlt, FaClock, FaStar } from 'react-icons/fa';

const basePath = process.env.NODE_ENV === 'production' ? '/general-asphalt' : '';

export default function Footer() {
  return (
    <footer className="bg-primary-gray text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">General Asphalt</h3>
            <p className="text-gray-300 mb-4">
              Family owned & operated for 37 years. Quality asphalt paving services in Denham Springs and surrounding areas.
            </p>
            <div className="flex items-center gap-1 text-yellow-400">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              <span className="text-white ml-2">5.0 Rating</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link href={`${basePath}/services#paving`} className="hover:text-accent-orange transition">Asphalt Paving</Link></li>
              <li><Link href={`${basePath}/services#overlays`} className="hover:text-accent-orange transition">Asphalt Overlays</Link></li>
              <li><Link href={`${basePath}/services#repairs`} className="hover:text-accent-orange transition">Driveway Repairs</Link></li>
              <li><Link href={`${basePath}/services#sealcoating`} className="hover:text-accent-orange transition">Sealcoating</Link></li>
              <li><Link href={`${basePath}/services#striping`} className="hover:text-accent-orange transition">Parking Lot Striping</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-2">
                <FaPhone className="mt-1 flex-shrink-0" />
                <div>
                  <a href="tel:2256679165" className="hover:text-accent-orange transition block">(225) 667-9165</a>
                  <a href="tel:2254392765" className="hover:text-accent-orange transition block">(225) 439-2765</a>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <FaMapMarkerAlt className="mt-1 flex-shrink-0" />
                <span>11166 Tupelo St<br />Denham Springs, LA 70726</span>
              </li>
              <li className="flex items-start gap-2">
                <FaClock className="mt-1 flex-shrink-0" />
                <span>Mon-Fri: 7:00 AM - 5:00 PM<br />Sat-Sun: By appointment</span>
              </li>
            </ul>
          </div>

          {/* Call to Action */}
          <div>
            <h3 className="text-xl font-bold mb-4">Get Started</h3>
            <p className="text-gray-300 mb-4">
              Ready to improve your property with quality asphalt work?
            </p>
            <Link href={`${basePath}/quote`} className="btn-primary block text-center">
              Get Free Quote
            </Link>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} General Asphalt. All rights reserved. | 37 Years Serving Denham Springs, LA</p>
        </div>
      </div>
    </footer>
  );
}
