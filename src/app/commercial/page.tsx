import Link from 'next/link';

const basePath = process.env.NODE_ENV === 'production' ? '/general-asphalt' : '';

export const metadata = {
  title: 'Commercial Asphalt Services | General Asphalt',
  description: 'Professional commercial asphalt paving for parking lots, business complexes, and large-scale projects.',
};

export default function Commercial() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary-black to-primary-gray text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Commercial Asphalt Services</h1>
          <p className="text-xl text-gray-300">Professional paving for businesses and property managers</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Commercial Services</h2>
              <ul className="space-y-4 text-lg">
                <li>✓ Parking lot design and installation</li>
                <li>✓ ADA-compliant striping and marking</li>
                <li>✓ Commercial property paving</li>
                <li>✓ Large-scale overlay projects</li>
                <li>✓ Maintenance programs</li>
                <li>✓ Emergency repair services</li>
              </ul>
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-6">Why Choose Us for Commercial Work</h2>
              <ul className="space-y-4 text-lg">
                <li>✓ 37 years of commercial experience</li>
                <li>✓ Fully licensed and insured</li>
                <li>✓ Flexible scheduling (nights/weekends)</li>
                <li>✓ Detailed project quotes</li>
                <li>✓ Professional project management</li>
                <li>✓ Quality materials and workmanship</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 bg-gray-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Request a Commercial Bid</h3>
            <p className="text-lg mb-6">
              Contact us for a detailed proposal for your commercial asphalt project. We provide comprehensive quotes with timeline and material specifications.
            </p>
            <Link href={`${basePath}/quote`} className="btn-primary">
              Request Commercial Bid
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
