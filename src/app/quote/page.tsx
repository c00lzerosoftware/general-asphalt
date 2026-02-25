'use client';

import { useState } from 'react';

export default function Quote() {
  const [formData, setFormData] = useState({
    projectType: '',
    service: '',
    name: '',
    phone: '',
    email: '',
    address: '',
    details: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you! We will contact you within 24 hours to discuss your project.');
  };

  return (
    <>
      <section className="bg-gradient-to-r from-primary-black to-primary-gray text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get Your Free Estimate</h1>
          <p className="text-xl text-gray-300">Fill out the form below or call us at (225) 667-9165</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-custom max-w-3xl">
          <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-lg shadow-lg">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block font-semibold mb-2">Project Type *</label>
                <select
                  required
                  className="w-full border border-gray-300 rounded-lg p-3"
                  value={formData.projectType}
                  onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                >
                  <option value="">Select...</option>
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-2">Service Needed *</label>
                <select
                  required
                  className="w-full border border-gray-300 rounded-lg p-3"
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                >
                  <option value="">Select...</option>
                  <option value="new-paving">New Asphalt Paving</option>
                  <option value="overlay">Asphalt Overlay</option>
                  <option value="repair">Driveway Repair</option>
                  <option value="sealcoating">Sealcoating</option>
                  <option value="striping">Parking Lot Striping</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-2">Full Name *</label>
              <input
                type="text"
                required
                className="w-full border border-gray-300 rounded-lg p-3"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block font-semibold mb-2">Phone Number *</label>
                <input
                  type="tel"
                  required
                  className="w-full border border-gray-300 rounded-lg p-3"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">Email</label>
                <input
                  type="email"
                  className="w-full border border-gray-300 rounded-lg p-3"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-2">Property Address *</label>
              <input
                type="text"
                required
                className="w-full border border-gray-300 rounded-lg p-3"
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">Project Details</label>
              <textarea
                rows={5}
                className="w-full border border-gray-300 rounded-lg p-3"
                placeholder="Tell us about your project..."
                value={formData.details}
                onChange={(e) => setFormData({...formData, details: e.target.value})}
              ></textarea>
            </div>

            <button type="submit" className="btn-primary w-full text-lg">
              Submit Request
            </button>

            <p className="text-center text-gray-600 text-sm">
              We'll contact you within 24 hours to schedule a free on-site estimate.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
