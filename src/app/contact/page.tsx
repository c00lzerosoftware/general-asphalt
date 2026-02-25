import { FaPhone, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

export const metadata = {
  title: 'Contact Us | General Asphalt',
  description: 'Contact General Asphalt for asphalt paving services in Denham Springs, LA. Call (225) 667-9165 or (225) 439-2765.',
};

export default function Contact() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary-black to-primary-gray text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-gray-300">Get in touch for a free estimate</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-8">Get in Touch</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <FaPhone className="text-accent-orange text-2xl mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-2">Phone</h3>
                    <a href="tel:2256679165" className="text-xl text-accent-orange hover:underline block">
                      (225) 667-9165
                    </a>
                    <a href="tel:2254392765" className="text-xl text-accent-orange hover:underline block">
                      (225) 439-2765
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FaMapMarkerAlt className="text-accent-orange text-2xl mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-2">Address</h3>
                    <p className="text-lg">
                      11166 Tupelo St<br />
                      Denham Springs, LA 70726
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FaClock className="text-accent-orange text-2xl mt-1" />
                  <div>
                    <h3 className="font-bold text-lg mb-2">Business Hours</h3>
                    <p className="text-lg">
                      Monday - Friday: 7:00 AM - 5:00 PM<br />
                      Saturday - Sunday: By appointment
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-accent-orange text-white rounded-lg">
                <h3 className="text-xl font-bold mb-2">24-Hour Response Guarantee</h3>
                <p>We respond to all quote requests within 24 hours!</p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-8">Service Area</h2>
              <p className="text-lg mb-4">
                We proudly serve the following areas in Louisiana:
              </p>
              <ul className="grid grid-cols-2 gap-2 text-lg">
                <li>✓ Denham Springs</li>
                <li>✓ Baton Rouge</li>
                <li>✓ Walker</li>
                <li>✓ Watson</li>
                <li>✓ Livingston Parish</li>
                <li>✓ East Baton Rouge Parish</li>
                <li>✓ Surrounding areas</li>
              </ul>

              <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                <h3 className="text-xl font-bold mb-4">Not sure if we service your area?</h3>
                <p className="mb-4">Give us a call! We're happy to discuss your project location.</p>
                <a href="tel:2256679165" className="btn-primary">
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
