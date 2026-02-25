export const metadata = {
  title: 'Project Gallery | General Asphalt',
  description: 'View our completed asphalt paving projects in Denham Springs and surrounding areas.',
};

export default function Gallery() {
  return (
    <>
      <section className="bg-gradient-to-r from-primary-black to-primary-gray text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Work</h1>
          <p className="text-xl text-gray-300">See the quality of our asphalt paving projects</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-custom">
          <p className="text-center text-xl text-gray-600 mb-8">
            37 years of quality work speaks for itself. Contact us to see examples of our recent projects in your area.
          </p>
          <div className="text-center">
            <a href="tel:2256679165" className="btn-primary">
              Call to See Recent Projects
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
