import { FaStar } from 'react-icons/fa';

export const metadata = {
  title: 'About Us | General Asphalt',
  description: '37 years of family-owned asphalt paving excellence in Denham Springs, Louisiana.',
};

export default function About() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary-black to-primary-gray text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About General Asphalt</h1>
          <p className="text-xl text-gray-300">37 years of quality asphalt paving in Denham Springs</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-custom max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <p className="text-lg text-gray-700 mb-6">
              For 37 years, General Asphalt has been the trusted name in asphalt paving throughout Denham Springs and Livingston Parish. As a family-owned and operated business, we take pride in delivering quality workmanship and outstanding customer service on every project.
            </p>

            <h2 className="text-3xl font-bold mb-6 mt-12">Why Experience Matters</h2>
            <p className="text-lg text-gray-700 mb-6">
              With nearly four decades in the asphalt industry, we've seen it all. We understand Louisiana's unique climate challenges and soil conditions. Our experience ensures proper installation techniques, quality materials, and long-lasting results.
            </p>

            <div className="bg-accent-orange text-white p-8 rounded-lg my-8 text-center">
              <div className="flex justify-center gap-1 text-yellow-300 text-3xl mb-4">
                <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
              </div>
              <h3 className="text-2xl font-bold mb-2">5.0 Star Rating</h3>
              <p className="text-lg">Our customers trust us to deliver exceptional results</p>
            </div>

            <h2 className="text-3xl font-bold mb-6">Our Commitment</h2>
            <p className="text-lg text-gray-700 mb-4">
              We are committed to:
            </p>
            <ul className="list-disc pl-6 text-lg text-gray-700 space-y-2 mb-6">
              <li>Using the highest quality asphalt materials</li>
              <li>Providing honest, transparent pricing</li>
              <li>Completing projects on time and within budget</li>
              <li>Delivering superior customer service</li>
              <li>Standing behind our work with strong warranties</li>
              <li>Serving our Denham Springs community with integrity</li>
            </ul>

            <h2 className="text-3xl font-bold mb-6 mt-12">Service Area</h2>
            <p className="text-lg text-gray-700 mb-4">
              We proudly serve Denham Springs, Baton Rouge, Walker, Watson, and all of Livingston Parish with professional asphalt paving services for both residential and commercial properties.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
